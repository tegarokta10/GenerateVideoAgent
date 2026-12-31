"""Membuat efek suara (dan musik, kalau paket mengizinkan) dengan ElevenLabs.

Pakai: python scripts/efek-elevenlabs.py proyek/<kategori>/<nama>
- Daftar suara dibaca dari proyek/<kategori>/<nama>/audio/elevenlabs.json:
    {"efek":  [{"id": "koin", "prompt": "retro coin pickup", "detik": 0.6}, ...],
     "musik": [{"id": "musik", "prompt": "playful lo-fi", "detik": 46}]}
- Hasil: proyek/<kategori>/<nama>/audio/<id>.mp3. File yang sudah ada dilewati (kredit tidak terpakai dua kali).
- Kunci API dari ELEVENLABS_API_KEY (lingkungan atau .env di akar repo). Kunci tidak pernah dicetak.
- Paket gratis: wajib kredit "ElevenLabs" dan hanya non-komersial. Kredit ditulis ke audio/kredit-audio.md.
"""
import json, os, re, sys
from pathlib import Path

import requests

sys.stdout.reconfigure(encoding="utf-8")
AKAR = Path(__file__).resolve().parent.parent
API = "https://api.elevenlabs.io"


def kunci():
    k = os.environ.get("ELEVENLABS_API_KEY")
    env = AKAR / ".env"
    if not k and env.exists():
        for baris in env.read_text(encoding="utf-8").splitlines():
            m = re.match(r"\s*ELEVENLABS_API_KEY\s*=\s*['\"]?([^'\"\s]+)", baris)
            if m:
                k = m.group(1)
    if not k:
        sys.exit("ELEVENLABS_API_KEY tidak ditemukan.")
    return k


H = {"xi-api-key": kunci()}


def kredit():
    s = requests.get(f"{API}/v1/user/subscription", headers=H, timeout=30).json()
    return s.get("character_count"), s.get("character_limit"), s.get("tier")


def simpan(r, keluar):
    if r.status_code != 200:
        print(f"  GAGAL {keluar.name}: HTTP {r.status_code} {r.text[:200]}")
        return False
    keluar.write_bytes(r.content)
    print(f"  OK {keluar.name} ({len(r.content) // 1024} KB)")
    return True


def main():
    if len(sys.argv) < 2:
        sys.exit("Pakai: python scripts/efek-elevenlabs.py proyek/<kategori>/<nama>")
    proyek = Path(sys.argv[1])
    folder = proyek / "audio"
    daftar = json.loads((folder / "elevenlabs.json").read_text(encoding="utf-8"))
    dipakai, batas, paket = kredit()
    print(f"Paket: {paket} · kredit terpakai {dipakai}/{batas}")
    dibuat = []
    for e in daftar.get("efek", []):
        keluar = folder / f"{e['id']}.mp3"
        if keluar.exists():
            print(f"  lewati {keluar.name} (sudah ada)")
            continue
        r = requests.post(
            f"{API}/v1/sound-generation",
            headers=H,
            json={"text": e["prompt"], "duration_seconds": e["detik"], "prompt_influence": e.get("pengaruh", 0.5)},
            timeout=120,
        )
        if simpan(r, keluar):
            dibuat.append(e)
    for m in daftar.get("musik", []):
        keluar = folder / f"{m['id']}.mp3"
        if keluar.exists():
            print(f"  lewati {keluar.name} (sudah ada)")
            continue
        r = requests.post(
            f"{API}/v1/music",
            headers=H,
            json={"prompt": m["prompt"], "music_length_ms": int(m["detik"] * 1000)},
            timeout=300,
        )
        if simpan(r, keluar):
            dibuat.append(m)
    sesudah, _, _ = kredit()
    print(f"Kredit terpakai sekarang {sesudah}/{batas} (+{(sesudah or 0) - (dipakai or 0)})")
    if dibuat:
        kred = folder.parent / "kredit-audio.md"
        baris = kred.read_text(encoding="utf-8") if kred.exists() else "# Kredit audio\n\n"
        for d in dibuat:
            catat = f"- `audio/{d['id']}.mp3` dibuat dengan ElevenLabs (paket {paket}: wajib kredit \"ElevenLabs\", non-komersial). Prompt: {d['prompt']}\n"
            if catat not in baris:
                baris += catat
        kred.write_text(baris, encoding="utf-8")


if __name__ == "__main__":
    main()

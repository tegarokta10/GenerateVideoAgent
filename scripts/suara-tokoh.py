"""Membuat suara dialog tokoh dengan ElevenLabs (banyak suara, beberapa versi per kalimat).

Pakai: python scripts/suara-tokoh.py <folder berisi dialog.json> [--hanya 03-cj,09-cj] [--ulang]
- Kunci API dibaca dari ELEVENLABS_API_KEY (lingkungan atau .env di akar repo).
- Suara "DESIGN" dirancang dulu lewat Voice Design, lalu disimpan ke akun (memakai 1 slot); ID-nya ditulis
  kembali ke dialog.json supaya tidak dirancang ulang.
- Hasil: <folder>/<id>-v1.mp3, -v2.mp3, ... ; baris dengan banyak suara ditumpuk jadi satu file (ffmpeg).
- File yang sudah ada dilewati (tidak membeli ulang), kecuali --ulang.
"""
import argparse, base64, json, os, re, subprocess, sys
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


def sisa_kredit():
    s = requests.get(f"{API}/v1/user/subscription", headers=H).json()
    return s.get("character_count"), s.get("character_limit")


def rancang(info, folder):
    r = requests.post(f"{API}/v1/text-to-voice/design", headers=H, json={
        "voice_description": info["description"], "text": info["text"], "model_id": "eleven_ttv_v3"})
    if r.status_code == 404:
        r = requests.post(f"{API}/v1/text-to-voice/create-previews", headers=H, json={
            "voice_description": info["description"], "text": info["text"]})
    r.raise_for_status()
    pratinjau = r.json()["previews"]
    for i, p in enumerate(pratinjau, 1):
        (folder / f"rancangan-{i}.mp3").write_bytes(base64.b64decode(p["audio_base_64"]))
    pilih = pratinjau[0]["generated_voice_id"]
    r = requests.post(f"{API}/v1/text-to-voice", headers=H, json={
        "voice_name": info["name"], "voice_description": info["description"], "generated_voice_id": pilih})
    if r.status_code == 404:
        r = requests.post(f"{API}/v1/text-to-voice/create-voice-from-preview", headers=H, json={
            "voice_name": info["name"], "voice_description": info["description"], "generated_voice_id": pilih})
    r.raise_for_status()
    return r.json()["voice_id"]


def tts(voice_id, teks, model, seed, keluar, bahasa="id"):
    badan = {"text": teks, "model_id": model, "seed": seed, "language_code": bahasa,
             "voice_settings": {"stability": 0.0, "similarity_boost": 0.75}}
    r = requests.post(f"{API}/v1/text-to-speech/{voice_id}?output_format=mp3_44100_128", headers=H, json=badan)
    if r.status_code == 400 and "language" in r.text:
        badan.pop("language_code")
        r = requests.post(f"{API}/v1/text-to-speech/{voice_id}?output_format=mp3_44100_128", headers=H, json=badan)
    if not r.ok:
        sys.exit(f"Gagal {keluar.name}: {r.status_code} {r.text[:300]}")
    keluar.write_bytes(r.content)


def tumpuk(berkas, keluar):
    masuk = sum((["-i", str(b)] for b in berkas), [])
    subprocess.run(["ffmpeg", "-v", "error", "-y", *masuk, "-filter_complex",
                    f"amix=inputs={len(berkas)}:duration=longest:normalize=0,volume=0.6",
                    "-b:a", "128k", str(keluar)], check=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("folder")
    ap.add_argument("--hanya", default="")
    ap.add_argument("--ulang", action="store_true")
    a = ap.parse_args()
    folder = Path(a.folder)
    cfg_path = folder / "dialog.json"
    cfg = json.loads(cfg_path.read_text(encoding="utf-8"))
    awal = sisa_kredit()
    print(f"Kredit terpakai sebelum: {awal[0]}/{awal[1]}")

    hanya = set(filter(None, a.hanya.split(",")))
    dipakai = set()
    for baris in cfg["lines"]:
        if not hanya or baris["id"] in hanya:
            dipakai.update(baris["voice"] if isinstance(baris["voice"], list) else [baris["voice"]])
    for nama, vid in cfg["voices"].items():
        if vid == "DESIGN" and nama in dipakai:
            print(f"Merancang suara {nama} ...")
            cfg["voices"][nama] = rancang(cfg["design"][nama], folder)
            cfg_path.write_text(json.dumps(cfg, ensure_ascii=False, indent=2), encoding="utf-8")
            print(f"  disimpan: {cfg['voices'][nama]}")

    for baris in cfg["lines"]:
        if hanya and baris["id"] not in hanya:
            continue
        suara = baris["voice"] if isinstance(baris["voice"], list) else [baris["voice"]]
        for t in range(1, cfg["takes"] + 1):
            keluar = folder / f"{baris['id']}-v{t}.mp3"
            if keluar.exists() and not a.ulang:
                continue
            seed = 1000 * t + len(baris["id"])
            if len(suara) == 1:
                tts(cfg["voices"][suara[0]], baris["text"], cfg["model"], seed, keluar, baris.get("language_code", "id"))
            else:
                bagian = []
                for s in suara:
                    p = folder / f"_{baris['id']}-{s}-v{t}.mp3"
                    if not p.exists() or a.ulang:
                        tts(cfg["voices"][s], baris["text"], cfg["model"], seed, p, baris.get("language_code", "id"))
                    bagian.append(p)
                tumpuk(bagian, keluar)
            print(f"  ok {keluar.name}")

    akhir = sisa_kredit()
    print(f"Kredit terpakai sesudah: {akhir[0]}/{akhir[1]} (video ini: {akhir[0] - awal[0]})")


if __name__ == "__main__":
    main()

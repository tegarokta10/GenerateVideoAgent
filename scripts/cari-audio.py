#!/usr/bin/env python3
"""Cari & unduh audio bebas lisensi dari Openverse (https://openverse.org).

Hanya memakai pustaka bawaan Python. Tanpa akun (batas permintaan rendah, cukup untuk keperluan biasa).

Contoh:
  python scripts/cari-audio.py "calm piano"
  python scripts/cari-audio.py "rain" --kategori sound_effect --maks-detik 15
  python scripts/cari-audio.py "calm piano" --unduh 2 --proyek hemat-listrik

Hasil unduhan: proyek/<kategori>/<proyek>/audio/<id>.<ekstensi>
Kredit otomatis ditambahkan ke proyek/<kategori>/<proyek>/kredit-audio.md (WAJIB ditaruh di deskripsi video
untuk lisensi CC BY / CC BY-SA).
"""
import argparse
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request

API = "https://api.openverse.org/v1/audio/"
UA = "video-agent-starter/1.0"
RAKIT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def ambil_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        if e.code == 429:
            sys.exit("Terlalu banyak permintaan (429). Tunggu beberapa menit lalu coba lagi.")
        sys.exit(f"Openverse menolak permintaan (HTTP {e.code}).")
    except urllib.error.URLError as e:
        sys.exit(f"Tidak bisa terhubung ke Openverse: {e.reason}")


def cari(args):
    params = {
        "q": args.kata,
        "page_size": args.jumlah,
        "license_type": "commercial",  # aman untuk video yang diunggah ke medsos
        "mature": "false",
    }
    if args.kategori:
        params["category"] = args.kategori
    if args.tanpa_atribusi:
        params["license"] = "cc0,pdm"
    data = ambil_json(API + "?" + urllib.parse.urlencode(params))
    hasil = data.get("results", [])
    if args.maks_detik:
        hasil = [h for h in hasil if (h.get("duration") or 0) / 1000 <= args.maks_detik]
    return hasil


def tampilkan(hasil):
    if not hasil:
        print("Tidak ada hasil. Coba kata kunci lain (bahasa Inggris biasanya lebih banyak hasil).")
        return
    for i, h in enumerate(hasil, 1):
        detik = round((h.get("duration") or 0) / 1000)
        lic = f"{h.get('license', '?').upper()} {h.get('license_version', '')}".strip()
        print(f"{i}. {h.get('title')}  [{detik} dtk | {lic} | {h.get('provider')}]")
        print(f"   oleh: {h.get('creator') or 'tidak diketahui'}")
        print(f"   halaman: {h.get('foreign_landing_url')}")


def aman(nama):
    return re.sub(r"[^a-zA-Z0-9_-]", "", nama)


def folder_proyek(nama):
    """Cari proyek/<nama>/ atau proyek/<kategori>/<nama>/."""
    induk = os.path.join(RAKIT, "proyek")
    calon = [os.path.join(induk, nama)] + [os.path.join(induk, k, nama) for k in sorted(os.listdir(induk))]
    ada = next((c for c in calon if os.path.isdir(c)), None)
    if not nama or not ada:
        sys.exit(f"Folder proyek/<kategori>/{nama} belum ada. Buat dulu foldernya.")
    return ada


def unduh(hasil, n, proyek):
    if not proyek:
        sys.exit("Isi --proyek <nama-video> untuk mengunduh.")
    pilih = hasil[:n]
    induk = folder_proyek(aman(proyek))
    folder = os.path.join(induk, "audio")
    os.makedirs(folder, exist_ok=True)
    kredit = os.path.join(induk, "kredit-audio.md")
    for h in pilih:
        ext = (h.get("filetype") or "mp3").lower()
        berkas = os.path.join(folder, f"{aman(h['id'])}.{ext}")
        req = urllib.request.Request(h["url"], headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(req, timeout=120) as r, open(berkas, "wb") as f:
                f.write(r.read())
        except Exception as e:  # noqa: BLE001 - tampilkan apa adanya, lanjut ke berikutnya
            print(f"GAGAL unduh '{h.get('title')}': {e}")
            continue
        baris = f"- {h.get('attribution') or h.get('title')} ({h.get('foreign_landing_url')}) — berkas: audio/{os.path.basename(berkas)}\n"
        with open(kredit, "a", encoding="utf-8") as f:
            f.write(baris)
        print(f"Terunduh: {berkas}")
    print(f"Kredit dicatat di: {kredit}")


def main():
    p = argparse.ArgumentParser(description="Cari & unduh audio dari Openverse")
    p.add_argument("kata", help='kata kunci, mis. "calm piano"')
    p.add_argument("--kategori", choices=["music", "sound_effect", "podcast", "audiobook", "pronunciation"],
                   help="jenis audio")
    p.add_argument("--maks-detik", type=int, help="buang hasil yang lebih panjang dari ini")
    p.add_argument("--jumlah", type=int, default=10, help="jumlah hasil (default 10)")
    p.add_argument("--tanpa-atribusi", action="store_true", help="hanya CC0/domain publik (tanpa kewajiban kredit)")
    p.add_argument("--unduh", type=int, metavar="N", help="unduh N hasil teratas")
    p.add_argument("--proyek", help="nama proyek, tujuan unduhan")
    args = p.parse_args()

    hasil = cari(args)
    tampilkan(hasil)
    if args.unduh and hasil:
        unduh(hasil, args.unduh, args.proyek)


if __name__ == "__main__":
    main()

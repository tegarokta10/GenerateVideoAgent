"""Ambil semua lari satu tahun dari akun Strava sendiri (hanya membaca).

Pakai: python scripts/ambil-strava.py proyek/<kategori>/<nama> [tahun]
- .env harus berisi STRAVA_CLIENT_ID dan STRAVA_CLIENT_SECRET (dari strava.com/settings/api,
  "Authorization Callback Domain" = localhost).
- Browser terbuka untuk meminta izin. Biarkan semua kotak tercentang, lalu klik Authorize.
- Hasil: <proyek>/data-strava/lari-<tahun>.json (di-.gitignore karena memuat rute GPS).
"""
import json
import re
import secrets
import sys
import webbrowser
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlencode, urlparse

import requests

AKAR = Path(__file__).resolve().parent.parent
WEB = "https://www.strava.com"
PORT = 8723
JENIS_LARI = {"Run", "TrailRun", "VirtualRun"}
PER_HALAMAN = 200


def baca_env(nama):
    env = AKAR / ".env"
    teks = env.read_text(encoding="utf-8-sig") if env.exists() else ""
    m = re.search(rf"(?mi)^[ \t]*{nama}[ \t]*=[ \t]*['\"]?([^'\"\s]+)", teks)
    if not m:
        sys.exit(f"{nama} belum ada di .env. Ambil dari strava.com/settings/api.")
    return m.group(1)


def minta_izin(client_id):
    """Buka browser, tunggu Strava mengirim kode izin ke localhost."""
    state = secrets.token_urlsafe(16)
    hasil = {}

    class Terima(BaseHTTPRequestHandler):
        def do_GET(self):
            q = {k: v[0] for k, v in parse_qs(urlparse(self.path).query).items()}
            cocok = secrets.compare_digest(q.get("state", ""), state)
            if cocok:
                hasil.update(q)
            self.send_response(200 if cocok else 400)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            self.wfile.write("<h2>Selesai. Kembali ke terminal.</h2>".encode() if cocok else b"")

        def log_message(self, *_):
            pass  # jangan cetak kode izin ke terminal

    server = HTTPServer(("127.0.0.1", PORT), Terima)
    server.timeout = 5
    url = f"{WEB}/oauth/authorize?" + urlencode({
        "client_id": client_id, "redirect_uri": f"http://127.0.0.1:{PORT}/", "response_type": "code",
        "scope": "read,activity:read_all", "approval_prompt": "force", "state": state})
    print("Browser dibuka. Klik Authorize. Kalau tidak terbuka, salin alamat ini:\n" + url, flush=True)
    webbrowser.open(url)
    batas = datetime.now() + timedelta(minutes=5)
    while not hasil and datetime.now() < batas:
        server.handle_request()
    server.server_close()
    if "code" not in hasil:
        sys.exit("Izin tidak diberikan atau waktu habis (5 menit). Jalankan lagi.")
    if "activity:read_all" not in hasil.get("scope", ""):
        sys.exit("Kotak izin aktivitas tidak tercentang. Jalankan lagi dan biarkan semua tercentang.")
    return hasil["code"]


def ambil_semua(token, tahun):
    # Dilebihkan sehari di tiap ujung (zona waktu), lalu disaring dengan tanggal lokal.
    awal = datetime(tahun, 1, 1, tzinfo=timezone.utc) - timedelta(days=1)
    akhir = datetime(tahun + 1, 1, 1, tzinfo=timezone.utc) + timedelta(days=1)
    semua, halaman = {}, 1
    while True:
        r = requests.get(f"{WEB}/api/v3/athlete/activities", timeout=60, headers={"Authorization": f"Bearer {token}"},
                         params={"after": int(awal.timestamp()), "before": int(akhir.timestamp()),
                                 "page": halaman, "per_page": PER_HALAMAN})
        if r.status_code != 200:
            sys.exit(f"Strava menolak (HTTP {r.status_code}): {r.text[:200]}")
        isi = r.json()
        if not isi:
            break
        semua.update({a["id"]: a for a in isi})
        halaman += 1
    return [a for a in semua.values() if a["start_date_local"].startswith(str(tahun))]


def ringkas(a):
    return {"id": a["id"], "nama": a["name"], "jenis": a["sport_type"], "mulai": a["start_date_local"],
            "jarak_m": a["distance"], "waktu_dtk": a["moving_time"], "elevasi_m": a.get("total_elevation_gain") or 0,
            "rute": (a.get("map") or {}).get("summary_polyline") or None}


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) < 2:
        sys.exit("Pakai: python scripts/ambil-strava.py proyek/<kategori>/<nama> [tahun]")
    proyek = Path(sys.argv[1])
    tahun = int(sys.argv[2]) if len(sys.argv) > 2 else 2026
    if not proyek.is_dir():
        sys.exit(f"Folder tidak ada: {proyek}")
    cid, rahasia = baca_env("STRAVA_CLIENT_ID"), baca_env("STRAVA_CLIENT_SECRET")
    r = requests.post(f"{WEB}/oauth/token", timeout=60, data={
        "client_id": cid, "client_secret": rahasia, "code": minta_izin(cid), "grant_type": "authorization_code"})
    if r.status_code != 200:
        sys.exit(f"Gagal menukar izin (HTTP {r.status_code}). Periksa Client ID dan Client Secret.")
    aktivitas = ambil_semua(r.json()["access_token"], tahun)
    lari = sorted((ringkas(a) for a in aktivitas if a["sport_type"] in JENIS_LARI), key=lambda x: x["mulai"])
    folder = proyek / "data-strava"
    folder.mkdir(exist_ok=True)
    keluar = folder / f"lari-{tahun}.json"
    keluar.write_text(json.dumps(lari, ensure_ascii=False, indent=1), encoding="utf-8")
    detik = sum(x["waktu_dtk"] for x in lari)
    print(f"\n{len(aktivitas)} aktivitas, {len(lari)} di antaranya lari ({sum(1 for x in lari if x['rute'])} punya rute GPS)")
    print(f"Jarak {sum(x['jarak_m'] for x in lari) / 1000:.1f} km | waktu {detik // 3600}j {detik % 3600 // 60}m | "
          f"elevasi {sum(x['elevasi_m'] for x in lari):.0f} m")
    print(f"Tersimpan: {keluar}")


if __name__ == "__main__":
    main()

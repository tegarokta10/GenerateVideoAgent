"""Ubah data lari Strava jadi bahan video: total + bentuk rute tanpa lokasi.

Pakai: python scripts/olah-lari.py proyek/<kategori>/<nama> [tahun]
- Masukan: <proyek>/data-strava/lari-<tahun>.json (dari ambil-strava.py)
- Opsional: <proyek>/data-strava/keputusan.json -> {"abaikan": [id, ...], "sorotan": id, "sambung": [id, ...]}
  "sambung" = rute tampil utuh TANPA potongan privasi dan ujungnya ditutup jadi satu putaran.
  Pakai hanya untuk lari yang tidak mulai/selesai di dekat rumah.
  "lintasan": {"acuan": id, "lari": [id, ...]} = lari putaran di lintasan/stadion umum. Bentuknya diambil dari GPS
  lari "acuan" (tanpa potongan privasi, karena lintasannya lebih kecil dari 300 m), dipakai juga oleh lari yang GPS-nya kosong.
- Hasil: remotion/public/<nama>/data-strava/lari.json (tidak ikut ke GitHub)

Privasi: titik dalam 300 m dari awal/akhir lari dibuang, lalu lintang/bujur diganti bentuk (-1..1).
"""
import json
import sys
from math import cos, hypot, radians
from pathlib import Path

AKAR = Path(__file__).resolve().parent.parent
RADIUS_PRIVASI = 300  # meter
TITIK = 140  # titik per rute setelah diratakan
MIN_TITIK = 10


def urai_polyline(s):
    """Google encoded polyline -> [(lintang, bujur)]."""
    i, lat, lon, hasil = 0, 0, 0, []
    while i < len(s):
        beda = []
        for _ in range(2):
            nilai = geser = 0
            while True:
                b = ord(s[i]) - 63
                i += 1
                nilai |= (b & 31) << geser
                geser += 5
                if b < 32:
                    break
            beda.append(~(nilai >> 1) if nilai & 1 else nilai >> 1)
        lat, lon = lat + beda[0], lon + beda[1]
        hasil.append((lat / 1e5, lon / 1e5))
    return hasil


def rapatkan(p, langkah):
    """Sisipkan titik supaya garis lurus panjang tidak melompati area privasi."""
    hasil = [p[0]]
    for a, b in zip(p, p[1:]):
        n = max(1, int(hypot(b[0] - a[0], b[1] - a[1]) // langkah) + 1)
        hasil += [(a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n) for k in range(1, n + 1)]
    return hasil


def bagian_terpanjang(p, boleh):
    """Potongan menyambung terpanjang yang lolos; tidak pernah menyambung lurus melewati area tersembunyi."""
    terbaik, kini = [], []
    for t, ok in zip(p, boleh):
        kini = kini + [t] if ok else []
        if len(kini) > len(terbaik):
            terbaik = kini
    return terbaik


def ratakan(p, n):
    s = [0.0]
    for a, b in zip(p, p[1:]):
        s.append(s[-1] + hypot(b[0] - a[0], b[1] - a[1]))
    hasil, j = [], 0
    for k in range(n):
        t = s[-1] * k / (n - 1)
        while j < len(p) - 2 and s[j + 1] < t:
            j += 1
        f = (t - s[j]) / ((s[j + 1] - s[j]) or 1)
        hasil.append((p[j][0] + (p[j + 1][0] - p[j][0]) * f, p[j][1] + (p[j + 1][1] - p[j][1]) * f))
    return hasil


def bentuk(polyline, sambung=False):
    return bentuk_titik(urai_polyline(polyline), sambung)


def bentuk_titik(p, sambung=False):
    """[(lintang, bujur)] -> bentuk -1..1 tanpa lokasi, atau None kalau terlalu pendek."""
    if len(p) < 2:
        return None
    lat0 = p[0][0]
    m = rapatkan([((b - p[0][1]) * 111320 * cos(radians(lat0)), (a - lat0) * 111320) for a, b in p], 20)
    jauh = [all(hypot(x - u[0], y - u[1]) > RADIUS_PRIVASI for u in (m[0], m[-1])) for x, y in m]
    q = m + [m[0]] if sambung else bagian_terpanjang(m, jauh)
    if len(q) < MIN_TITIK:
        return None
    q = ratakan(q, TITIK)
    xs, ys = [a for a, _ in q], [b for _, b in q]
    cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
    r = max(hypot(x - cx, y - cy) for x, y in q) or 1
    return [[round((x - cx) / r, 4), round((y - cy) / r, 4)] for x, y in q]


def bentuk_lintasan(polyline):
    """Beberapa putaran pertama (±1,3 km) dari lari di lintasan."""
    p, jarak = urai_polyline(polyline), 0
    for i in range(1, len(p)):
        jarak += hypot((p[i][0] - p[i - 1][0]) * 111320, (p[i][1] - p[i - 1][1]) * 111320 * cos(radians(p[0][0])))
        if jarak > 1300:
            break
    return bentuk_titik(p[: i + 1], True)


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) < 2:
        sys.exit("Pakai: python scripts/olah-lari.py proyek/<kategori>/<nama> [tahun]")
    proyek = Path(sys.argv[1]).resolve()
    tahun = int(sys.argv[2]) if len(sys.argv) > 2 else 2026
    sumber = proyek / "data-strava"
    lari = json.loads((sumber / f"lari-{tahun}.json").read_text(encoding="utf-8"))
    kep = sumber / "keputusan.json"
    kep = json.loads(kep.read_text(encoding="utf-8")) if kep.exists() else {}
    hilang = set(kep.get("abaikan", [])) - {x["id"] for x in lari}
    if hilang:
        sys.exit(f"keputusan.json menyebut lari yang tidak ada: {hilang}")
    lari = sorted((x for x in lari if x["id"] not in kep.get("abaikan", [])), key=lambda x: x["mulai"])
    isi = [{"id": x["id"], "bulan": int(x["mulai"][5:7]), "jarak": x["jarak_m"], "waktu": x["waktu_dtk"],
            "tanjakan": x["elevasi_m"], "rute": bentuk(x["rute"], x["id"] in kep.get("sambung", [])) if x["rute"] else None} for x in lari]
    if "lintasan" in kep:
        acuan = next(x for x in lari if x["id"] == kep["lintasan"]["acuan"])
        trek = bentuk_lintasan(acuan["rute"])
        for x in isi:
            if x["id"] in (acuan["id"], *kep["lintasan"]["lari"]):
                x["rute"] = trek
    ada_rute = [x for x in isi if x["rute"]]
    if not ada_rute:
        sys.exit("Tidak ada rute yang bisa digambar.")
    pilih = kep.get("sorotan") or max(ada_rute, key=lambda x: x["jarak"])["id"]
    if pilih not in {x["id"] for x in ada_rute}:
        sys.exit("Lari sorotan tidak punya rute yang bisa digambar.")
    for x in isi:
        x["sorotan"] = x.pop("id") == pilih
    keluar = AKAR / "remotion" / "public" / proyek.name / "data-strava" / "lari.json"
    keluar.parent.mkdir(parents=True, exist_ok=True)
    keluar.write_text(json.dumps({"tahun": tahun, "lari": isi}, separators=(",", ":")), encoding="utf-8")
    dtk = sum(x["waktu"] for x in isi)
    s = next(x for x in isi if x["sorotan"])
    print(f"{len(isi)} lari, {len(ada_rute)} rute digambar | {sum(x['jarak'] for x in isi) / 1000:.1f} km | "
          f"{dtk // 3600}j {dtk % 3600 // 60}m | tanjakan {sum(x['tanjakan'] for x in isi):.0f} m")
    print(f"Sorotan: {s['jarak'] / 1000:.2f} km, {s['waktu'] // 3600}j {s['waktu'] % 3600 // 60}m, bulan {s['bulan']}")
    print(f"Tersimpan: {keluar}")


if __name__ == "__main__":
    main()

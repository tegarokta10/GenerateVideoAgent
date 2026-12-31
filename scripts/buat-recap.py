"""Buat video recap lari dari data Strava SIAPA SAJA (template "recap-lari"). Tanpa API, tanpa langganan.

Coba dulu dengan data contoh:
  python scripts/buat-recap.py --contoh
Data sendiri (ZIP ekspor Strava, folder, atau file .gpx/.tcx/.fit; boleh lebih dari satu):
  python scripts/buat-recap.py --data ekspor.zip --akun "@namakamu" --label "Pelari Pemula" --foto foto.jpg

Hasil: remotion/public/recap-lari/ (tidak ikut ke GitHub). Lihat dengan `npm run studio`, render dengan
`npm run render -- recap-lari` (dari folder remotion/).

Privasi: file asli hanya dibaca. Yang disimpan cuma bentuk rute tanpa lintang/bujur; 300 m dari awal/akhir dibuang.
"""
import argparse
import csv
import gzip
import importlib.util
import io
import json
import random
import re
import shutil
import sys
import zipfile
from datetime import datetime, timedelta, timezone
from math import asin, cos, pi, radians, sin, sqrt
from pathlib import Path
from xml.etree import ElementTree

AKAR = Path(__file__).resolve().parent.parent
_s = importlib.util.spec_from_file_location("olah_lari", AKAR / "scripts" / "olah-lari.py")
olah = importlib.util.module_from_spec(_s)
_s.loader.exec_module(olah)

TUJUAN = AKAR / "remotion" / "public" / "recap-lari"
HURUF = AKAR / "proyek" / "recap" / "recap-run-2026" / "aset" / "font"
AKHIRAN = (".gpx", ".tcx", ".fit", ".gpx.gz", ".tcx.gz", ".fit.gz")
LARI = {"run", "running", "trailrun", "trailrunning", "virtualrun", "treadmillrunning", "trackrunning", "streetrunning", "9"}


def rapi(s):
    return re.sub(r"[^a-z0-9]", "", (s or "").lower())


def meter(a, b):
    la, lb = radians(a[0]), radians(b[0])
    h = sin((lb - la) / 2) ** 2 + cos(la) * cos(lb) * sin(radians(b[1] - a[1]) / 2) ** 2
    return 12742000 * asin(min(1, sqrt(h)))


def waktu(s):
    d = datetime.fromisoformat(s.strip().replace("Z", "+00:00"))
    return d if d.tzinfo else d.replace(tzinfo=timezone.utc)


def dari_titik(titik, jenis):
    """titik = [(waktu|None, lat, lon, tinggi|None)] -> lari. Jarak, waktu bergerak, tanjakan dihitung sendiri."""
    jarak = detik = naik = 0.0
    dasar = None
    for a, b in zip(titik, titik[1:]):
        m = meter(a[1:3], b[1:3])
        jarak += m
        if a[0] and b[0]:
            dt = (b[0] - a[0]).total_seconds()
            if 0 < dt and m / dt > 0.5:
                detik += dt
    for *_, h in titik:
        if h is None:
            continue
        if dasar is None or h < dasar:
            dasar = h
        elif h - dasar >= 3:  # abaikan naik-turun kecil akibat GPS
            naik += h - dasar
            dasar = h
    return {"mulai": next((t[0] for t in titik if t[0]), None), "jenis": jenis, "jarak": jarak, "waktu": round(detik),
            "tanjakan": naik, "titik": [t[1:3] for t in titik]}


def urai_xml(isi):
    if b"<!DOCTYPE" in isi[:2000] or b"<!ENTITY" in isi:
        raise ValueError("XML tidak wajar")
    akar = ElementTree.fromstring(isi.strip())
    for e in akar.iter():
        e.tag = e.tag.rsplit("}", 1)[-1]
    return akar


def baca_gpx(isi):
    x = urai_xml(isi)
    titik = []
    for p in x.iter("trkpt"):
        t, h = p.findtext("time"), p.findtext("ele")
        titik.append((waktu(t) if t else None, float(p.get("lat")), float(p.get("lon")), float(h) if h else None))
    return dari_titik(titik, x.findtext(".//trk/type"))


def baca_tcx(isi):
    x = urai_xml(isi)
    titik = []
    for p in x.iter("Trackpoint"):
        la, lo, t, h = (p.findtext(k) for k in ("Position/LatitudeDegrees", "Position/LongitudeDegrees", "Time", "AltitudeMeters"))
        if la and lo:
            titik.append((waktu(t) if t else None, float(la), float(lo), float(h) if h else None))
    akt = x.find(".//Activity")
    l = dari_titik(titik, akt.get("Sport") if akt is not None else None)
    lap = [(float(p.findtext("DistanceMeters") or 0), float(p.findtext("TotalTimeSeconds") or 0)) for p in x.iter("Lap")]
    if sum(a for a, _ in lap) > 0:
        l["jarak"] = sum(a for a, _ in lap)
        l["waktu"] = l["waktu"] or round(sum(b for _, b in lap))
    if not l["mulai"] and akt is not None and akt.findtext("Id"):
        l["mulai"] = waktu(akt.findtext("Id"))
    return l


def baca_fit(isi):
    try:
        import fitdecode
    except ImportError:
        sys.exit("Ada file .fit. Pasang pembacanya dulu: python -m pip install fitdecode")
    titik, sesi = [], {}
    with fitdecode.FitReader(io.BytesIO(isi)) as f:
        for b in f:
            if not isinstance(b, fitdecode.FitDataMessage) or b.name not in ("record", "session"):
                continue
            n = {k.name: k.value for k in b.fields}
            if b.name == "session":
                sesi = n
            elif n.get("position_lat") is not None and n.get("position_long") is not None:
                k = 180 / 2 ** 31
                h = n.get("enhanced_altitude")
                titik.append((n.get("timestamp"), n["position_lat"] * k, n["position_long"] * k, n.get("altitude") if h is None else h))
    l = dari_titik(titik, str(sesi.get("sport") or ""))
    l["jarak"] = sesi.get("total_distance") or l["jarak"]
    l["waktu"] = round(sesi.get("total_moving_time") or l["waktu"] or sesi.get("total_timer_time") or 0)
    if sesi.get("total_ascent") is not None:
        l["tanjakan"] = sesi["total_ascent"]
    l["mulai"] = sesi.get("start_time") or l["mulai"]
    if l["mulai"] and not l["mulai"].tzinfo:
        l["mulai"] = l["mulai"].replace(tzinfo=timezone.utc)
    return l


def baca_file(nama, isi):
    if nama.lower().endswith(".gz"):
        isi, nama = gzip.decompress(isi), nama[:-3]
    return {"gpx": baca_gpx, "tcx": baca_tcx, "fit": baca_fit}[nama.lower().rsplit(".", 1)[-1]](isi)


def angka(s):
    try:
        return float((s or "").replace(",", ""))
    except ValueError:
        return 0.0


def baca_csv(isi):
    """activities.csv dari ekspor Strava (judul kolom Inggris). None kalau bahasanya lain."""
    baris = list(csv.reader(io.StringIO(isi.decode("utf-8-sig"))))
    judul = baris[0] if baris else []
    # Strava menulis beberapa judul dua kali; yang terakhir memakai meter/detik.
    kol = {j: i for i, j in enumerate(judul)}
    if not {"Activity Date", "Activity Type", "Filename", "Distance", "Moving Time"} <= set(kol):
        return None
    dobel = judul.count("Distance") > 1
    hasil = []
    for b in baris[1:]:
        if len(b) < len(judul):
            continue
        mulai = None
        for pola in ("%b %d, %Y, %I:%M:%S %p", "%d %b %Y, %H:%M:%S", "%Y-%m-%d %H:%M:%S"):
            try:
                mulai = datetime.strptime(re.sub(r"[\u202f\u00a0]", " ", b[kol["Activity Date"]]), pola).replace(tzinfo=timezone.utc)
                break
            except ValueError:
                pass
        hasil.append({"mulai": mulai, "jenis": b[kol["Activity Type"]], "berkas": b[kol["Filename"]],
                      "jarak": angka(b[kol["Distance"]]) * (1 if dobel else 1000), "waktu": round(angka(b[kol["Moving Time"]])),
                      "tanjakan": angka(b[kol["Elevation Gain"]]) if "Elevation Gain" in kol else 0.0, "titik": []})
    return hasil


def kumpulkan(sumber):
    """-> (daftar lari mentah, catatan)"""
    berkas, tabel, catatan = {}, None, []

    def tambah(nama, ambil):
        nonlocal tabel
        if nama.lower().endswith(AKHIRAN):
            berkas[nama] = ambil
        elif nama.rsplit("/", 1)[-1] == "activities.csv":
            tabel = baca_csv(ambil())
            if tabel is None:
                catatan.append("activities.csv tidak berbahasa Inggris, jadi angka dihitung dari file rute "
                               "(lari tanpa GPS bisa terlewat). Supaya lengkap: ganti bahasa Strava ke English, lalu ekspor ulang.")

    def buka_zip(p):
        try:
            z = zipfile.ZipFile(p)
        except zipfile.BadZipFile:
            sys.exit(f"ZIP rusak atau belum selesai diunduh: {p}. Unduh ulang dari email Strava.")
        for n in z.namelist():
            tambah(n, lambda z=z, n=n: z.read(n))

    # nama file saja, tanpa folder dan .gz: file yang dikirim satu-satu dari HP tetap ketemu
    inti = lambda n: re.sub(r"\.gz$", "", n.rsplit("/", 1)[-1].lower())

    for s in sumber:
        p = Path(s)
        if p.is_dir():
            for f in sorted(p.rglob("*")):
                if f.suffix.lower() == ".zip":
                    buka_zip(f)
                elif f.is_file():
                    tambah(f.relative_to(p).as_posix(), f.read_bytes)
        elif p.suffix.lower() == ".zip" and p.is_file():
            buka_zip(p)
        elif p.is_file():
            tambah(p.name, p.read_bytes)
        else:
            sys.exit(f"Tidak ditemukan: {s}")
    if not berkas and not tabel:
        sys.exit("Tidak ada data lari. Beri ZIP ekspor Strava, atau file .gpx/.tcx/.fit.")

    def baca(nama):
        try:
            return baca_file(nama, berkas[nama]())
        except (ValueError, KeyError, OSError, ElementTree.ParseError) as e:
            catatan.append(f"Dilewati (rusak): {nama} ({type(e).__name__})")
            return None

    if tabel is not None:
        semua = []
        for b in tabel:
            if rapi(b["jenis"]) not in LARI:
                continue
            nama = next((n for n in berkas if b["berkas"] and inti(n) == inti(b["berkas"])), None)
            isi = baca(nama) if nama else None
            if isi:
                b["titik"], b["mulai"] = isi["titik"], b["mulai"] or isi["mulai"]
            semua.append(b)
        return semua, catatan
    semua = [l for l in map(baca, berkas) if l and (not rapi(l["jenis"]) or rapi(l["jenis"]) in LARI)]
    catatan.append("Tanpa tabel Strava: jarak, waktu, dan tanjakan adalah hitungan dari GPS, bisa sedikit beda dari aplikasi.")
    return semua, catatan


def buang_ganda(lari, catatan):
    """Satu lari direkam dua alat = waktunya bertumpuk. Yang jaraknya lebih panjang dipakai."""
    hasil = []
    for l in sorted(lari, key=lambda x: x["mulai"]):
        k = hasil[-1] if hasil else None
        if k and l["mulai"] < k["mulai"] + timedelta(seconds=k["waktu"] * 0.5):
            buang, pakai = sorted((k, l), key=lambda x: x["jarak"])
            hasil[-1] = pakai
            catatan.append(f"Rekaman ganda {l['mulai']:%d-%m}: dipakai {pakai['jarak'] / 1000:.2f} km, "
                           f"dilewati {buang['jarak'] / 1000:.2f} km. Pakai --semua kalau dua-duanya mau dihitung.")
        else:
            hasil.append(l)
    return hasil


def data_contoh(tahun):
    """45 lari karangan (acak tapi selalu sama), lokasinya di tengah laut."""
    r = random.Random(7)
    hasil = []
    for i in range(45):
        km = r.uniform(3, 9) + (12 if i == 30 else 0)
        n, rad = 160, km * 1000 / 2 / pi
        f = [(k, r.uniform(0.05, 0.3) / k, r.uniform(0, 2 * pi)) for k in (2, 3, 4, 5)]
        titik = []
        for j in range(n + 1):
            a = 2 * pi * j / n
            q = rad * 0.8 * (1 + sum(b * sin(k * a + c) for k, b, c in f))
            titik.append((q * sin(a) / 111320, q * cos(a) / 111320))
        hari = int(12 + i * 7.6 + r.uniform(-2, 2))
        hasil.append({"mulai": datetime(tahun, 1, 1, 5, tzinfo=timezone.utc) + timedelta(days=hari), "jenis": "Run",
                      "jarak": km * 1000, "waktu": round(km * r.uniform(380, 460)), "tanjakan": r.uniform(5, 90), "titik": titik})
    return hasil


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    p = argparse.ArgumentParser(description="Buat bahan video recap lari dari data Strava")
    p.add_argument("--data", nargs="+", help="ZIP ekspor Strava, folder, atau file .gpx/.tcx/.fit")
    p.add_argument("--contoh", action="store_true", help="pakai data karangan untuk mencoba")
    p.add_argument("--akun", help='nama atau akun, mis. "@namakamu"')
    p.add_argument("--label", default="Pelari Pemula", help="teks kecil kanan atas")
    p.add_argument("--foto", help="foto profil .jpg/.png (opsional; tanpa foto tampil huruf awal)")
    p.add_argument("--ajakan", default="Kamu lari berapa km tahun ini?", help="kalimat penutup, maks 36 huruf")
    p.add_argument("--sorotan", choices=["terjauh", "nanjak"], default="terjauh")
    p.add_argument("--warna", default="#5221E6", help="warna rute sorotan (kode hex)")
    p.add_argument("--tahun", type=int, default=2026)
    p.add_argument("--zona", type=float, default=7, help="zona waktu: 7 WIB, 8 WITA, 9 WIT")
    p.add_argument("--semua", action="store_true", help="hitung juga rekaman ganda")
    a = p.parse_args()
    if bool(a.data) == a.contoh:
        p.error("pilih salah satu: --data <file> atau --contoh")
    if a.data and not a.akun:
        p.error('isi --akun, mis. --akun "@namakamu"')
    if not re.fullmatch(r"#[0-9A-Fa-f]{6}", a.warna):
        p.error("--warna harus seperti #5221E6")
    for nama, isi, maks in (("--akun", a.akun or "", 20), ("--label", a.label, 18), ("--ajakan", a.ajakan, 36)):
        if len(isi) > maks:
            p.error(f"{nama} terlalu panjang (maks {maks} huruf), nanti keluar layar")
    if a.foto and Path(a.foto).suffix.lower() not in (".jpg", ".jpeg", ".png"):
        p.error("--foto harus .jpg atau .png")
    if a.foto and not Path(a.foto).is_file():
        p.error(f"foto tidak ditemukan: {a.foto}")

    lari, catatan = (data_contoh(a.tahun), ["Ini DATA CONTOH karangan, jangan diunggah sebagai hasil asli."]) if a.contoh else kumpulkan(a.data)
    tanpa = [l for l in lari if not l["mulai"]]
    if tanpa:
        catatan.append(f"{len(tanpa)} lari dilewati karena tanggalnya tidak terbaca.")
    geser = timedelta(hours=a.zona)
    lari = [l for l in lari if l["mulai"] and l["jarak"] > 0 and (l["mulai"].astimezone(timezone.utc) + geser).year == a.tahun]
    if not lari:
        sys.exit(f"Tidak ada lari di tahun {a.tahun}. Tahun lain: tambahkan --tahun.")
    lari = sorted(lari, key=lambda x: x["mulai"]) if a.semua else buang_ganda(lari, catatan)

    isi = [{"bulan": (l["mulai"].astimezone(timezone.utc) + geser).month, "jarak": l["jarak"], "waktu": l["waktu"],
            "tanjakan": l["tanjakan"], "rute": olah.bentuk_titik(l["titik"]), "sorotan": False} for l in lari]
    ada = [x for x in isi if x["rute"]]
    if not ada:
        sys.exit("Tidak ada rute GPS yang bisa digambar (rute di bawah ±1 km habis terpotong aturan privasi).")
    nanjak = a.sorotan == "nanjak"
    max(ada, key=lambda x: x["tanjakan" if nanjak else "jarak"])["sorotan"] = True

    (TUJUAN / "data-strava").mkdir(parents=True, exist_ok=True)
    (TUJUAN / "aset" / "font").mkdir(parents=True, exist_ok=True)
    for f in HURUF.iterdir():
        shutil.copy2(f, TUJUAN / "aset" / "font" / f.name)
    for lama in (TUJUAN / "aset").glob("profil.*"):
        lama.unlink()
    foto = None
    if a.foto:
        foto = "aset/profil" + Path(a.foto).suffix.lower()
        shutil.copyfile(a.foto, TUJUAN / foto)
    profil = {"akun": a.akun or "@namakamu", "label": a.label, "foto": foto, "ajakan": a.ajakan, "ungu": a.warna,
              "sorotan": "PALING NANJAK" if nanjak else "LARI TERJAUH", "detail": "tanjakan" if nanjak else "waktu"}
    (TUJUAN / "data-strava" / "lari.json").write_text(
        json.dumps({"tahun": a.tahun, "lari": isi, "profil": profil}, separators=(",", ":")), encoding="utf-8")
    dtk = sum(x["waktu"] for x in isi)
    print(f"{len(isi)} lari | {sum(x['jarak'] for x in isi) / 1000:.1f} km | {dtk // 3600}j {dtk % 3600 // 60}m | "
          f"tanjakan {sum(x['tanjakan'] for x in isi):.0f} m | {len(ada)} rute digambar")
    for c in catatan:
        print("- " + c)
    print("\nSiap. Dari folder remotion/: npm run studio  (pilih recap-lari)  atau  npm run render -- recap-lari")


if __name__ == "__main__":
    main()

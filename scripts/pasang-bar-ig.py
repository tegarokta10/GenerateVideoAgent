"""Pasang bar ala Instagram (ikon, angka, akun, judul lagu) di pita hitam sebuah ilustrasi.
Semua dikerjakan di komputer ini, tanpa internet. Perlu: pip install pillow

Contoh:
  python scripts/pasang-bar-ig.py --gambar polos.png --keluaran jadi.png --akun namakamu --lagu "ABBA · Super Trouper" --profil avatar.png
"""
import argparse, math, sys
from PIL import Image, ImageDraw, ImageFont, ImageOps

if hasattr(sys.stdout, "reconfigure"): sys.stdout.reconfigure(encoding="utf-8")
ap = argparse.ArgumentParser(description="Pasang bar ala Instagram di pita hitam ilustrasi (hasil 1080x1350).")
ap.add_argument("--gambar", required=True, help="ilustrasi 4:5 dengan pita hitam kosong di tengah")
ap.add_argument("--keluaran", required=True, help="nama file PNG hasil")
ap.add_argument("--akun", required=True, help="nama akun, tanpa @")
ap.add_argument("--lagu", required=True, help='mis. "ABBA · Super Trouper"')
ap.add_argument("--profil", required=True, help="gambar profil (boleh PNG transparan)")
ap.add_argument("--potong", default="0.5,0.5,1.0", help="potongan profil: pusat-x,pusat-y,lebar (0..1 dari lebar/tinggi gambar)")
ap.add_argument("--latar-profil", default="#FFB05C", help="warna di belakang profil transparan")
ap.add_argument("--angka", default="1.2K,48,91", help="suka,komentar,bagikan (angka hiasan)")
ap.add_argument("--pita", help="batas pita 0..1, mis. 0.334,0.519 (kosongkan = dicari otomatis)")
o = ap.parse_args()

im = Image.open(o.gambar).convert("RGB"); im = ImageOps.fit(im, (1080, 1350), Image.LANCZOS)
def cari_pita():
    """Baris yang gelap di tepi kiri & kanan; ambil rentetan terpanjang."""
    terbaik = (0, 0); awal = None
    for y in range(1351):
        gelap = y < 1350 and all(max(im.getpixel((x, y))) < 40 for x in (20, 60, 1000, 1060))
        if gelap and awal is None: awal = y
        if not gelap and awal is not None:
            if y-awal > terbaik[1]-terbaik[0]: terbaik = (awal, y-1)
            awal = None
    if terbaik[1]-terbaik[0] < 90: sys.exit("Pita hitam tidak ketemu (atau < 90 px). Isi --pita sendiri, atau ulangi gambarnya.")
    return terbaik
y0, y1 = [float(v)*1350 for v in o.pita.split(",")] if o.pita else cari_pita()
print(f"pita: {y0/1350:.3f},{y1/1350:.3f}")
K = min(1, (y1-y0)/190)  # pita tipis -> isi bar ikut mengecil
S = 3*K; y0, y1 = y0/K, y1/K; KANAN = 1080/K
L = Image.new("RGBA", (3240, 4050)); d = ImageDraw.Draw(L)
P = (245, 245, 245, 255); w = round(5*S)
TEBAL = ("seguisb.ttf", "HelveticaNeue.ttc", "Arial Bold.ttf", "DejaVuSans-Bold.ttf")
BIASA = ("segoeui.ttf", "Helvetica.ttc", "Arial.ttf", "DejaVuSans.ttf")
def f(daftar, s):
    for n in daftar:
        try: return ImageFont.truetype(n, round(s*S))
        except OSError: pass
    return ImageFont.load_default(round(s*S))
def garis(p, tutup=False):
    p = [(x*S, y*S) for x, y in p]; p = p+p[:2] if tutup else p
    d.line(p, fill=P, width=w, joint="curve")
r1 = y0+(y1-y0)*.36; r2 = y0+(y1-y0)*.74
def hati(x, y, s=1.25):
    garis([(x+s*16*math.sin(t)**3, y-s*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t)))
           for t in [i*math.pi/40 for i in range(81)]])
def komentar(x, y):
    garis([(x+19*math.cos(t), y+19*math.sin(t)) for t in [math.radians(k) for k in range(65, 385, 5)]]+[(x+20, y+20), (x+8, y+17)], True)
def bagikan(x, y): garis([(x-20, y-17), (x+21, y-17), (x+1, y+20), (x-6, y-1)], True); garis([(x-6, y-1), (x+21, y-17)])
x = 62
for ikon, n in zip((hati, komentar, bagikan), o.angka.split(",")):
    ikon(x, r1); t = f(TEBAL, 31); d.text(((x+34)*S, r1*S), n, font=t, fill=P, anchor="lm"); x += 34+d.textlength(n, font=t)/S+52
X = KANAN-62; garis([(X-15, r1-20), (X+15, r1-20), (X+15, r1+21), (X, r1+7), (X-15, r1+21)], True)
garis([(X-22, r2-7), (X+20, r2-7)]); garis([(X-22, r2+9), (X+4, r2+9)])
# foto profil bulat
D = 84; DP = round(D*S); p = ImageOps.exif_transpose(Image.open(o.profil)).convert("RGBA"); W, H = p.size
latar = Image.new("RGBA", p.size, o.latar_profil); latar.alpha_composite(p); p = latar.convert("RGB")
px, py, pk = map(float, o.potong.split(",")); k = int(min(W, H)*pk); cx, cy = int(W*px), int(H*py)
p = p.crop((cx-k//2, cy-k//2, cx+k//2, cy+k//2)).resize((DP, DP), Image.LANCZOS)
m = Image.new("L", p.size); ImageDraw.Draw(m).ellipse((0, 0, DP-1, DP-1), fill=255)
L.paste(p, (int(38*S), int((r2-D/2)*S)), m)
d.text((142*S, (r2-20)*S), o.akun.lstrip("@"), font=f(TEBAL, 32), fill=P, anchor="lm")
# not musik
nx, ny = 150, r2+22
d.ellipse(((nx-7)*S, (ny+4)*S, (nx+4)*S, (ny+13)*S), fill=P); d.ellipse(((nx+9)*S, (ny+1)*S, (nx+20)*S, (ny+10)*S), fill=P)
d.line([((nx+3)*S, (ny+8)*S), ((nx+3)*S, (ny-11)*S), ((nx+19)*S, (ny-14)*S), ((nx+19)*S, (ny+5)*S)], fill=P, width=round(3*S))
d.text((182*S, (r2+22)*S), o.lagu, font=f(BIASA, 28), fill=P, anchor="lm")
im.paste(L0 := L.resize((1080, 1350), Image.LANCZOS), (0, 0), L0); im.save(o.keluaran); print("jadi:", o.keluaran)

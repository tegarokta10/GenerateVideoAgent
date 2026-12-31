# Karakteristik Video — Seri "Kata Jadi Wajah" (art style baru)

> Gaya pribadi **Tegar Virdan**, terinspirasi struktur template `Video text foto.mp4` (lihat `BEDAH-TEMPLATE.md`),
> tetapi tampilan, tema, warna, dan isi milik sendiri.
> **Pembaruan 24 Des (dipakai di `kata-jadi-wajah-natty`):** tema **sorry**, **semua teks di layar bahasa Inggris**
> (hanya lagu boleh berbahasa Indonesia), kalimat maaf disusun rapat per baris dan diwarnai nada foto agar wajah terbaca.
> Bagian "Konsep" dan "Font" di bawah adalah versi pertama (terima kasih, banyak bahasa); yang berlaku sekarang lihat `naskah.md` v2.

## Konsep
Ribuan kata **"terima kasih"** dalam berbagai bahasa (termasuk *matur nuwun*, *suwun*, *hatur nuhun*, *makasih*)
melayang di langit malam, lalu menyusun **wajah Tegar**. Kursor mengunjungi titik-titik wajah; setiap titik menyala
**seperti kembang api kecil** dan menampilkan bahasanya. Di panel bawah, Tegar "mengoding" ucapan terima kasihnya.

Bedanya dengan template asli:
| Template asli | Kata Jadi Wajah (Tegar) |
|---|---|
| Maaf, latar hitam, merah muda | Terima kasih, **langit malam biru tua**, **emas hangat + ungu Tegar** |
| Foto wajah realistis | **Pilihan A:** maskot chibi Tegar (`tegar-1-diam.png`) · **Pilihan B:** foto asli Tegar (izin sendiri) |
| Titik wajah bersinar merah muda | Titik menyala jadi **kembang api kecil** (tema tahun baru) |
| Editor kode gelap polos | Editor bergaya **"jurnal-belajar.ts"** dengan wordmark **TV.** dan lampu jendela ungu-emas-krem |
| Musik pustaka 161 BPM | Musik bebas lisensi (Openverse), tempo sedang, kredit di layar & deskripsi |

## Ukuran
- Resolusi: 1080x1920, FPS 30, durasi **20–25 dtk** (loop sempurna)

## Tata letak (Y dalam px)
| Area | Y | Isi |
|---|---|---|
| Mozaik | 0–1130 | Kata jadi wajah; HUD kecil di pojok kiri atas: `thanks_2026.ts · 9.000 kata` |
| POV | 1160–1260 | Satu baris "POV:" (berlaku sebagai caption; maks 2 baris, ±32 karakter) |
| Panel kode | 1290–1600 | Editor 5–7 baris, 1 baris baru per ketukan musik |
| Footer | 1630–1680 | `TV. · TERIMA KASIH DALAM 50+ BAHASA · DIBUAT DENGAN KODE` |
- Kanan dikosongkan ±140 px di area mozaik untuk tombol IG/TikTok. Tidak ada teks penting di bawah Y 1700.

## Warna (hex)
- primary: #FFC83D (emas Tegar: kata yang sedang disorot, kembang api)
- secondary: #5221E6 (ungu Tegar: glow, kursor, garis bar kemajuan)
- accent: #FF7A59 (oranye hangat: kata kunci di baris POV & label bahasa)
- dark: #0B1026 (langit malam biru tua) → gradasi ke #050714 di bawah
- light: #F3E9D2 (krem: kata-kata biasa di mozaik)
- Editor: latar #0E1330, nomor baris #4A5280, komentar #7C86B8, string #FFC83D, fungsi #B9A6FF

## Font
- Kata mozaik: **Noto Serif 700** (v2, hanya Latin). Versi pertama: keluarga Noto per aksara
- Teks miring cerita: **Fraunces** italic, 56–64 px
- Baris POV: Poppins 700, 40–44 px
- Panel kode & HUD: **JetBrains Mono** 30–32 px

## Tokoh
- Maskot **Tegar** (wajah dari `proyek/naratif-edukatif/bullet-pooling/aset/karakter/tegar-1-diam.png`), atau foto asli Tegar kalau dipilih.
- Wajah orang lain hanya dengan izin (Natty: izin sudah ada, 24 Des).

## Gerak
- Tempo: sedang; satu ketukan = satu kejadian (baris kode baru, titik menyala, teks muncul)
- Kamera: 1 shot tanpa potongan: dekat ke satu kata → mundur → diam saat kursor berkeliling → maju lagi (loop)
- Kata masuk: melayang dari jauh lalu "mendarat" di posisinya di wajah (bukan fade)
- Titik wajah: kata berubah emas → mekar kecil seperti kembang api → mengambang pelan → label bahasa muncul

## Teknik (untuk langkah 5)
- 2D Canvas di Remotion sudah cukup (lebih ringan dari three.js): foto → kisi kecerahan → ukuran & terang kata.
- Sampling acak pakai `random(seed)` Remotion agar tiap frame sama saat dirender.

## Larangan
- Tanpa foto/nama/akun kreator template asli; tema "sorry" boleh, tapi kalimat POV, caption, dan kode ditulis sendiri (bukan salinan)
- Tanpa logo/brand pihak lain; tanpa logo/warna Asppendo
- Tanpa wajah orang lain tanpa izin
- Teks layar hanya bahasa Inggris (kecuali lirik lagu)

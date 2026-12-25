# Karakteristik Video — "Kaca Mobil Malam" (art style baru, video musik)

> Gaya orisinal Tegar untuk video musik bercerita (keluarga `lirik-kartu-cerita`, seperti doom), tetapi suasananya **berkendara larut malam**.
> Kamera ada **di dalam mobil**: dasbor, kaca depan berembun, wiper, lampu jalan yang lewat. Lirik muncul sebagai **pantulan di kaca**,
> **layar dasbor**, dan **papan jalan tol**. Bahasa: lirik tetap seperti dinyanyikan (Inggris); kartu cerita & papan jalan **campur Indonesia–Inggris**.

## Ukuran
- 1080x1920, 30 fps, ±35 dtk (potongan reff lagu), tanpa VO

## Caption / lirik
- Lirik berjalan (kata per kata dari `lirik-potongan.json`), maks 2 baris, tepi bawah Y ≤ 1500, kata aktif menyala
- Tampil sebagai **teks pantulan kaca** (putih 85%, sedikit blur & bergoyang mengikuti jalan), bukan kotak caption
- Kata kunci lagu ("tell me", "come back") muncul **besar** satu kali di momen puncak

## Warna (hex)
- primary: #0B1026 (langit malam / kabin gelap)
- secondary: #FFB347 (lampu jalan sodium, oranye hangat — ritme ketukan)
- accent: #FF4F7B (lampu belakang mobil depan + notifikasi HP; pink Tegar)
- teal: #4FD1C5 (layar dasbor & papan tol digital)
- ungu: #5221E6 → #B9A6FF (glow pantulan, cahaya "lega" di akhir)
- light: #F3E9D2 (teks kartu cerita)

## Font
- Lirik pantulan: Fraunces italic 600, 64–72 px
- Papan jalan tol: Overpass 800 (mirip huruf rambu), putih di atas hijau #1F6B4A
- Layar dasbor & jam: JetBrains Mono / angka 7-segmen
- Kartu cerita (monolog batin, Indonesia): Caveat 700, 54 px

## Tokoh / Metafora
- **Tegar** sebagai pengemudi, terlihat dari belakang/samping sebagai **siluet** (rambut belah tengah khas, kemeja putih dasi navy tersirat)
- Simbol berulang:
  1. **Jam dasbor**: 01:12 → 01:47 (waktu berjalan = beban berkurang)
  2. **Notifikasi HP** di kursi samping dari "♡" — tidak pernah dibuka sampai akhir
  3. **Lampu jalan** lewat tiap ketukan (70 BPM)
  4. **Jendela dibuka** = lega (stress relief)
- Wordmark **TV.** kecil di kanan atas; label seri "Jurnal Belajar Video AI · hal. N"

## Gerak
- Tempo tenang mengikuti 70 BPM: satu kejadian per 1–2 ketukan
- Kamera: diam di dalam kabin, sedikit **goyang jalan** (sin halus); dunia luar bergerak (paralaks lampu, marka jalan)
- Wiper menyapu tepat di ketukan; terowongan = garis cahaya memanjang saat instrumental
- Transisi: lewat kejadian (masuk/keluar terowongan, hujan berhenti), bukan fade

## Larangan
- Tanpa logo merek mobil, aplikasi chat, atau label musik; HP & mobil digambar generik
- Tanpa menyalin lirik lengkap di naskah/GitHub (lirik hanya di transkrip lokal)
- Tanpa wajah orang lain; tanpa nama asli kontak di notifikasi

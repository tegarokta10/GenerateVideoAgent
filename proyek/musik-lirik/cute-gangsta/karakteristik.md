# Karakteristik Video — cute-gangsta ("Not Cute Anymore × Hit 'Em Up")

> Gaya: **Kinetic Typography Lyric** (`TegarVideo/musik-lirik/VideoCard1/skillKineticTypographyLyric.md`) dengan twist **CUTE × GANGSTA**: dua babak, dua palet.

## Ukuran
- Resolusi: 1080x1920 (vertikal)
- FPS: 30
- Durasi: 135,2 detik (4056 frame). Lagu 0:02.0 → 2:17.2 (penuh).
- Tempo: ±99,4 BPM (1 ketukan = 0,604 dtk ≈ 18 frame)

## Caption / Area Aman
- Dua lapis teks: **kata besar** (1 per adegan) + **lirik berjalan** (wajib, setiap baris yang dinyanyikan, kata per kata, kata aktif disorot).
- Kata kasar di lirik diganti **♡♡♡♡**.
- Kata besar boleh terpotong tepi layar (gaya poster), tetapi intinya tetap di area aman 80% tengah.
- Lirik kecil: maks 2 baris, ±32 karakter per baris, tepi bawah maksimal Y = 1500.
- Label kerangka statis di pojok kiri atas (X 60, Y 80): `VERSE ONE · LYRIC VIDEO · NOT CUTE ANYMORE`.
- Nomor `01 02 03` vertikal di tepi kanan (X ±1000) saat adegan stempel.

## Warna (hex)
### Babak CUTE (frame 0–1131)
- primary: #FFB6D5 (pink)
- secondary: #CDB8FF (lavender)
- light: #FFF6EC (krem)
- garis tokoh/ikon: #111111

### Babak GANGSTA (frame 1131–1869)
- primary: #E8402E (merah bata)
- dark: #111111 (hitam arang)
- light: #F4F1EA (putih krem)

### Aksen (masing-masing hanya 1x)
- emas: #F2C14E (adegan 15, rantai)
- tosca: #3DE0C8 (adegan 20, "TWISTED")

## Font (Google Fonts, gratis)
- Kata besar cute: Fredoka (berat 700)
- Kata besar gangsta: Anton (berat 400, sudah tebal)
- Label kecil & lirik kecil: Anton, spasi huruf lebar (letter-spacing 0.2em)
- Script emosional ("STILL CUTE"): Permanent Marker

## Tokoh / Metafora
- Tokoh utama: **Bun**, kelinci original. Garis hitam tebal, isi krem, pipi pink. Tidak boleh mirip karakter Sanrio atau tokoh terkenal lain.
- Ekspresi: senyum, melambai, kedip, menyeringai, kacamata-turun.
- Kostum gangsta: kacamata hitam kotak, bandana merah, rantai emas.
- Metafora visual: "si imut yang ternyata galak". Dunia pastel **pecah** jadi dunia poster merah-hitam, lalu di akhir Bun tetap kedip imut.

## Gaya visual
- Semua vektor/SVG dan tipografi. Tidak ada foto.
- Cute: pegas elastis (overshoot 10–15%, pantulan 2x), polka dot, hati, bintang, halo.
- Gangsta: masuk 3–4 frame tanpa pantulan, goyang kamera kecil di ketukan 1, motion blur, stempel, wallpaper teks.
- Tampilan berganti tiap 1–2 ketukan (2–4 state per adegan).
- Grain halus di seluruh video.
- Animasi ikut beat memakai energi bass lagu (`energi-audio.json`).

## Larangan
- Tanpa logo/brand/tokoh pihak lain. Tanpa logo ILLIT, foto Tupac, atau watermark akun referensi.
- Tanpa senjata, darah, gestur kasar.
- **Lirik kasar, makian, dan kata rasis tidak pernah tampil di layar.**
- Tanpa elemen penting di bawah Y = 1500 (kecuali kata besar yang sengaja terpotong tepi).
- Emas & tosca masing-masing hanya dipakai sekali.

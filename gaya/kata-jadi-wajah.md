# Gaya: Kata Jadi Wajah (kalimat menyusun potret)

> Gaya orisinal Tegar Virdan (Desember 2026), bukan dari Lemo-Opuscar. Contoh pemakaian: `proyek/musik-lirik/kata-jadi-wajah-natty/`
> dan `remotion/src/videos/musik-lirik/kata-jadi-wajah-natty/`.

Ribuan kalimat pendek tersusun rapat per baris seperti halaman teks. Dari jauh, terang-gelap hurufnya membentuk **wajah seseorang**.
Saat kamera zoom, kalimatnya terbaca. Di bawahnya, panel editor kode "mengetik" langkah-langkahnya. Satu shot tanpa potongan, bisa loop.

## Ukuran
- Resolusi: 1080x1920 (vertikal)
- FPS: 30
- Durasi: 20–25 dtk, ujung = awal (loop)

## Tata letak (Y)
| Area | Y | Isi |
|---|---|---|
| Mozaik | 0–1130 | Kalimat jadi wajah + HUD kecil di kiri atas (nama file, jumlah kalimat, zoom) |
| Baris POV | ±1170–1280 | Satu kalimat "POV:" 2 baris (berfungsi sebagai caption) |
| Panel kode | ±1340–1650 | Editor 6–8 baris, satu baris baru per ketukan |
| Footer | ±1690 | Wordmark + satu baris tema |
- Kanan dikosongkan ±140 px di area mozaik untuk tombol IG/TikTok.

## Caption
- Tidak ada caption per kata (video musik tanpa VO). Baris POV menggantikannya: maks 2 baris, ±32 karakter per baris.

## Warna (hex)
- primary: #FFC83D (emas: kata yang disorot, cahaya)
- secondary: #5221E6 (ungu: kursor, glow, bar kemajuan)
- accent: #FF7A59 (oranye: kata kunci di baris POV)
- dark: #0B1026 (langit malam) → #050714
- light: #F3E9D2 (krem: kalimat di mozaik)

## Font
- Mozaik: Noto Serif 700, 10 px, baris 10 px
- Teks miring: Fraunces italic 600, 56 px
- POV: Poppins 700, 42 px
- Kode & HUD: JetBrains Mono

## Tokoh / Metafora
- Tokoh: wajah dari **foto sendiri, maskot, atau orang yang sudah memberi izin**.
- Metafora: kata-kata yang tidak terucap, ditulis berkali-kali sampai menjadi orangnya.

## Gaya visual
- Kalimat **rapat per baris**; huruf yang mendarat menjadi "jendela" yang memperlihatkan nada foto (kontras lokal + gamma),
  ditambah lapisan foto ±12% di sela huruf. Tanpa ini wajah sulit dikenali.
- Titik wajah yang dikunjungi kursor: kalimat di sekitarnya jadi emas, mekar 8 garis cahaya, label pendek muncul.

## Gerak
- Tempo: sedang, setiap kejadian jatuh di ketukan lagu
- Kamera: zoom dekat ke satu kata → mundur → diam saat kursor berkeliling → dorong pelan → maju lagi ke kata awal (loop)
- Elemen masuk: kalimat melayang lalu mendarat dalam 3 gelombang (tepi/kerudung → mata/kacamata → wajah)

## Larangan
- Tanpa wajah orang lain tanpa izin
- Tanpa menyalin caption, kode, atau nama akun dari video referensi
- Jumlah kalimat yang ditulis di layar harus sama dengan yang benar-benar tampil (hitung otomatis)

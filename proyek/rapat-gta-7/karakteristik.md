# Karakteristik Video — Seri "Cerita Suka-Suka" (3D kartun)

> Gaya pribadi **Tegar Virdan** untuk video 3D kartun. Pertama dipakai di `rapat-gta-7`, lalu bisa dipakai ulang
> di video 3D berikutnya. Mengikuti "ATURAN VIDEO 3D KARTUN" di `AGENTS.md`.
> Video ref `snapgram.io_405621115469.mp4` hanya **acuan suasana** (dunia 3D cerah + tokoh 2D chibi). Tokoh, warna, dan cerita tetap milik kita sendiri.

## Ukuran
- Resolusi: 1080x1920 (vertikal)
- FPS: 30
- Durasi: < 60 dtk (durasi suara + ±0,5 dtk; tanpa kartu penutup panjang, ujungnya loop ke awal)

## Caption
- Tepi bawah maksimal (Y): 1500; tepi atas ±Y 1370
- Maksimal baris: 2, ±26 karakter per baris
- Posisi horizontal: tengah, margin kiri/kanan 80 px
- Gaya (seperti ref): putih `#FFFFFF`, Poppins 800, 60 px, huruf kecil seperti diucapkan, **garis tepi gelap 8 px** `#1E1B2E` + bayangan keras kecil
- Dipotong per 2–4 kata, ikut suara (cepat, sesuai tempo komedi)
- **Kata lucu/penting menyala kuning** `#FFD23F` dan melompat kecil saat diucapkan (mis. "gepeng", "13 tahun", "Sopo Bayar Kopi")
- Ucapan tokoh (dialog) memakai tanda kutip

## Warna (hex)
- primary: #FF5A36 (merah-oranye: TV, bangku warkop, aksen benda penting)
- secondary: #5221E6 (ungu Tegar: wordmark TV., cahaya TV saat "muntah" tokoh)
- accent: #FFD23F (pop "!?", kata kunci caption, label harga, kata SEDULUR di papan)
- dark: #1E1B2E (garis tepi tokoh & caption, bayangan)
- light: #FFF8EC (krem hangat: dinding, latar terang)
- Pendukung dunia 3D: langit `#8FD3FF`, daun `#4CAF50`, aspal `#4A4A55`, kayu warkop `#B5763A`, cat Warkop STK: kuning `#F7C52B`, hitam `#1C1C1C`, merah `#D7262E`
- Cahaya: siang cerah di rumah → **sore keemasan** di warkop → kilau ungu sesaat saat TV menyala

## Font
- Judul / teks layar: Poppins (berat 800)
- Isi / label kecil: Poppins (berat 600)
- Caption: Poppins (berat 800, 60 px)
- Pop kaget: "!?" gambar tangan, kuning `#FFD23F` bergaris tepi `#1E1B2E`

## Tokoh / Metafora
- **Tokoh utama: Tegar ("aku")**, digambar ulang dengan gaya kartu 2D chibi (`toon.ts`):
  kepala bulat besar, mata bulat cokelat tua, pipi merona tipis, kulit sawo matang,
  **rambut cokelat tua tebal belah tengah** (bukan botak seperti bawaan skill), kemeja putih + dasi navy, celana gelap.
  Tanpa kacamata (supaya beda dari tokoh di video ref).
- Tokoh pendukung `rapat-gta-7`: CJ, Niko, Michael, Franklin, Trevor, Lucia & Jason sebagai **parodi chibi** gaya kita
  (pengecualian atas permintaan pengguna, lihat naskah), plus Cak Warkop (orisinal).
- Semua tokoh: garis tepi gelap tebal `#1E1B2E`, warna rata, menerima cahaya & bayangan dunia 3D, **selalu bergerak kecil** (napas/kedip), tidak pernah membeku.
- Metafora visual: **dunia game bocor ke dunia nyata** (TV menggembung, uang game pecah jadi piksel, panah giliran di atas kepala).

## Gaya visual
- Tipe: **tokoh 2D chibi di dunia 3D** (skill `cartoon-3d-short`, template **court/PBR**: cahaya matahari + bayangan lembut,
  latar sedikit buram, warna jenuh, tanpa garis tinta di bangunan, sama seperti suasana ref)
- Suasana: cerah, hangat, kampung kota Surabaya (rumah petak, warkop pinggir jalan, motor, pohon rindang)
- Papan nama: teks biasa Poppins (mis. "WARKOP STK · SEDULUR TUNGGAL KOPI"), tanpa meniru logo asli
- Tanda tangan Tegar:
  - Wordmark **TV.** kecil kanan atas (Y 62–150, Poppins 800, ±64 px, ungu `#5221E6` bergaris tepi putih)
  - Label seri kecil di bawahnya: **`Cerita Suka-Suka · ep. 1`**
  - Pop **"!?"** kuning di atas kepala tiap momen kaget
- **Jalur layar:** 0–220 wordmark · 220–1350 adegan & tokoh (kepala tokoh utama sekitar Y 700–1000) · 1370–1500 caption · di bawah 1500 kosong (UI Shorts/Reels/TikTok)

## Gerak
- Tempo: **cepat** (komedi; kejadian/gag baru tiap 3–5 dtk)
- Kamera: **aktif**: gerak hentakan *ease-out* (cepat di awal, melambat 8–10 frame), dorong pelan saat diam,
  sedikit miring saat kaget, *whip pan* atau mengikuti benda saat pindah tempat; hampir tanpa potongan keras
- Cara elemen masuk: tokoh **melompat/terlempar** keluar TV dengan squash & stretch; pop "!?" dan teks **memantul** (spring);
  mata bergerak dulu, baru badan (akting skill)
- Momen lucu ditahan 6–10 frame sebelum kejadian berikutnya (beri waktu tertawa)

## Larangan
- Tanpa logo pihak lain: tanpa logo GTA/Rockstar, tanpa logo/papan asli STK (nama STK boleh, atas permintaan pengguna)
- Tokoh game hanya sebagai **parodi chibi gambar sendiri** kalau pengguna memintanya; tanpa artwork, cuplikan, suara, atau musik resmi
- Tanpa menyalin tokoh, kostum khas, atau adegan dari video ref
- Tanpa senjata, darah, atau kekerasan
- Tanpa teks/elemen penting di bawah Y 1500 atau di luar margin 80 px
- Angka di layar harus ada di tabel sumber fakta naskah
- Musik/SFX hanya yang lisensinya jelas (CC BY wajib dikreditkan)

# Karakteristik Video — "NPC Minta Cuti" (Seri Cerita Suka-Suka, 3D kartun)

> Dasar: `TegarVideo/cerita-suka-suka/karakteristik.md` (gaya seri, dipakai sejak `rapat-gta-7`).
> Yang **sama** dengan seri: ukuran, caption, font, warna utama, tokoh Tegar, gaya visual, gerak.
> Yang **baru** untuk video ini ditandai 🆕: set kamar malam, tokoh Meowtroblast, dunia game piksel, label ep. 3.

## Ukuran
- Resolusi: 1080x1920 (vertikal)
- FPS: 30
- Durasi: < 60 dtk (target ±50 dtk; durasi suara + ±0,5 dtk; ujungnya loop ke awal)

## Caption
- Tepi bawah maksimal (Y): 1500; tepi atas ±Y 1370
- Maksimal baris: 2, ±26 karakter per baris
- Posisi horizontal: tengah, margin kiri/kanan 80 px
- Gaya: putih `#FFFFFF`, Poppins 800, 60 px, huruf kecil seperti diucapkan, garis tepi gelap 8 px `#1E1B2E` + bayangan keras kecil
- Dipotong per 2–4 kata, ikut suara
- **Kata lucu/penting menyala kuning** `#FFD23F` dan melompat kecil: "lagi cuti", "object pooling", "XP dobel", "dompete", "lembur", "kabel charger", "cutine kapan"
- Ucapan tokoh (dialog) memakai tanda kutip

## Warna (hex)
- primary: #FF5A36 (merah-oranye: aksen benda penting, label)
- secondary: #5221E6 (ungu Tegar: wordmark TV., cahaya layar laptop saat tokoh keluar)
- accent: #FFD23F (pop "!?", kata kunci caption, notifikasi)
- dark: #1E1B2E (garis tepi tokoh & caption, bayangan)
- light: #FFF8EC (krem hangat: dinding kamar)
- 🆕 Warna Meowtroblast (dari aset game Tegar):
  - Peluru bintang: isi `#F5A54A`, tepi `#8E4A3A`
  - Monster Meow: hitam `#141414`, mata putih `#FFFFFF`
  - Dunia game: hijau-tosca gelap `#22393D`, bar HP merah `#E53935`, oranye logo `#FF6A1F`
- 🆕 Pendukung kamar: kayu meja `#A86B3C`, dinding `#EFE3CF`, lantai ubin `#C9B8A0`, kabel hitam `#2A2A2A`
- 🆕 Cahaya: **malam di kamar**. Lampu meja kuning hangat jadi cahaya utama, ditambah cahaya biru-ungu dari layar laptop,
  lampu tumbler/lampu hias kecil di rak (bloom), dan cahaya bulan biru lembut dari jendela.

## Font
- Judul / teks layar: Poppins (berat 800)
- Isi / label kecil: Poppins (berat 600)
- Caption: Poppins (berat 800, 60 px)
- 🆕 Teks di dalam dunia game (stiker "LAGI CUTI", "-1 HP", notifikasi): **Press Start 2P** (piksel, Google Fonts, OFL)
- Pop kaget: "!?" gambar tangan, kuning `#FFD23F` bergaris tepi `#1E1B2E`

## Tokoh / Metafora
- **Tokoh utama: Tegar ("aku")**, kartu 2D chibi (`toon.ts` dari `rapat-gta-7`): kepala bulat besar, mata bulat cokelat tua,
  pipi merona tipis, kulit sawo matang, rambut cokelat tua tebal belah tengah, kemeja putih + dasi navy, celana gelap, tanpa kacamata.
  🆕 Kostum tambahan: kardus kepala kucing bermata spidol (babak 4).
- 🆕 **Monster Meow** (milik Tegar, dari Meowtroblast): kucing hitam pekat, dua mata putih bulat beda ukuran, kaki melengkung.
  Aksesori cuti: kacamata hitam, sandal jepit, koper merah-oranye.
- 🆕 **Para Peluru** (milik Tegar): bintang oranye bertepi cokelat, diberi mata kecil & tangan garis supaya bisa berakting.
  Peluru lembur memakai helm kerja kuning bertulis "LEMBUR".
- 🆕 Tidak dipakai: karakter utama Meowtroblast (rambut merah kuncir) sampai pengguna mengonfirmasi desainnya.
- Semua tokoh: garis tepi gelap tebal `#1E1B2E`, warna rata, menerima cahaya & bayangan dunia 3D, selalu bergerak kecil (napas/kedip).
- Metafora visual: **dunia game bocor ke dunia nyata** (tokoh memanjat keluar layar, bus piksel di atas meja, notifikasi game jadi nyata).

## Gaya visual
- Tipe: **tokoh 2D chibi di dunia 3D** (skill `cartoon-3d-short`, cahaya + bayangan lembut, warna jenuh)
- 🆕 Suasana: kamar kerja malam yang hangat dan berantakan. Isi set (≥ 12 benda): meja kayu, laptop, lampu meja, gelas kopi,
  kabel charger, kardus bekas, rak buku, tanaman pot, sandal di lantai, stopkontak, poster tanpa logo, jam dinding, jendela bulan, lampu hias.
- 🆕 Dunia game (babak 4): lantai tosca gelap dengan kotak piksel, partikel bintang kecil, gaya kotak-kotak; tetap 3D dengan tepi membulat.
- Tanda tangan Tegar:
  - Wordmark **TV.** kecil kanan atas (Y 62–150, Poppins 800, ±64 px, ungu `#5221E6` bergaris tepi putih)
  - 🆕 Label seri kecil di bawahnya: **`Cerita Suka-Suka · ep. 3`** (ep. 2 = Hitung Mundur Ngelag)
  - Pop **"!?"** kuning di atas kepala tiap momen kaget
- **Jalur layar:** 0–220 wordmark · 220–1350 adegan & tokoh (kepala tokoh utama sekitar Y 700–1000) · 1370–1500 caption · di bawah 1500 kosong

## Gerak
- Tempo: **cepat** (gag baru tiap 3–5 dtk)
- Kamera: **aktif**: hentakan *ease-out* 8–10 frame, dorong pelan saat diam, sedikit miring saat kaget,
  🆕 kamera "masuk" ke layar laptop saat pindah ke dunia game dan "keluar" lagi saat bus datang
- Cara elemen masuk: tokoh **memanjat/terlempar** keluar layar dengan squash & stretch; pop "!?" dan teks memantul (spring)
- Momen lucu ditahan 6–10 frame (jangkrik dan ngengat ditahan lebih lama, ±1 dtk)
- Loop: frame terakhir (laptop tertutup, gelap) menyambung ke frame pertama (laptop dibuka)

## Larangan
- Tanpa logo/merek pihak lain (laptop polos tanpa logo, poster tanpa merek)
- Tanpa menyalin tokoh, kostum khas, atau adegan dari video ref atau anime lain
- Tanpa senjata nyata, darah, atau kekerasan. 🆕 Peluru hanya bintang piksel yang memantul lucu; "-1 HP" tanpa luka
- Tanpa teks/elemen penting di bawah Y 1500 atau di luar margin 80 px
- Angka/istilah di layar harus ada di tabel sumber fakta naskah
- Musik/SFX hanya yang lisensinya jelas (ElevenLabs gratis = non-komersial + kredit; CC BY wajib dikreditkan)

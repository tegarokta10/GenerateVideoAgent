# Catatan Review — rapat-gta-7

Isi saat menonton di `npm run studio`. Status: BARU / DIPERBAIKI / OKE.

## Putaran 1

| Detik | Masalah | Perbaikan yang diinginkan | Status |
|-------|---------|---------------------------|--------|
| semua | Tidak ada suara | Salin VO, musik, efek ke `remotion/public/rapat-gta-7/` (`npm run siapkan`) | DIPERBAIKI |
| semua | FPS preview turun | Tokoh dianimasikan "on twos/threes", angka gerak dibulatkan, kanvas tokoh & bayangan diperkecil | DIPERBAIKI |
| semua | Wajah tokoh GTA kurang khas | Ciri baru: CJ cepak + kumis tipis + jenggot dagu; Niko brewok + kantung mata; Michael uban disisir + kerut; Franklin cepak + jenggot dagu; Trevor botak + rambut samping + luka + brewok; Lucia rambut kepang + anting emas; Jason brewok + kumis | DIPERBAIKI |
| 0–8 | Kopi yang diminum CJ janggal | Kopi di dingklik kiri aku sejak frame 1; CJ mendarat di sebelahnya, mengambil gelas yang sama, menyeruput (isi berkurang), memegang gelas kosong | DIPERBAIKI |
| 40–62 | Label harga polos | Label bertulis **$69.99** (Lucia) dan **$79.99** (Jason) | DIPERBAIKI |
| semua | Gerak kamera kurang halus | Jalur kamera dihaluskan (rata-rata Gauss ±0,6 dtk, tanpa melewati potongan) + goyang tangan sangat halus | DIPERBAIKI |
| 29–64 | Meja warkop terlalu besar | Meja jadi rendah & ramping (tinggi 0,42 m), tokoh diperbesar ×1,2 | DIPERBAIKI |
| 28–30, 67–71 | Papan "Sedulur Tunggal Kopi" terpotong | Papan diringkas 2 baris (2,6 m) dan kamera dimundurkan supaya papan utuh | DIPERBAIKI |
| 62–64 | Kembali ke TV sama dengan saat keluar | Tokoh **tersedot**: pelan lalu makin cepat, badan memanjang, berputar, mengecil ke layar | DIPERBAIKI |
| 26–28 | Tokoh menembus tembok | Pintu di dinding kanan kamar terbuka saat "Darurat, Rek!", semua keluar lewat pintu ke teras | DIPERBAIKI |

## Putaran 2

| Detik | Masalah | Perbaikan yang diinginkan | Status |
|-------|---------|---------------------------|--------|
| 10–19 | Niko tertutup CJ saat bicara | Niko mendarat di kanan (di belakang meja kecil), kamera Niko dari kanan; kamera grup dilebarkan | DIPERBAIKI |
| 29–72 | Ada tokoh tertutup / framing jelek | Meja warkop diputar memanjang ke arah kamera: CJ di ujung (pemimpin rapat), lainnya kiri-kanan berselang-seling; kamera dekat diletakkan di garis tengah meja supaya tidak menembus tokoh | DIPERBAIKI |
| 40–62 | Label harga menutupi wajah | Label $69.99 / $79.99 tergantung di kerah baju (dada) | DIPERBAIKI |
| 43–45 | "Seri pitu kapan?" terlalu cepat | Diperlambat 0,8× (1,57 → 1,95 dtk); VO jadi 72,0 dtk; linimasa adegan & efek suara ikut bergeser otomatis | DIPERBAIKI |

## Putaran 3

| # | Masalah | Perbaikan | Status |
|---|---------|-----------|--------|
| 1 | Sorotan papan STK terlalu cepat | Shot papan 28,7–30,75 dtk (sebelumnya 28,7–29,6): kamera naik pelan ke papan lalu ditahan ±0,9 dtk, baru potong ke meja saat "GTA pitu onok gak?" | DIPERBAIKI |
| 2 | Kamera terlalu zoom di beberapa tokoh | Close-up CJ, Niko, Trevor, Jason, Cak Warkop & aku (akhir) dilebarkan: bingkai kini ±1 m (kepala sampai badan), sebelumnya 0,4–0,7 m (hanya wajah). Kamera Trevor, Jason & akhir dimundurkan | DIPERBAIKI |
| 3 | 1:06 terlihat kosong | Shot dari atas (tokoh kartu tak terlihat) diganti shot setinggi mata. "Yang bayar?": aku sendirian memegang struk, Cak Warkop memutari meja lalu berdiri di samping, tangan menadah. Jeda hening: aku melirik kursi kosong kiri–kanan, gelembung "...", menatap struk. "Aku.": kamera dorong ke wajah lesu | DIPERBAIKI |

## Putaran 4: lingkungan lebih nyata (dari riset skill cartoon-3d-short)

| # | Perubahan | Status |
|---|-----------|--------|
| 1 | Tekstur prosedural (tekstur.ts): tembok plester, keramik per-ubin, kayu berserat, semen bernoda, aspal, seng, kain sofa | DITERAPKAN |
| 2 | Tepi benda dibulatkan (RoundedBoxGeometry) | DITERAPKAN |
| 3 | Cahaya: IBL RoomEnvironment, pantulan lantai hangat, langit biru jenuh, kabut jarak, tone map NEUTRAL | DITERAPKAN |
| 4 | Lampu hangat: lampu dinding + lampu meja di kamar, 18 lampu hias di balok warkop | DITERAPKAN |
| 5 | Bayangan kontak (blob) di bawah kaki tokoh; wajah tetap terang di bayangan | DITERAPKAN |
| 6 | Isi set: plint, jam dinding, rak buku, pot, guling, kardus, stopkontak, keset, sandal (kamar); bangku, galon, krat, tempat sampah, sandal, pot (warkop) | DITERAPKAN |
| 7 | Debu melayang di area bercahaya; post: N8AO + bloom + grade | DITERAPKAN |
| - | Belum dikalibrasi dengan gambar (agen belum melihat hasil). Cadangan dunia lama: dunia-sebelum-realistis.ts di scratchpad sesi | CEK DI STUDIO |

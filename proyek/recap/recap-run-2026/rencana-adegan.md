# Rencana Adegan — recap-run-2026

> Status: **disetujui Tegar 31 Des 2026**, ditambah gerak kamera dan Tegar mini 3D (usul Tegar). Kode sudah ditulis. Naskah v2 · gaya `karakteristik.md`.
> Tanpa VO, jadi waktu dihitung dari naskah, bukan transkrip. Nanti denyut digeser ke ketukan musik terkuat.

| Detik | Pemicu | Animasi | Kamera & gerak | Teks layar |
|---|---|---|---|---|
| 0,0 | Video mulai | Kerangka layar sudah lengkap (tanpa layar kosong). Rute pertama langsung menyala | Kamera diam. Garis berjalan dari awal ke ujung, titik putih di depannya | @tegar.ov · Pelari Pemula · SETAHUN LARI 2026 · hook **"Semua lariku setahun, jadi satu bola"** |
| 0,0–8,9 | Tiap lari, urut tanggal | Rute tergambar di kotak bulannya, 3–6 sekaligus. Selesai → cahaya meredup, garis jadi tipis | Angka naik **seiring panjang rute yang sudah tergambar**, melambat sejak 8,0 | Angka km · LARI · WAKTU LARI · TANJAKAN |
| 2,5 | Hook selesai | Teks hook turun dan menghilang (8 frame) | Kalender tetap berjalan | — |
| 8,9–9,5 | Lari terakhir selesai | Semua angka berhenti; diam sejenak | Diam, supaya totalnya terbaca | Total akhir |
| 9,5–11,0 | Jeda selesai | Kotak & nama bulan memudar. Tiap rute lepas, terbang melengkung, menempel di bola. Berangkat bertahap (Jan dulu, Des terakhir) | Bola mulai berputar saat rute tiba | — |
| 11,0–12,0 | Rute terakhir menempel | Bola utuh; garis di sisi belakang tampak tipis | Putaran pelan 20° per detik | — |
| 12,0–14,5 | — | Bola meredup jadi 25%. Rute Butterfly lepas ke depan, membesar, lalu digambar ulang **ungu** tebal | Bola tetap berputar; rute sorotan menghadap penonton. Diam mulai 13,6 | **PALING NANJAK** · {km} km · naik {tanjakan} m |
| 14,5–15,5 | Rute sorotan menempel lagi | **Denyut:** semua garis menebal dan menyala, puncak di 14,7, lalu turun 1,5 detik | Bola membesar 3% lalu kembali | — |
| 15,5–18,0 | Denyut mereda | Ajakan naik ke tempat teks hook tadi | Bola berputar pelan; semua teks diam sejak 16,0 | **Kamu lari berapa km tahun ini?** |

**Gambar sampul:** detik 14,7 (puncak denyut).

## Tambahan: kamera & Tegar mini
- **0–2,5:** kalender rebah lalu tegak. **2,5–8,9:** kamera menoleh pelan kiri ke kanan; kotak bulan yang sedang terisi terangkat. **8,9:** tegak lurus supaya total terbaca.
- **9,5–11,7:** kamera mengayun 34° ke samping saat rute membentuk bola, lalu kembali dan sedikit melihat dari atas.
- **10,9:** Tegar mini (kaus ungu abu, rompi hitam, sepatu krem) jatuh, mendarat, lalu berlari di puncak bola sampai akhir. Bola berputar 20° per detik mengikuti arah larinya.
- Tidak suka tokohnya? Ubah `PAKAI_PELARI` jadi `false` di `gaya.ts`.

## Data yang dipakai
41 lari · 233,2 km · 32j 3m · tanjakan 1.437 m · 32 rute digambar. Rekaman ganda 24 Des: dipakai yang 21,90 km (pilihan Tegar).

## Versi 15 detik (kurang dari 25 lari)
Kalender selesai di 5,9 dan semua waktu sesudahnya maju 3 detik.

## Cara data dipakai
1. **Total** dihitung dari semua lari, termasuk yang tanpa GPS.
2. **Rute** dibersihkan: titik dalam 300 m dari awal/akhir dibuang, lalu koordinat asli diganti bentuk saja (tanpa lintang/bujur).
   Rute yang habis terpotong tidak digambar, tetapi tetap dihitung.
3. **Kalender:** tiap rute dipusatkan dan diskalakan, lalu disusun di kotak bulannya sedikit bergeser supaya tidak menumpuk persis.
4. **Bola:** titik rute disebar merata di permukaan bola. Sedikit lari → tiap rute lebih besar dan tebal.
5. Kode membaca file bentuk rute di `data-strava/`, yang tidak ikut ke GitHub.

## Teknis
- Komposisi `recap-run-2026`, kode di `remotion/src/videos/recap/recap-run-2026/`
- Bola dihitung dengan rumus 3D sederhana lalu digambar di kanvas 2D; hanya Tegar mini yang memakai three.js
- Huruf Archivo lebar disimpan lokal supaya render tidak bergantung internet

## Yang perlu dicek nanti di Studio
2,5 (hook hilang) · 9,5–11 (kalender ke bola) · 12–14,5 (sorotan) · 14,7 (sampul) · 15,5 (ajakan)

## Pembaruan: musik "Negoro Angin" (31 Des 2026)

Durasi jadi 20 detik supaya kalimat lagunya utuh. Waktu di bawah menggantikan waktu di atas.

| Detik video | Musik | Gambar |
|---|---|---|
| 0–9,8 | reff masuk | kalender rute terisi |
| 9,8–11,4 | awal birama | rute terbang jadi bola |
| 12,8–15,2 | musik mengecil | sorotan Butterfly |
| 15,7 | bass masuk lagi | bola berdenyut |
| 16,7–20 | reff lanjut, mengecil di akhir | ajakan penutup |

## Pembaruan: teks layar bahasa Inggris (31 Des 2026)

Menggantikan teks Indonesia di `naskah.md`, `karakteristik.md`, dan tabel di atas. Template `recap-lari` tetap bahasa Indonesia.

| Lama | Baru |
|---|---|
| Pelari Pemula | Beginner Runner |
| SETAHUN LARI 2026 | MY RUNS IN 2026 |
| Semua lariku setahun, jadi satu bola | A whole year of runs, in one globe |
| LARI · WAKTU LARI · TANJAKAN | RUNS · TIME · ELEVATION |
| PALING NANJAK · 21,90 km · naik 911 m | BIGGEST CLIMB · 21.90 km · 911 m climb |
| Kamu lari berapa km tahun ini? | How many km did you run this year? |
| MEI, AGU, OKT, DES | MAY, AUG, OCT, DEC |
| 233,2 km · 32j 3m · 1.437 m | 233.2 km · 32h 3m · 1,437 m |

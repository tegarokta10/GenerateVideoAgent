---
name: 05-produksi
description: Membuat rencana adegan lalu menulis komposisi Remotion yang membaca karakteristik.md dan transkrip. Agen TIDAK merender di langkah ini.
---

# 05 — Produksi

**JANGAN RENDER.** Tidak ada `remotion render`, `remotion still`, `npm run render`, atau ffmpeg ekspor.

## A. Rencana adegan
1. Salin `templates/rencana-adegan-TEMPLATE.md` ke `proyek/<kategori>/<nama>/rencana-adegan.md`.
2. Baca skill `motion-graphics` (`skills/motion-graphics/SKILL.md`) dan bagian **Gerak** di `karakteristik.md`,
   lalu pilih mekanisme gerak untuk tiap bagian narasi. Kolom visual di `naskah.md` jadi titik awal.
   Kalau `karakteristik.md` lama belum punya bagian Gerak: pakai tempo sedang + kamera halus, kecuali aturan gayanya berkata lain.
3. Isi tabel: detik | kata pemicu | animasi | kamera & gerak | teks layar. Ambil waktu dari `vo-transkrip.json`.
4. **BERHENTI dan tunggu persetujuan pengguna.**

## B. Tulis kode
Setelah disetujui:
1. Buat `remotion/src/videos/<kategori>/<nama>/<Nama>.tsx` (lihat `remotion/src/videos/contoh/Contoh.tsx` sebagai pola).
2. Baca `karakteristik.md`: warna, font, batas Y caption, gerak → jadikan konstanta di file video itu (atau `Gaya` lokal). Jangan ubah `remotion/src/brand.ts` bawaan kecuali pengguna minta.
3. Impor transkrip: `import transkrip from "../../../../../proyek/<kategori>/<nama>/vo-transkrip.json"`, ubah ke kata untuk `<Caption>`.
4. Audio: `<Audio src={staticFile("<nama>/vo.mp3")} />`. (File disalin ke `remotion/public/<nama>/` oleh `npm run siapkan -- <nama>`; itu dijalankan pengguna.)
   **Musik latar / efek suara (opsional): 2 cara, urutannya tetap.**
   1. **Utamakan Openverse** (gratis, tanpa kredit).
   2. **ElevenLabs** hanya kalau Openverse kena batas (429), error, atau tidak ada hasil yang cocok:
      `python scripts/efek-elevenlabs.py proyek/<kategori>/<nama>` (daftar di `proyek/<kategori>/<nama>/audio/elevenlabs.json`;
      paket gratis = non-komersial + wajib kredit "ElevenLabs"; musik via API perlu paket berbayar).
   Cari di Openverse dengan
   `python scripts/cari-audio.py "<kata kunci Inggris>" --maks-detik 120` (Openverse; tambah `--kategori music` atau `sound_effect`).
   Tampilkan daftarnya ke pengguna, minta pilih, lalu unduh: `... --unduh 1 --proyek <nama>`.
   File masuk ke `proyek/<kategori>/<nama>/audio/` dan kredit otomatis tercatat di `proyek/<kategori>/<nama>/kredit-audio.md`.
   Pakai `<Audio src={staticFile("<nama>/audio/<file>")} volume={0.15} />` (musik latar ≤ 0.2).
   Ingatkan pengguna menaruh isi `kredit-audio.md` di deskripsi video (wajib untuk lisensi CC BY). Pakai `--tanpa-atribusi` kalau ingin CC0 saja.
5. Pakai komponen siap pakai: `<Caption>`, `<ProgressBar>`, `<LabelPill>`, `<WindowMock>`.
6. Daftarkan video di `remotion/src/videos/<kategori>/<nama>/daftar.tsx` (salin pola `videos/contoh/daftar.tsx`; ID = `<nama>`, durasi dari transkrip). `Root.tsx` menemukannya otomatis; **jangan mengubah `Root.tsx`**.
7. Jangan memakai logo/tokoh/brand pihak lain.

## C. Aturan tata letak & aset (dari pengalaman produksi)
- **Caption:** tiap potongan maksimal 2 baris. Potongan > ±30 karakter dipecah jadi dua potongan berurutan; jangan kecilkan font.
- **Informasi gambar lebih penting dari tokoh.** Saat ada tangkapan layar, kartu dibuat hampir selebar layar (±900 px) dan tokoh dikecilkan ke pojok bawah agar tidak menutupi kartu.
- **Potong tangkapan layar ke bagian yang penting** (baris kode, teks, panel) agar terbaca; jangan tampilkan seluruh layar yang hurufnya jadi kecil. Teks yang harus dibaca ≥ 44 px di layar.
- **Privasi:** blur nama akun, foto profil, dan "Reply to <nama>" orang lain; potong email, akun, token, API key, dan bar status ponsel. Simpan versi yang sudah disensor di `proyek/<kategori>/<nama>/aset/`, jangan pakai file aslinya.
- **Jangan membuat tangkapan layar palsu.** Kalau tidak ada tangkapan asli, boleh membuat kartu dari teks asli sebuah file (beri nama file di kartunya), atau hapus adegannya.
- **Cuplikan video lain:** audionya dimatikan (`muted`) supaya tidak bentrok dengan narasi.
- **Footage/gambar pihak ketiga** (cuplikan game, film, lagu, logo) hanya boleh kalau lisensinya jelas. Kalau CC BY: tampilkan kredit kecil di layar dan di deskripsi video. Cuplikan game/aplikasi milik pihak lain: tanyakan dulu ke pengguna dan sebutkan risiko klaim hak cipta.
- **Gerak:** ikuti prinsip dan daftar cek di skill `motion-graphics`; kamera memakai pola di `referensi/kamera.md`, caption tetap di luar kamera.
- Semua gerak dari `useCurrentFrame()`; tanpa `Math.random()` dan CSS `transition/animation`.

Selesai: beri tahu pengguna file apa yang dibuat, lalu lanjut ke `06-review-render`.

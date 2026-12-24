# PLAN: Konten Video Instagram + TikTok
Folder: `C:\Users\Tegar\GenerateVideoAgent`

## Aturan untuk Claude Code
- Plan ini dibuat tanpa melihat isi folder. Ikuti kondisi asli kode, laporkan jika berbeda.
- Balas dalam Bahasa Indonesia, ringkas.
- Jangan upload/posting apa pun. Jangan pakai API berbayar tanpa izin.
- Jangan timpa hasil render lama. Commit setelah tiap tahap.
- Catat progres di `PROGRESS.md` agar sesi baru bisa melanjutkan.

## Tahap 0: Audit
- Baca struktur, README, pipeline render, dan video seri yang sudah ada.
- Tulis `AUDIT.md`: tool yang dipakai, cara render, waktu render, bagian yang masih manual, bug.
- **STOP:** tampilkan ringkasan.

## Tahap 1: Arah konten
- Buat 3 prototipe 10 detik, topik sama:
  A. Lanjutan gaya seri lama
  B. Gaya baru: flat motion + tipografi besar
  C. Gaya baru: pixel art / UI game (memanfaatkan latar game dev)
- Semua 1080x1920, teks di area aman (jauh dari tombol kanan dan caption bawah).
- Bandingkan: tampilan, waktu produksi, kemudahan otomatisasi.
- **STOP:** user memilih 1.

## Tahap 2: Produksi
- Jadikan gaya terpilih template: input satu file data per episode (judul, hook, naskah, aset).
- Tulis naskah 10 episode. **STOP** untuk review naskah.
- Render 5 episode pertama.
- Tiap episode: hook di 2 detik pertama, durasi 20-45 detik, subtitle, ajakan di akhir.
- Buat caption + hashtag terpisah untuk IG dan TikTok.
- Ekspor file bersih tanpa watermark untuk kedua platform.

## Tahap 3: Serahkan ke portofolio
- Buat `videos.json`: judul, deskripsi 1 kalimat, tanggal, path thumbnail, path file, link (kosong jika belum diposting).
- Masukkan juga video lama terbaru yang layak dipajang.
- Kompres versi preview web (720p, target di bawah 5 MB) ke folder `porto_export/`.

## Antrean tambahan (jika kuota masih ada)
1. Perintah satu baris untuk render batch.
2. Cek otomatis: teks terpotong, durasi, audio.
3. Naskah + render episode 6-10.
4. Dokumentasikan alur di README.

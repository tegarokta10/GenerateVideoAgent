---
name: 06-review-render
description: Memandu pengguna melihat hasil di Remotion Studio, mencatat revisi, memperbaiki kode, lalu render (oleh pengguna, atau oleh agen jika diizinkan dengan peringatan token).
---

# 06 — Review & Render

**Default: pengguna merender sendiri.** Agen merender hanya kalau pengguna mengizinkan secara eksplisit (lihat "Pilihan render").

## Instruksi untuk pengguna (sampaikan apa adanya)
1. Buka terminal di folder `remotion/` lalu jalankan:
   ```
   npm run siapkan -- <nama>
   npm run studio
   ```
2. Tonton di browser. Salin `templates/catatan-review-TEMPLATE.md` ke `proyek/<kategori>/<nama>/catatan-review.md` (agen boleh membuatkan) dan isi: detik | masalah | perbaikan | status.
3. Beri tahu agen kalau catatan sudah diisi.

## Tugas agen
- Baca `catatan-review.md`, perbaiki kode sesuai tiap baris berstatus BARU, ubah status jadi DIPERBAIKI. Ulangi sampai pengguna puas.
- Kalau catatannya soal gerak (kaku, membosankan, transisi, kamera), pakai skill `motion-graphics`.
- Kalau sudah oke, tawarkan dua pilihan render (hasil: `proyek/<kategori>/<nama>/out/<nama>.mp4`).

## Pilihan render
**A. Pengguna render sendiri (disarankan, hemat token).** Dari folder `remotion/`:
```
npm run render -- <nama>
```
Kalau pengguna tidak nyaman dengan terminal, boleh tuliskan perintah ini dan jelaskan langkahnya satu per satu.

**B. Agen yang merender.** Sebelum menjalankan, SAMPAIKAN peringatan ini:
> ⚠️ Render lewat agen **boros token**: prosesnya lama, keluaran terminal panjang, dan kalau ada revisi harus diulang.
> Disarankan render sendiri. Mau tetap izinkan agen merender? (ya / tidak)

Hanya jika jawabannya jelas "ya": jalankan `npm run render -- <nama>` dari folder `remotion/`, laporkan hasilnya apa adanya
(lokasi file atau pesan galat). Jangan merender ulang tanpa diminta.

## Daftar cek sebelum render (sampaikan ke pengguna)
- Caption ≤ 2 baris di semua potongan; tidak ada teks di bawah Y batas caption.
- Tangkapan layar terbaca, tidak tertutup tokoh, nama/email orang lain sudah diburamkan.
- Kredit lisensi (CC BY) tampil untuk cuplikan/musik pihak ketiga; isi `kredit-audio.md` siap ditempel di deskripsi.
- Narasi, caption, dan visual sama dengan rekaman (bukan draf naskah lama).

## Perbaikan umum
- **Warna aneh / pucat (yuvj420p)**: sudah dipaksa `yuv420p` oleh skrip render. Kalau file lama bermasalah, konversi: `ffmpeg -i in.mp4 -pix_fmt yuv420p -c:v libx264 -c:a copy out.mp4`.
- **Volume kelewat batas / pecah**: turunkan `volume` pada `<Audio>` (mis. `volume={0.8}`) dan pastikan musik latar ≤ 0.2.
- **Caption terpotong**: cek batas Y di `karakteristik.md` dan prop `batasBawah` pada `<Caption>`.
- **Kata salah di caption**: koreksi `vo-transkrip.json`, jangan kodenya.

# Naskah v1 — "Setahun Lari 2026"

> Status: **disetujui Tegar 31 Des 2026.** `{...}` = angka/teks yang diisi kode dari data Strava, tidak ditebak.

- **ID proyek:** `recap-run-2026` · **Format:** 1080×1920, 30 fps, **18 detik**, tanpa VO
- **Tujuan:** penonton melihat setahun lari dalam sekali lihat, lalu menulis jumlah km mereka
- **Penonton:** pengikut Instagram @tegar.ov, termasuk yang baru mulai lari
- **Konsep:** kalender 12 bulan → bola rute 3D → sorotan satu lari → denyut (lihat `BEDAH-REFERENSI.md`)
- **Isi data:** hanya aktivitas lari 1 Jan–31 Des 2026, satuan **km**

## Selalu tampil di layar
- Kiri atas: foto profil bulat + **@tegar.ov** · Kanan atas: label **Pelari Pemula**
- Judul: **SETAHUN LARI 2026**
- Angka raksasa: **{total} km**
- Tiga kolom: **LARI** {jumlah}× · **WAKTU** {jam}j {menit}m · **ELEVASI** {meter} m
- ±15% bagian bawah kosong untuk teks Instagram

## Tabel adegan

| Detik | Label | Teks layar tambahan | Visual |
|---|---|---|---|
| 0–1 | HOOK | — | Rute pertama langsung menyala di kotak bulannya → angka mulai naik dari 0 |
| 1–9,5 | PERJALANAN | Nama bulan (JAN–DES) | Rute tergambar urut tanggal, beberapa sekaligus, titik terang di ujung → meredup jadi garis tipis; jarak, jumlah, waktu, dan elevasi ikut naik |
| (di dalamnya) | KENDALA JUJUR | — | Bulan tanpa lari tetap kosong dan pudar; tidak ditutupi |
| 9,5–11 | BERUBAH | — | Angka berhenti → kotak memudar, semua rute terbang dan membungkus bola 3D |
| 11–12 | HASIL | — | Bola penuh berputar pelan |
| 12–14,5 | SOROTAN | {nama lari} · {km} km · {waktu} | Bola meredup → satu rute digambar besar dan tebal |
| 14,5–16 | DENYUT | — | Rute kembali ke bola → seluruh bola menyala sekali (momen sampul) |
| 16–18 | AJAKAN | **Kamu lari berapa km tahun ini?** | Ajakan muncul di bawah angka; bola tetap berputar |

## Aturan data
- Semua angka dihitung kode dari data Strava. Waktu = waktu bergerak.
- Lari tanpa GPS (treadmill) masuk hitungan, tetapi tidak digambar.
- Sorotan bawaan: **lari terjauh**, kecuali Tegar memilih yang lain.
- Tanpa peta, nama tempat, dan logo Strava. Ujung awal dan akhir rute dipotong supaya lokasi rumah tidak terlihat; angka jarak tetap utuh.
- Kalau rutenya sedikit, garis dibuat lebih tebal dan besar supaya bola tidak tampak kosong. Rute tidak digandakan.

## Masih menunggu
- [ ] Data Strava 2026
- [x] Foto profil → `aset/profil.jpg`
- [ ] Lari untuk sorotan (opsional)
- [ ] Musik (menyusul; denyut digeser ke ketukan terkuat)

## Sumber fakta
| Klaim | Sumber |
|---|---|
| Semua angka, rute, dan nama lari | Data Strava Tegar (belum ada) |
| "Pelari Pemula" | Pilihan Tegar, 31 Des 2026 |

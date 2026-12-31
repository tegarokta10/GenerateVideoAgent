# Naskah v2 — "Setahun Lari 2026"

> **Teks layar kini bahasa Inggris dan durasi 20 detik.** Lihat bagian "Pembaruan" di `rencana-adegan.md`.
>
> Status: **v2: enam perbaikan review disetujui Tegar 31 Des 2026** (v1 di `arsip/`). `{...}` = angka/teks yang diisi kode dari data Strava, tidak ditebak.

- **ID proyek:** `recap-run-2026` · **Format:** 1080×1920, 30 fps, **18 detik** (15 detik kalau larinya kurang dari 25 kali), tanpa VO
- **Tujuan:** penonton melihat setahun lari dalam sekali lihat, lalu menulis jumlah km mereka
- **Penonton:** pengikut Instagram @tegar.ov, termasuk yang baru mulai lari
- **Konsep:** kalender 12 bulan → bola rute 3D → sorotan satu lari → denyut (lihat `BEDAH-REFERENSI.md`)
- **Isi data:** hanya aktivitas lari 1 Jan–31 Des 2026, satuan **km**

## Selalu tampil di layar
- Kiri atas: foto profil bulat + **@tegar.ov** · Kanan atas: label **Pelari Pemula**
- Judul: **SETAHUN LARI 2026**
- Angka raksasa: **{total} km**
- Tiga kolom: **LARI** {jumlah}× · **WAKTU LARI** {jam}j {menit}m · **TANJAKAN** {meter} m
- ±15% bagian bawah kosong untuk teks Instagram

## Tabel adegan

| Detik | Label | Teks layar tambahan | Visual |
|---|---|---|---|
| 0–2,5 | HOOK | **Semua lariku setahun, jadi satu bola** | Rute pertama langsung menyala di kotak bulannya → angka mulai naik dari 0 |
| 0–9,5 | PERJALANAN | Nama bulan (JAN–DES) | Rute tergambar urut tanggal, beberapa sekaligus, titik terang di ujung → meredup jadi garis tipis; jarak, jumlah, waktu, dan tanjakan ikut naik |
| (di dalamnya) | KENDALA JUJUR | — | Bulan tanpa lari tetap kosong dan pudar; tidak ditutupi |
| 9,5–11 | BERUBAH | — | Angka berhenti → kotak memudar, semua rute terbang dan membungkus bola 3D |
| 11–12 | HASIL | — | Bola penuh berputar pelan |
| 12–14,5 | SOROTAN | **PALING NANJAK** · {km} km · naik {tanjakan} m | Bola meredup → satu rute digambar besar dan tebal |
| 14,5–15,5 | DENYUT | — | Rute kembali ke bola → seluruh bola menyala sekali (momen sampul) |
| 15,5–18 | AJAKAN | **Kamu lari berapa km tahun ini?** | Ajakan muncul di bawah angka; bola tetap berputar |

## Aturan data
- Semua angka dihitung kode dari data Strava. Waktu = waktu bergerak.
- Lari tanpa GPS (treadmill) masuk hitungan, tetapi tidak digambar.
- Sorotan: **lari Butterfly 24 Desember** (21,90 km, naik 911 m), pilihan Tegar; tanjakan terbanyak di 2026.
- Tanpa peta, nama tempat, dan logo Strava. Semua titik dalam **300 m** dari awal dan akhir lari disembunyikan, termasuk saat rute melintas lagi di tengah jalan; angka jarak tetap utuh. **Pengecualian:** rute Butterfly tampil utuh dan ujungnya disambung (permintaan Tegar; mulainya 39 km dari lari lain, bukan area rumah).
- Kalau rutenya sedikit, garis dibuat lebih tebal dan besar supaya bola tidak tampak kosong. Rute tidak digandakan.

## Masih menunggu
- [x] Data Strava 2026 (ambil ulang kalau ada lari lagi)
- [x] Foto profil → `aset/profil.jpg`
- [x] Lari untuk sorotan: Butterfly 24 Des
- [ ] Musik (menyusul; denyut digeser ke ketukan terkuat)

## Sumber fakta
| Klaim | Sumber |
|---|---|
| Semua angka, rute, dan nama lari | Data Strava Tegar, diambil 31 Des 2026 |
| "Pelari Pemula" | Pilihan Tegar, 31 Des 2026 |

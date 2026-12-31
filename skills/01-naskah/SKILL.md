---
name: 01-naskah
description: Menulis naskah video vertikal dari topik pengguna. Pakai saat pengguna berkata "mulai video baru" atau memberi topik video.
---

# 01 — Naskah

1. Tanyakan satu per satu (boleh digabung jadi satu pesan singkat):
   - Topik video
   - Tujuan (apa yang penonton harus lakukan/pahami setelah menonton)
   - Durasi (default 60–90 detik)
   - Penonton (siapa, level pengetahuan)
2. Tentukan nama video (huruf kecil, tanda hubung), pilih kategori (`cerita-suka-suka`, `naratif-edukatif`, `musik-lirik`, `recap`; lihat `AGENTS.md`), lalu buat folder `proyek/<kategori>/<nama>/`.
3. Salin `templates/naskah-TEMPLATE.md` ke `proyek/<kategori>/<nama>/naskah.md` lalu isi tabel: detik | label | narasi | visual.
4. Struktur wajib: **hook (≤8 dtk) → langkah → 1 kendala jujur → hasil → ajakan**.
   - **Kolom visual ditulis sebagai kejadian, bukan benda diam:** apa yang berubah dan apa akibatnya
     (bukan "gambar HP", tetapi "satu tombol ditekan → pesanan memenuhi layar").
     Ambil ide dari `skills/motion-graphics/referensi/mekanisme.md`. Cukup satu aksi utama per baris; detail kamera nanti di langkah 5.
5. Narasi pendek, bahasa lisan, satu ide per kalimat. Jangan pakai logo/tokoh/brand pihak lain.
   - **Klaim nyata harus ada sumbernya** (portofolio, data, atau ucapan pengguna). Tambah bagian "Sumber fakta" di bawah tabel.
     Jangan menyebut jumlah ("banyak yang minta", angka hasil) kalau buktinya tidak ada; pakai versi aman ("ada yang minta").
   - Tiap kalimat narasi maksimal ±64 karakter (muat 2 baris caption).
6. Tampilkan naskah ke pengguna. **BERHENTI dan tunggu persetujuan.** Setelah setuju, lanjut ke `02-gaya-saya`.

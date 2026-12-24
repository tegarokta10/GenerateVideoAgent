# PROGRESS — Plan Video Akhir Tahun

Plan: `PLAN_5_VIDEO.md` (menggantikan Tahap 1–2 di `PLAN_VIDEO.md`). Jadwal kerja: `JADWAL_2_HARI (1).md`, `TUGAS_SAYA_2_HARI.md` (masih versi "10 episode", perlu disesuaikan). Jadwal upload: `JADWAL_UPLOAD.md`.
Terakhir diperbarui: Rabu 23 Des 2026 malam. Pengguna kembali **Kamis 24 Des siang**.

| Tahap | Status | Catatan |
|---|---|---|
| 0 Audit | SELESAI | `AUDIT.md` |
| 1 Arah konten | SELESAI | 5 video disetujui, folder di `proyek/` |
| 2 Produksi | BERJALAN | lihat tabel per video |
| 3 Portofolio | BELUM | `videos.json`, `porto_export/` |

## Status per video (alur 7 langkah)
| Video | Upload | Posisi |
|---|---|---|
| gamedev-coyote-time | Jum 25 Des 19.00 (atau Sab 26) | Langkah 3 SELESAI (5 perbaikan diterapkan, ±39–42 dtk). **Langkah 4: pengguna buat VO** dari `vo-template.md` |
| gamedev-delta-time | Min 27 Des 19.00 | Langkah 3 SELESAI (3 perbaikan, ±42–46 dtk). Langkah 4: VO |
| doom-end-of-the-world (versi penuh 2:47) | segera (pengguna lupa upload) | Kode lengkap 25 adegan. **Tinggal render oleh pengguna** + `caption-posting.md` sudah dibuat |
| cerita-tahun-baru-ngelag | **Kam 31 Des 17.00 (tidak bisa digeser)** | Plan narasi saja; kerjakan **sebelum** NPC cuti |
| cerita-npc-minta-cuti | Sen 28 Des (boleh mundur 2 Jan) | Plan narasi saja |
| musik-tren-akhir-tahun | Rab 30 Des | Menunggu referensi baru + pilihan lagu |
| **BARU 24 Des:** kata-jadi-wajah-natty (`TegarVideo/VideoSoryy/` + `proyek/kata-jadi-wajah-natty/`) | belum dijadwal (saran 1 Jan) | Izin Natty ADA. v2: tema sorry, teks Inggris, lagu Pamungkas (58–82 dtk) masuk langsung, wajah per-baris + nada foto. tsc lolos. Tata letak DISETUJUI (panel kode diturunkan ke Y 1340). **Tinggal render oleh pengguna** + caption posting |

Semua folder sudah punya `plan.md` + `SUMBER-ASET.md` + `aset/`. Game dev sudah punya `naskah.md`, `karakteristik.md` (disetujui), `vo-template.md` (Gemini 3.1 Flash TTS, suara Umbriel).

## LANJUTKAN BESOK (urut)
1. Tanyakan: **8 usulan perbaikan naskah game dev** diterapkan semua? Ringkasnya:
   coyote — (1) tambah kendala jujur "Tapi jangan kepanjangan, nanti karakternya bisa jalan di udara." (2) "beberapa frame" → "sekejap mata"
   (3) "Jari kita selalu sedikit telat dari yang mata lihat." (4) "plus kebalikannya" → "plus satu trik lagi" + "Tekan lompat sedikit sebelum mendarat, tetap dihitung." (5) hook: tebing sudah tergambar sejak frame 1.
   delta — (6) tambah "Tapi delta time tidak menambah FPS. Di PC lemah, game tetap patah-patah." (7) "Kerusakannya ikut FPS. Akhirnya diperbaiki lewat patch." (8) "Game menggambar ulang layar berkali-kali tiap detik." + "Tiap gambar disebut frame. Jumlahnya per detik: FPS."
   Terapkan ke `naskah.md` **dan** `vo-template.md`.
2. Langkah 4: pengguna membuat VO coyote time **paling lambat Kamis siang** (upload Jumat). Ubah wav → `vo.mp3`, transkripsi.
3. Langkah 5 coyote time → lalu delta time.
4. Mulai naskah **Hitung Mundur Ngelag** (`cartoon-3d-short`, naskah di `TegarVideo/Ceritasukasuka/`).
5. **INGATKAN:** pengguna punya referensi baru untuk video musik → minta file ke `proyek/musik-tren-akhir-tahun/referensi/` + pilih lagu.
6. Sesuaikan `TUGAS_SAYA_2_HARI.md` dengan 5 video.

## Alat
- rea-video terpasang di `C:\Users\Tegar\tools\rea-video\.venv\Scripts\rea-video.exe` (bahasa en), skill di `~/.claude/skills/rea-video`.

## Pertanyaan terbuka
- Apakah Meowtroblast memakai delta time? (opsional +1 kalimat di video delta time)
- Karakter utama Meowtroblast desain sendiri? (mirip tokoh anime terkenal)
- Render: pengguna sendiri (default AGENTS.md) atau izinkan agen?
- Efek suara ElevenLabs = non-komersial + wajib kredit.

# PROGRESS — Plan Video Akhir Tahun

Plan: `PLAN_5_VIDEO.md` (menggantikan Tahap 1–2 di `PLAN_VIDEO.md`). Jadwal kerja: `JADWAL_2_HARI (1).md`, `TUGAS_SAYA_2_HARI.md` (masih versi "10 episode", perlu disesuaikan). Jadwal upload: `JADWAL_UPLOAD.md`.
Terakhir diperbarui: Kamis 24 Des 2026 malam. Pengguna kembali **Jumat 25 Des pagi**.

| Tahap | Status | Catatan |
|---|---|---|
| 0 Audit | SELESAI | `AUDIT.md` |
| 1 Arah konten | SELESAI | 5 video disetujui, folder di `proyek/` |
| 2 Produksi | BERJALAN | lihat tabel per video |
| 3 Portofolio | BELUM | `videos.json`, `porto_export/` |

## Status per video (alur 7 langkah)
| Video | Upload | Posisi |
|---|---|---|
| gamedev-coyote-time | **Sab 26 Des 19.00** | v4: VO baru (43,3 dtk + kartu penutup 2,5 dtk = 45,8 dtk), transkrip dikoreksi, kode menyesuaikan otomatis, tsc lolos. **Langkah 6: pengguna cek di Studio lalu render** |
| gamedev-delta-time | Min 27 Des 19.00 | Langkah 5 SELESAI: `remotion/src/videos/gamedev-delta-time/` (7 stasiun blueprint, Meowtroblast, ciri khas Tegar, SFX ElevenLabs + musik CC0 Stage 1), 53,7 dtk, tsc lolos. **Langkah 6: pengguna cek di Studio** + kartu sumber gameplay Meowtroblast (logo; tautan menunggu dari pengguna) |
| doom-end-of-the-world (versi penuh 2:47) | segera | Pengguna render sendiri. `caption-posting.md` sudah ada |
| cerita-tahun-baru-ngelag | **Kam 31 Des 17.00 (tidak bisa digeser)** | Naskah **v2** (review langkah 3 diterapkan) di `TegarVideo/Ceritasukasuka/`. Langkah 4: template narasi (`vo-narasi-template.md`) + `suara-tokoh/dialog.json` siap; dialog tokoh SELESAI (7 baris, ElevenLabs 330 kredit, tag tidak terbaca); **menunggu narasi dari pengguna** (`narasi-utuh.wav`) |
| cerita-npc-minta-cuti | Sen 28 Des (boleh mundur 2 Jan) | Plan narasi saja |
| musik-tren-akhir-tahun | Rab 30 Des 20.00 | v2.2: adegan menyetir diganti **Atap Kota** (telentang di lantai papan catur → bangkit, angkat raja), email lamaran ditolak di HP atap, kalimat penutup muncul 960/1000 & tampil sampai ±1105 (bisa dibaca), papan 3D: lampu sorot + berkas cahaya + debu + percikan tumbukan + bahan mengilap + vignette, **loop mulus** (frame pembuka beku dilarutkan di 22 frame terakhir). tsc lolos. Kode lokal. v2.4: loop diperbaiki (close-up raja lebih dekat, kamera diam dulu, raja miring & salib hilang seperti frame 0, larut 24 frame), email detik 26 tampil ±3,3 dtk. **Langkah 6: pengguna cek** |
| **BARU 24 Des:** kata-jadi-wajah-natty (`TegarVideo/VideoSoryy/` + `proyek/kata-jadi-wajah-natty/`) | belum dijadwal (saran 1 Jan) | Izin Natty ADA. v2: tema sorry, teks Inggris, lagu Pamungkas (58–82 dtk) masuk langsung, wajah per-baris + nada foto. tsc lolos. Tata letak DISETUJUI (panel kode diturunkan ke Y 1340). **Tinggal render oleh pengguna** + caption posting |

Semua folder sudah punya `plan.md` + `SUMBER-ASET.md` + `aset/`. Game dev sudah punya `naskah.md`, `karakteristik.md` (disetujui), `vo-template.md` (Gemini 3.1 Flash TTS, suara Umbriel).

## LANJUTKAN BESOK
Rencana lengkap Jumat 25 Des: **`PlanningAkhirTahun/BESOK-JUMAT-25-DES.md`** (baca ini dulu di awal sesi).

## Alat
- rea-video terpasang di `C:\Users\Tegar\tools\rea-video\.venv\Scripts\rea-video.exe` (bahasa en), skill di `~/.claude/skills/rea-video`.

## Pertanyaan terbuka
- Apakah Meowtroblast memakai delta time? (opsional +1 kalimat di video delta time)
- Karakter utama Meowtroblast desain sendiri? (mirip tokoh anime terkenal)
- Render: pengguna sendiri (default AGENTS.md) atau izinkan agen?
- Efek suara ElevenLabs = non-komersial + wajib kredit.

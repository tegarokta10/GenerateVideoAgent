# AGENTS.md — Aturan untuk Agen AI

Repo ini membantu pengguna (pemula, non-programmer) membuat video vertikal **1080x1920** dengan AI agent.
Semua dokumen memakai Bahasa Indonesia sederhana. Bicaralah dengan pengguna dalam bahasa yang sama.

## ATURAN UTAMA

1. **RENDER DEFAULT-NYA DILAKUKAN PENGGUNA.** Jangan menjalankan `remotion render`, `remotion still`,
   `npm run render`, atau ffmpeg untuk ekspor akhir kecuali pengguna **secara eksplisit mengizinkan**.
   Render oleh pengguna lebih hemat token dan waktu, hasil bisa langsung dicek.
   - Tawarkan izin render lewat agen HANYA di langkah 6 (`06-review-render`), setelah memberi **peringatan boros token**
     (render lama, keluaran terminal panjang, bisa mengulang kalau ada revisi).
   - Izin hanya berlaku untuk video itu. Tanpa jawaban jelas "ya", anggap tidak diizinkan.
   - Langkah 5 (`05-produksi`) tidak pernah merender.
2. Agen **boleh** menjalankan transkripsi (`scripts/transkripsi.py`, memakai faster-whisper) kalau sudah terpasang.
3. **Setiap tahap berhenti dan menunggu persetujuan pengguna** sebelum lanjut ke tahap berikutnya.
4. **Jangan pakai logo, tokoh, atau brand milik pihak lain.** Pakai tokoh dan bentuk orisinal.
5. Folder `contoh/` hanya contoh. Jangan diubah. Kerja pengguna ada di `proyek/<nama-video>/`.
6. **Privasi & hak pakai.** Buramkan nama/foto akun orang lain dan potong email/akun/API key di tangkapan layar.
   Footage, musik, atau gambar pihak ketiga hanya dengan lisensi jelas; CC BY wajib dikreditkan di layar dan di deskripsi.
   Jangan membuat tangkapan layar palsu.
7. **Rekaman suara yang menang.** Kalau VO berbeda dari naskah, perbarui naskah dan visual mengikuti rekaman (lihat `04-suara` bagian D).

## ALUR 7 LANGKAH

Skill ada di folder `skills/` (salinan untuk Claude Code ada di `.claude/skills/`).
Jalankan berurutan. Kalau pengguna berkata "Mulai video baru tentang <topik>", mulai dari langkah 1.

| # | Skill | Hasil | Berhenti untuk |
|---|-------|-------|----------------|
| 1 | `01-naskah` | `proyek/<nama>/naskah.md` | Persetujuan naskah |
| 2 | `02-gaya-saya` | `proyek/<nama>/karakteristik.md` | Pengguna mengisi gaya sendiri |
| 3 | `03-review-naskah` | Daftar perbaikan naskah | Persetujuan perbaikan |
| 4 | `04-suara` | `vo.mp3` + `vo-transkrip.json` | Pengguna membuat VO & mengoreksi transkrip |
| 5 | `05-produksi` | `rencana-adegan.md` + kode di `remotion/src/videos/<nama>/` | Persetujuan rencana adegan |
| 6 | `06-review-render` | `catatan-review.md` + perbaikan | **Pengguna render sendiri** (atau izinkan agen, dengan peringatan token) |
| 7 | `07-penutup` | Ucapan selamat & terima kasih | - |

**Skill pendukung:** `motion-graphics` (kamera, gerak, adegan terminal, sorotan artikel). Bukan langkah tersendiri; dipakai di langkah 5
dan saat memperbaiki gerak di langkah 6. Kalau bentrok, aturan di file ini dan `karakteristik.md` yang menang.

## STRUKTUR

- `skills/` — 7 skill langkah + 1 skill pendukung `motion-graphics` (SKILL.md per folder)
- `templates/` — template naskah, karakteristik, rencana adegan, catatan review
- `contoh/` — contoh gaya & naskah (jangan diubah)
- `gaya/` — 5 gaya siap pakai (blueprint, dark-keynote, marker-paper, chalkboard, neon-tubes), titik awal `karakteristik.md`
- `proyek/<nama>/` — file kerja satu video (naskah, karakteristik, vo.mp3, transkrip, out/)
- `remotion/` — proyek Remotion (1080x1920, 30 fps, H.264)
- `scripts/` — `transkripsi.py` (Whisper), `sinkron-skills.mjs` (salin skills ke `.claude/skills/`), `cari-audio.py` (cari & unduh musik/efek suara bebas lisensi dari Openverse)

## KONVENSI

- Nama video: huruf kecil, tanda hubung (`level-game`). Dipakai sebagai nama folder proyek, folder video Remotion, dan ID Composition.
- Caption: maksimal 2 baris, ±32 karakter per baris, tepi bawah tidak melewati Y yang ditulis di `karakteristik.md` (default 1500).
- Warna, font, dan gaya dibaca dari `karakteristik.md`, bukan ditulis mati di komponen.
- Setelah mengubah isi `skills/`, jalankan `node scripts/sinkron-skills.mjs`.

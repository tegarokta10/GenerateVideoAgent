# AUDIT — GenerateVideoAgent (Tahap 0)

Tanggal: Rabu 23 Des 2026.

## 1. Tool yang dipakai
| Tool | Versi / status |
|---|---|
| Remotion (React) | 4.0.x, 1080x1920, 30 fps, H.264 yuv420p |
| three.js + @react-three/fiber + postprocessing | untuk video 3D kartun (seri GTA) |
| Node | v24.15.0 |
| Python + faster-whisper | 3.14, terpasang (transkripsi per kata) |
| ffmpeg / ffprobe | 9.1, terpasang |
| Audio | Openverse (`scripts/cari-audio.py`), ElevenLabs gratis (suara tokoh, non-komersial), Google AI Studio (narasi) |
| TypeScript | `tsc --noEmit` lulus tanpa error |

## 2. Cara render sekarang
- Alur 7 langkah (`AGENTS.md`), 1 video = 1 folder `proyek/<nama>/` + 1 folder kode `remotion/src/videos/<nama>/` (didaftarkan lewat `daftar.tsx`).
- `npm run siapkan -- <nama>` menyalin vo/aset/audio ke `remotion/public/<nama>/`.
- `npm run render -- <nama>` merender **satu** video ke `proyek/<nama>/out/<nama>.mp4` (angle, concurrency 2, timeout 120 dtk).
- Kenyataannya semua hasil ada di `remotion/out/` (tidak ada folder `proyek/*/out/`), jadi render dilakukan dari tombol Render di Studio, bukan lewat `npm run render`.

## 3. Video yang sudah ada (seri)
| Seri | Video | Durasi |
|---|---|---|
| Edukasi game dev (pixel RPG) | bullet-pooling | 85,5 dtk |
| Video lirik / musik | video-motion-music, video-negoroangin-2, cute-gangsta, lyric-world-in-the-end, doom-end-of-the-world(-70) | 49–168 dtk |
| 3D kartun "Cerita suka-suka" (GTA) | gta-tidak-pernah-rilis, rapat-gta-7 | 72–113 dtk |

Semua 1080x1920, 30 fps. Caption posting sudah ada untuk 3 video (`caption-posting.md`).

## 4. Waktu render
Tidak tercatat di mana pun. Perkiraan kasar: video 2D cepat, video 3D (rapat-gta-7) jauh lebih lama karena concurrency 2 + post-processing.
Saran: batch render (antrean tambahan no. 1) sekaligus mencatat lama render per video.

## 5. Bagian yang masih manual
1. Rekam VO (pengguna) dan koreksi transkrip.
2. Setiap video ditulis sebagai kode sendiri (rapat-gta-7 = 3.577 baris). **Belum ada template "1 file data per episode"** seperti yang diminta Tahap 2.
3. Render satu per satu dari Studio; tidak ada render batch.
4. Tidak ada cek otomatis (teks terpotong, durasi, audio).
5. Caption + hashtag ditulis manual, satu versi untuk semua platform (belum dipisah IG vs TikTok).
6. Tidak ada `videos.json` / ekspor preview web.

## 6. Bug & risiko
1. **Cadangan:** `proyek/`, `remotion/src/videos/*` (kecuali contoh) dan `TegarVideo/` di-*ignore* Git. Semua kerja asli Anda **tidak tercadang di Git**. Salin ke drive/cloud sebelum mulai.
2. Ada perubahan belum di-commit (AGENTS.md, package.json, remotion.config.ts, render.mjs, skill baru). Tidak saya sentuh.
3. Lokasi hasil render tidak konsisten (`remotion/out/` vs `proyek/<nama>/out/`); ada nama campur seperti `rapat-gta-7Lighting.mp4`, `gta-tidak-pernah-rilis-asli.mp4`.
4. Durasi video lama 49–168 dtk, sedangkan plan meminta 20–45 dtk per episode.
5. **Bentrok aturan:** plan meminta Claude merender 5 episode, tetapi `AGENTS.md` melarang agen merender tanpa izin eksplisit. Perlu keputusan Anda (lihat PROGRESS.md).
6. ElevenLabs gratis = non-komersial + wajib kredit. Kalau seri baru mau dimonetisasi, suara harus dari sumber lain (rekam sendiri).

## 7. Kesimpulan untuk Tahap 1
- Gaya A (lanjutan seri lama) paling cocok diambil dari **bullet-pooling** (edukasi game dev) karena paling dekat dengan format episode singkat; seri 3D terlalu berat untuk 10 episode dalam 2 hari.
- Gaya B dan C bisa dibuat 2D murni, cepat dirender, dan mudah dijadikan template data.

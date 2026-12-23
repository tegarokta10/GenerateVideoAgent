# Tugas Saya 2 Hari (bagian Video)

Tahap 0 (audit) sudah selesai Rabu 23 Des, jadi Kamis siang bisa langsung masuk Tahap 1.
Prinsip: **Claude mengerjakan yang berat (kode, naskah, perbaikan). Saya mengerjakan keputusan, suara, dan render.**
Render oleh saya sendiri tidak memakan token, jadi token habis untuk pekerjaan yang benar-benar butuh Claude.

## Rabu 23 Des (malam ini, 15 menit)
- [ ] Baca `AUDIT.md`.
- [ ] Jawab 3 pertanyaan di `PROGRESS.md` (topik, suara, siapa yang render).
- [ ] Cek **Settings > Usage** di akun Claude: pastikan reset dan 2x berlaku.

## Kamis 24 Des
| Jam | Yang saya kerjakan | Claude mengerjakan |
|---|---|---|
| 12.00–13.00 | **Cadangkan** `proyek/`, `TegarVideo/`, `remotion/src/videos/` ke drive/cloud (tidak ada di Git). Atur PC agar tidak sleep. | Tahap 1 mulai |
| 13.00–17.00 | Tulis daftar 10 ide episode (1 kalimat per ide). Siapkan tempat rekam yang sunyi. | 3 prototipe 10 dtk (A, B, C) + tabel perbandingan |
| 17.00–18.00 | `npm run studio`, tonton 3 prototipe, **pilih 1 gaya**. | — |
| 18.00–20.30 | Istirahat / makan. | Template 1-file-data-per-episode + naskah 10 episode |
| 20.30–21.30 | **Review naskah 10 episode**, tandai yang diubah. | Perbaiki naskah |
| 21.30–23.00 | **Rekam VO episode 1–5** (atau buat TTS), simpan ke `proyek/<episode>/vo.mp3`. | Transkripsi + isi data episode 1–5 |
| Sebelum tidur | Jalankan render batch 5 episode sendiri (perintah dari Claude). Beri Claude tugas panjang: naskah final + kode episode 6–10, cek otomatis, perintah batch. | Kerja semalam |

## Jumat 25 Des
| Jam | Yang saya kerjakan | Claude mengerjakan |
|---|---|---|
| 08.00–09.00 | Tonton 5 hasil render, isi `catatan-review.md` per episode. | — |
| 09.00–12.00 | **Rekam VO episode 6–10.** | Perbaikan ep 1–5, `videos.json`, preview 720p ke `porto_export/` |
| **12.00–14.00** | **Tekan reset** (paling lambat 14.59). | Transkripsi + data episode 6–10 |
| Sore | Review caption IG & TikTok. Render ulang yang diperbaiki + episode 6–10. | Caption + hashtag terpisah IG/TikTok, perbaikan |
| Malam | Tonton semua, setujui. Jangan posting dulu sampai yakin. | README alur kerja |

## Kalau waktu mepet
1. Satu gaya + 5 episode jadi.
2. Caption IG/TikTok untuk 5 episode itu.
3. `videos.json` + preview web.
Sisanya lanjut sampai 4 Jan selama 2x masih berlaku.

## Tugas panjang yang bagus untuk "menghabiskan token"
- Naskah + kode episode 6–10 sekaligus.
- Skrip cek otomatis (teks terpotong, durasi 20–45 dtk, audio ada).
- Perintah satu baris render batch + catat waktu render.
- Merapikan README alur kerja seri.

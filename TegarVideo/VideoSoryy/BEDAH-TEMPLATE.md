# Bedah Template — "Video text foto.mp4"

Alat: **rea-video 0.1.0** (offline, tanpa VLM) + pemeriksaan gambar oleh Claude. Hasil lengkap: `rea-out/report.html`, `rea-out/VIDEO.md`.
Video ini milik kreator lain; dipakai **hanya untuk belajar struktur**. Foto, teks, musik, dan nama akunnya tidak dipakai.

## Ringkasan
- 24 dtk, 720x1280, 30 fps, **1 shot tanpa potongan**, 100% dibuat dengan kode (three.js + shader, terlihat dari panel kodenya).
- Audio: **hanya musik** (±161 BPM, kemungkinan musik pustaka). Tidak ada VO.
- Layout tetap: **atas ±60%** = mozaik kata, **tengah** = satu baris "POV", **bawah** = panel editor kode yang mengetik, **paling bawah** = nama akun.

## Alur (detik)
| Detik | Atas (mozaik) | Panel kode (1 baris per ketukan) |
|---|---|---|
| 0–2 | Close-up "I'm sorry" di antara kata maaf berbagai bahasa, glow merah muda | `// i said "sorry" 9,000 times…` |
| 2–5 | Kamera mundur; layar penuh kata. Teks miring: "every word, a different language…" | `const words = sorryIn(99)` · `camera.zoomOut(...)` |
| 5–7 | Kata-kata menyusun **foto wajah** hitam-putih (terang-gelap dari kepadatan kata). "…and every word says sorry." | `words.become(myPhoto).blackAndWhite()` |
| 7–17 | Kursor mengunjungi telinga, mata, bibir, pipi, pergelangan. Tiap titik **berwarna, bersinar, mengambang**, label bahasa ("SPANISH · Lo siento"), bar kemajuan berlabel | `cursor.visit(...)` · `spot.colour().shine().float()` |
| 17–20 | Teks merah muda besar "please forgive me" | `say("please forgive me")` |
| 20–24 | Kamera masuk lagi ke "I'm sorry" → **loop** ke awal | `camera.zoomIn(...)` |

## Kenapa template ini kuat
1. Hook visual detik pertama (teks besar bercahaya), lalu **pengungkapan**: kata-kata ternyata wajah.
2. Panel kode = "rahasia dapur" yang membuat penonton menonton ulang.
3. Loop sempurna, tanpa VO → mudah ditonton tanpa suara.

# video-agent-starter

Template untuk membuat **video vertikal (1080x1920)** bersama AI agent, tanpa perlu bisa coding.

## 1. Apa ini & hasil akhirnya

Anda memberi topik, agen AI (Claude Code, Codex, Antigravity, dll) menuntun Anda lewat 7 langkah: naskah, gaya,
review, suara, produksi, review render, penutup. Agen **hanya menulis kode**; **Anda yang merender** di komputer sendiri.
Hasil akhir: satu file `.mp4` vertikal dengan caption sinkron per kata, siap diunggah ke Reels/TikTok/Shorts.

## 2. Persiapan di komputer sendiri

Pasang: **Node.js 20+**, **Git**, **Python 3.10+**, **FFmpeg**. Lalu:

```
pip install faster-whisper
cd remotion
npm install
```

Cek tiap alat (buka terminal / PowerShell):

| Alat | Perintah | Contoh output |
|------|----------|---------------|
| Node.js | `node -v` | `v20.11.0` |
| Git | `git --version` | `git version 2.43.0` |
| Python | `python --version` (Mac: `python3 --version`) | `Python 3.11.5` |
| FFmpeg | `ffmpeg -version` | `ffmpeg version 6.1 ...` |
| faster-whisper | `python -c "import faster_whisper; print('ok')"` | `ok` |

**Windows:** pasang lewat `winget install OpenJS.NodeJS.LTS Git.Git Python.Python.3.12 Gyan.FFmpeg`.
**Mac:** `brew install node git python ffmpeg`.

## 3. Cara memakai

Buka folder repo ini di agen Anda (Claude Code, Codex, atau Antigravity), lalu ketik:

> Mulai video baru tentang <topik Anda>

**Contoh setup awal di Antigravity:** buka folder repo, lalu minta agen menyiapkan semua tools dan skill sesuai README, misalnya:

> Lakukan setup semua tools dan skill sesuai readme.
> Kemudian beri tahu saya kapan saya bisa berikan naskah versi saya dan siap untuk di proses

![Contoh setup awal di Antigravity](docs/contoh-setup-antigravity.png)

Agen akan memeriksa alat yang terpasang, memasang dependensi Python dan Remotion, lalu menyinkronkan dan memeriksa skill.

**Pilihan gaya:** folder [gaya/](gaya/) berisi 5 gaya siap pakai (blueprint, dark-keynote, marker-paper, chalkboard, neon-tubes). Anda bisa memilih salah satu pada langkah 2 lalu mengubahnya jadi milik Anda.

Agen otomatis membaca `AGENTS.md` (Claude Code lewat `CLAUDE.md`, Antigravity lewat `GEMINI.md`).
Untuk Claude Code, skill ada di `.claude/skills/` (salinan `skills/`; sinkronkan dengan `node scripts/sinkron-skills.mjs`).

## 4. Alur 7 langkah

| # | Langkah | Yang dikerjakan agen | Yang dikerjakan Anda |
|---|---------|----------------------|----------------------|
| 1 | Naskah | Menulis naskah dari topik | Memberi topik, menyetujui |
| 2 | Gaya saya | Menyiapkan `karakteristik.md` | Mengisi warna, font, tokoh sendiri |
| 3 | Review naskah | Memeriksa panjang & klaim | Menyetujui perbaikan |
| 4 | Suara | Transkripsi Whisper | Membuat voice over, mengoreksi nama yang salah dengar |
| 5 | Produksi | Rencana adegan + kode Remotion | Menyetujui rencana |
| 6 | Review & render | Memperbaiki sesuai catatan | **Melihat di Studio & render sendiri** |
| 7 | Penutup | Ucapan selamat | Menyimpan `karakteristik.md` |

## 5. Render sendiri

Dari folder `remotion/`:

```
npm run siapkan -- <nama>    # salin vo.mp3 ke Studio
npm run studio               # lihat & cek di browser
npm run render -- <nama>     # hasil: proyek/<nama>/out/<nama>.mp4
```

Coba dulu video contoh: `npm run studio`, pilih **contoh**.

## 6. Masalah umum

1. **`node`/`ffmpeg` tidak dikenali** — pasang ulang, tutup lalu buka lagi terminalnya.
2. **Whisper salah dengar nama** — normal. Koreksi kata di `proyek/<nama>/vo-transkrip.json` (jangan ubah angka waktu).
3. **Warna video pucat/aneh (yuvj420p)** — skrip render sudah memaksa `yuv420p`. Untuk file lama: `ffmpeg -i in.mp4 -pix_fmt yuv420p -c:v libx264 -c:a copy out.mp4`.
4. **Suara pecah / terlalu keras** — turunkan `volume` pada `<Audio>`, mis. `volume={0.8}`.
5. **Caption terpotong** — cek batas Y di `karakteristik.md` (default 1500) dan maksimal 2 baris.

## 7. Lisensi

Kode repo ini: MIT. **Remotion** gratis untuk perorangan dan tim kecil; perusahaan besar perlu lisensi Remotion,
lihat https://www.remotion.dev/license.

Folder `gaya/` diadaptasi dari [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) oleh Lemomo (LemoLab),
lisensi CC BY-NC 4.0 (non-komersial). Perubahan: diringkas dan diterjemahkan. Detail di `gaya/README.md`.

## 8. Terima kasih

Terima kasih kepada Tegar (github.com/tegarokta10), author repo ini. 🙏
Kalau repo ini membantu, beri ⭐ di GitHub.

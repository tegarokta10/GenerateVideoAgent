# video-agent-starter

Template untuk membuat **video vertikal (1080x1920)** bersama AI agent, **tanpa perlu bisa coding**.

## Daftar isi

1. [Apa ini & hasil akhirnya](#1-apa-ini--hasil-akhirnya)
2. [Tutorial dari nol (untuk pemula)](#2-tutorial-dari-nol-untuk-pemula)
3. [Memilih gaya video](#3-memilih-gaya-video)
4. [Alur 7 langkah](#4-alur-7-langkah)
5. [Render sendiri](#5-render-sendiri)
6. [Masalah umum](#6-masalah-umum)
7. [Istilah singkat](#7-istilah-singkat)
8. [Lisensi](#8-lisensi)
9. [Terima kasih](#9-terima-kasih)

## 1. Apa ini & hasil akhirnya

Anda memberi topik. Agen AI (Claude Code, Codex, Antigravity, dll) menuntun Anda lewat 7 langkah:
naskah, gaya, review, suara, produksi, review render, penutup.

- Agen **hanya menulis kode**.
- **Anda yang merender** di komputer sendiri (hemat waktu, hasil bisa langsung dicek).
- Hasil akhir: satu file `.mp4` vertikal dengan caption sinkron per kata, siap diunggah ke Reels, TikTok, atau Shorts.

## 2. Tutorial dari nol (untuk pemula)

Ikuti berurutan. Setiap langkah ada cara mengeceknya. Perkiraan waktu: 20–30 menit.

### Langkah A. Siapkan terminal

Terminal adalah jendela tempat mengetik perintah.

- **Windows:** tekan tombol Windows, ketik **PowerShell**, tekan Enter.
- **Mac:** tekan `Cmd + Spasi`, ketik **Terminal**, tekan Enter.

Perintah di bawah diketik (atau disalin-tempel) ke terminal, lalu tekan **Enter**.

### Langkah B. Pasang 4 alat

| Alat | Fungsi |
|------|--------|
| Node.js 20+ | Menjalankan Remotion (pembuat video) |
| Git | Mengunduh repo ini dari GitHub |
| Python 3.10+ | Menjalankan transkripsi suara |
| FFmpeg | Mengolah audio dan video |

**Windows** (satu perintah):

```
winget install OpenJS.NodeJS.LTS Git.Git Python.Python.3.12 Gyan.FFmpeg
```

**Mac** (perlu [Homebrew](https://brew.sh)):

```
brew install node git python ffmpeg
```

**Setelah selesai, TUTUP terminal lalu buka lagi.** Kalau tidak, alat baru belum dikenali.

### Langkah C. Cek alat sudah terpasang

Ketik satu per satu. Kalau muncul nomor versi, berarti berhasil.

| Alat | Perintah | Contoh output |
|------|----------|---------------|
| Node.js | `node -v` | `v20.11.0` |
| Git | `git --version` | `git version 2.43.0` |
| Python | `python --version` (Mac: `python3 --version`) | `Python 3.11.5` |
| FFmpeg | `ffmpeg -version` | `ffmpeg version 6.1 ...` |

Kalau ada yang bertuliskan "not recognized" atau "command not found", lihat [Masalah umum](#6-masalah-umum).

### Langkah D. Unduh (clone) repo ini

**Cara 1: pakai Git (disarankan)**

1. Pilih tempat menyimpan, misalnya folder Documents:

   ```
   cd Documents
   ```

2. Unduh repo:

   ```
   git clone https://github.com/tegarokta10/GenerateVideoAgent.git
   ```

3. Masuk ke foldernya:

   ```
   cd GenerateVideoAgent
   ```

Muncul folder baru bernama `GenerateVideoAgent`. Itu berarti berhasil.

**Cara 2: tanpa Git**

1. Buka https://github.com/tegarokta10/GenerateVideoAgent
2. Klik tombol hijau **Code**, lalu **Download ZIP**.
3. Ekstrak ZIP-nya ke tempat yang mudah dicari, lalu buka folder hasil ekstrak di terminal.

> Tips: kalau ingin repo sendiri yang bisa diubah bebas, klik **Fork** di halaman GitHub, lalu clone alamat repo hasil fork Anda.

### Langkah E. Pasang kebutuhan proyek

Dari folder repo (`GenerateVideoAgent`), jalankan:

```
pip install faster-whisper
cd remotion
npm install
cd ..
```

Mac: pakai `pip3` kalau `pip` tidak dikenali. `npm install` bisa makan beberapa menit; itu normal.

Cek transkripsi siap:

```
python -c "import faster_whisper; print('ok')"
```

Harus muncul `ok`.

### Langkah F. Buka di agen AI

Pilih salah satu:

- **Claude Code:** buka folder repo di VS Code atau terminal, jalankan `claude`.
- **Antigravity:** pilih **Open Folder**, arahkan ke folder `GenerateVideoAgent`.
- **Codex atau agen lain:** buka folder yang sama.

Agen otomatis membaca aturan di `AGENTS.md` (Claude Code lewat `CLAUDE.md`, Antigravity lewat `GEMINI.md`).

Agar agen menyiapkan semuanya untuk Anda, ketik:

> Lakukan setup semua tools dan skill sesuai readme.
> Kemudian beri tahu saya kapan saya bisa berikan naskah versi saya dan siap untuk di proses

Contoh tampilannya di Antigravity:

![Contoh setup awal di Antigravity](docs/contoh-setup-antigravity.png)

Agen akan memeriksa alat, memasang dependensi Python dan Remotion, lalu menyinkronkan dan memeriksa skill.
Untuk Claude Code, skill ada di `.claude/skills/` (salinan `skills/`). Sinkronkan manual dengan `node scripts/sinkron-skills.mjs`.

### Langkah G. Coba video contoh

Pastikan semua beres sebelum membuat video sendiri:

```
cd remotion
npm run studio
```

Browser terbuka (Remotion Studio). Pilih **contoh** di daftar kiri, lalu tekan spasi untuk memutar.
Untuk berhenti, kembali ke terminal lalu tekan `Ctrl + C`.

### Langkah H. Mulai video pertama Anda

Ketik ke agen:

> Mulai video baru tentang <topik Anda>

Contoh: `Mulai video baru tentang 3 tips hemat listrik di rumah`.
Agen berhenti di setiap tahap dan menunggu persetujuan Anda. Lanjut ke [Alur 7 langkah](#4-alur-7-langkah).

## 3. Memilih gaya video

Folder [gaya/](gaya/) berisi 5 gaya siap pakai. Pilih satu pada langkah 2, lalu ubah warna, font, dan tokohnya jadi milik Anda.

| Gaya | Suasana | Cocok untuk |
|------|---------|-------------|
| [blueprint](gaya/blueprint.md) | Gambar teknik putih di kertas biru | Cara kerja, mesin, proses |
| [dark-keynote](gaya/dark-keynote.md) | Panggung gelap, satu warna aksen | Software, aplikasi, peluncuran |
| [marker-paper](gaya/marker-paper.md) | Spidol tebal di kertas putih | Penjelasan langkah demi langkah |
| [chalkboard](gaya/chalkboard.md) | Kapur di papan tulis hijau | Edukasi, tips singkat |
| [neon-tubes](gaya/neon-tubes.md) | Papan neon di malam hari | Hiburan, kuliner, promosi |

Cukup bilang ke agen, misalnya: `Saya pilih gaya marker-paper`.

## 4. Alur 7 langkah

| # | Langkah | Yang dikerjakan agen | Yang dikerjakan Anda |
|---|---------|----------------------|----------------------|
| 1 | Naskah | Menulis naskah dari topik | Memberi topik, menyetujui |
| 2 | Gaya saya | Menyiapkan `karakteristik.md` | Mengisi warna, font, tokoh sendiri |
| 3 | Review naskah | Memeriksa panjang & klaim | Menyetujui perbaikan |
| 4 | Suara | Transkripsi Whisper | Merekam voice over, mengoreksi nama yang salah dengar |
| 5 | Produksi | Rencana adegan + kode Remotion | Menyetujui rencana |
| 6 | Review & render | Memperbaiki sesuai catatan | **Melihat di Studio & render sendiri** |
| 7 | Penutup | Ucapan selamat | Menyimpan `karakteristik.md` |

Pada langkah 4, simpan rekaman Anda sebagai `proyek/<nama>/vo.mp3`.
File kerja tiap video ada di `proyek/<nama>/`. Folder `contoh/` hanya contoh, jangan diubah.

## 5. Render sendiri

Render dilakukan **Anda**, bukan agen. Dari folder `remotion/`:

```
npm run siapkan -- <nama>    # salin vo.mp3 ke Studio
npm run studio               # lihat & cek di browser
npm run render -- <nama>     # hasil: proyek/<nama>/out/<nama>.mp4
```

`<nama>` adalah nama video (huruf kecil, pakai tanda hubung), misalnya `hemat-listrik`.
Render bisa makan beberapa menit; tunggu sampai terminal kembali menampilkan baris perintah.

## 6. Masalah umum

1. **`node`/`ffmpeg`/`git` tidak dikenali** — pasang ulang, tutup lalu buka lagi terminalnya.
2. **`pip` tidak dikenali** — pakai `python -m pip install faster-whisper` (Mac: `python3 -m pip ...`).
3. **`npm install` gagal** — pastikan Node.js 20 ke atas (`node -v`), pastikan sedang di folder `remotion`, lalu coba lagi.
4. **Whisper salah dengar nama** — normal. Koreksi kata di `proyek/<nama>/vo-transkrip.json` (jangan ubah angka waktu).
5. **Warna video pucat/aneh (yuvj420p)** — skrip render sudah memaksa `yuv420p`. Untuk file lama: `ffmpeg -i in.mp4 -pix_fmt yuv420p -c:v libx264 -c:a copy out.mp4`.
6. **Suara pecah / terlalu keras** — turunkan `volume` pada `<Audio>`, mis. `volume={0.8}`.
7. **Caption terpotong** — cek batas Y di `karakteristik.md` (default 1500) dan maksimal 2 baris.
8. **Studio tidak terbuka** — buka sendiri alamat yang tertulis di terminal, biasanya http://localhost:3000.

## 7. Istilah singkat

- **Clone:** mengunduh salinan repo dari GitHub ke komputer Anda.
- **Repo:** folder proyek yang disimpan di GitHub.
- **Terminal:** jendela untuk mengetik perintah.
- **Remotion:** alat pembuat video dari kode.
- **Render:** proses mengubah kode menjadi file `.mp4`.
- **VO (voice over):** rekaman suara narasi Anda.
- **Skill:** panduan tertulis yang diikuti agen di tiap langkah.

## 8. Lisensi

Kode repo ini: MIT. **Remotion** gratis untuk perorangan dan tim kecil; perusahaan besar perlu lisensi Remotion,
lihat https://www.remotion.dev/license.

Folder `gaya/` diadaptasi dari [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) oleh Lemomo (LemoLab),
lisensi CC BY-NC 4.0 (non-komersial). Perubahan: diringkas dan diterjemahkan. Detail di `gaya/README.md`.

## 9. Terima kasih

Terima kasih kepada Tegar (github.com/tegarokta10), author repo ini. 🙏
Kalau repo ini membantu, beri ⭐ di GitHub.

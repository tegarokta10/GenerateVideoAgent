<p align="center">
  <img src="docs/banner.jpg" alt="GenerateVideoAgent: ketik idenya, jadi videonya" width="100%">
</p>

<p align="center">
  <b>Ubah ide jadi video vertikal 1080x1920 bersama agen AI. Anda cukup mengobrol, agen yang menulis kodenya.</b>
</p>

<p align="center">
  <a href="https://github.com/tegarokta10/GenerateVideoAgent"><img src="https://img.shields.io/badge/Suka%3F-Beri%20bintang-FFC928?logo=github&logoColor=white&labelColor=17130A" alt="Beri bintang di GitHub"></a>
  <a href="#lisensi"><img src="https://img.shields.io/badge/Kode-MIT-17130A" alt="Lisensi kode MIT"></a>
  <a href="https://www.remotion.dev"><img src="https://img.shields.io/badge/Dibuat%20dengan-Remotion-0B84F3" alt="Dibuat dengan Remotion"></a>
  <a href="https://www.instagram.com/tegar.ov"><img src="https://img.shields.io/badge/Instagram-%40tegar.ov-E4405F" alt="Instagram @tegar.ov"></a>
</p>

<p align="center">
  <a href="#contoh-hasil">Contoh hasil</a> ·
  <a href="#mulai-dalam-3-langkah">Mulai</a> ·
  <a href="#bisa-bikin-apa-saja">Bisa bikin apa</a> ·
  <a href="#recap-lari-pakai-data-kamu-sendiri">Recap lari</a> ·
  <a href="#panduan-lengkap">Panduan lengkap</a>
</p>

> 🌏 **In English:** an open-source template for making vertical videos (Reels, TikTok, Shorts) by chatting with an AI coding agent. It writes the script, plans the scenes, syncs captions word by word, and builds the video in Remotion. The docs are in Indonesian, and your agent can translate them for you.

## Contoh hasil

Semua video ini dibuat dengan alur di repo ini. Cuplikannya pendek dan tanpa suara; versi lengkapnya ada di Instagram [@tegar.ov](https://www.instagram.com/tegar.ov).

<table>
  <tr>
    <td align="center" width="33%">
      <img src="docs/contoh-video/bullet-pooling.gif" alt="Cuplikan video Bullet Pooling" width="100%"><br>
      <b>Bullet Pooling</b><br>
      <sub>Penjelasan teknik game, gaya pixel</sub>
    </td>
    <td align="center" width="33%">
      <img src="docs/contoh-video/gta-tidak-pernah-rilis.gif" alt="Cuplikan video Kalau GTA Tidak Pernah Ada" width="100%"><br>
      <b>Kalau GTA Tidak Pernah Ada</b><br>
      <sub>Cerita dan fakta dengan tokoh chibi</sub>
    </td>
    <td align="center" width="33%">
      <img src="docs/contoh-video/rapat-gta-7.gif" alt="Cuplikan video Rapat GTA 7" width="100%"><br>
      <b>Rapat Darurat: GTA 7 Ada Nggak?</b><br>
      <sub>Cerita suka-suka 3D, logat Suroboyoan</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <img src="docs/contoh-video/cute-gangsta.gif" alt="Cuplikan video Cute × Gangsta" width="100%"><br>
      <b>Cute × Gangsta</b><br>
      <sub>Video lirik, tipografi bergerak</sub>
    </td>
    <td align="center" width="33%">
      <img src="docs/contoh-video/recap-lari.gif" alt="Cuplikan video recap lari 2026" width="100%"><br>
      <b>My Runs in 2026</b><br>
      <sub>Recap lari dari data Strava, <a href="#recap-lari-pakai-data-kamu-sendiri">bikin versimu</a></sub>
    </td>
    <td align="center" width="33%">
      <img src="docs/contoh-video/the-end-of-the-world.gif" alt="Cuplikan video The End of the World" width="100%"><br>
      <b>The End of the World</b><br>
      <sub>Lagu jadi cerita lewat kartu</sub>
    </td>
  </tr>
</table>

Mau tahu cara membuatnya? Naskah, gaya, rencana adegan, dan kode sebagian besar video ini ada di [`proyek/`](proyek/) dan [`remotion/src/videos/`](remotion/src/videos/). Video jadi, musik, suara, dan lirik lagu tidak disertakan.

## Mulai dalam 3 langkah

1. **Unduh** repo ini: klik tombol hijau **Code**, pilih **Download ZIP**, lalu ekstrak.
2. **Buka foldernya** di agen AI Anda (Claude Code, Codex, Antigravity, dan sejenisnya), lalu minta agen menyiapkan alatnya:

   ```text
   Lakukan setup semua tools dan skill sesuai readme.
   ```

3. **Ceritakan idenya:**

   ```text
   Mulai video baru tentang kenapa kopi bikin melek
   ```

Agen menuntun Anda dari naskah sampai video siap unggah, dan berhenti di tiap tahap untuk minta persetujuan. Baru pertama kali? Ikuti [tutorial dari nol](#tutorial-dari-nol-tanpa-terminal).

## Bisa bikin apa saja?

| Jenis video | Cukup ketik ke agen |
|---|---|
| 🎓 **Video penjelasan** dengan suara dan caption per kata | *"Mulai video baru tentang ..."* |
| 🎬 **Cerita kartun 3D** yang kocak, tokoh chibi | *"Buat video 3D kartun tentang ..."* |
| 🎵 **Video lirik** yang mengubah lagu jadi cerita | *"Buat video lirik bercerita untuk lagu ini"* |
| 🏃 **Recap lari** setahun dari data Strava | *"Buatkan recap lari saya"* |
| 💐 **Gambar kartun pasangan** ala postingan Instagram | *"Ikuti [docs/TUTORIAL-FOTO-PASANGAN.md](docs/TUTORIAL-FOTO-PASANGAN.md)"* |

**Kenapa pakai template ini?**

- **Gaya Anda sendiri.** Warna, font, dan tokoh disimpan di satu file dan bisa dipakai lagi. Ada [6 gaya siap pakai](#memilih-gaya-video) sebagai titik awal.
- **Anda yang memutuskan.** Naskah dan rencana adegan disetujui dulu sebelum videonya dibuat.
- **Hemat token.** Render dijalankan di komputer Anda, jadi agen tidak menghabiskan token untuk menunggu.
- **Terbuka.** Kode, skill, dan contoh proyeknya bisa dibaca, diubah, dan dipelajari.

> ⭐ **Repo ini berguna?** Beri bintang di kanan atas halaman ini, supaya lebih banyak kreator Indonesia menemukannya.

## Recap lari: pakai data kamu sendiri

<img src="docs/contoh-video/recap-lari.gif" alt="Cuplikan video recap lari @tegar.ov" width="240" align="right">

Datang dari Instagram? Ini tempatnya. 🏃 Rute larimu setahun jadi video vertikal sekitar 18 detik, tanpa coding.

1. **Unduh repo ini** lalu buka di agen AI, misalnya Antigravity.
2. **Siapkan akun Strava.** Datanya diminta gratis di strava.com dan dikirim lewat email (bisa beberapa jam).
3. **Kirim satu pesan ini**, lalu ikuti tuntunannya:

   ```text
   Baca docs/TUTORIAL-RECAP-LARI.md, lalu bantu saya dari mengambil
   data Strava tahun ini sampai videonya jadi.
   Tuntun saya satu langkah demi satu langkah.
   ```

👉 **[Tutorial lengkap + pesan siap salin](docs/TUTORIAL-RECAP-LARI.md)**: pakai laptop, dari HP dengan laptop menyala, atau HP saja (percobaan).

Belum punya datanya? Ketik *"Coba template recap-lari dengan data contoh"*.

📸 Contoh video lengkapnya ada di Instagram [@tegar.ov](https://www.instagram.com/tegar.ov).

> Jangan unggah data Strava ke GitHub, karena isinya lokasi larimu.

## Yang baru

<details>
<summary><b>Lihat fitur terbaru (Desember 2026)</b></summary>

| Apa | Isinya |
|-----|--------|
| 🏃 **Recap lari dari Strava** | Bikin video rangkuman larimu setahun dengan data sendiri. [Mulai di sini](#recap-lari-pakai-data-kamu-sendiri). |
| 🎬 **Video kartun 3D** | Skill [`cartoon-3d-short`](skills/cartoon-3d-short/SKILL.md): tokoh chibi 2D di dunia 3D (three.js + Remotion), lengkap dengan tekstur, cahaya hangat, dan post-processing. Aturan khusus (Bahasa Indonesia, < 60 dtk, kocak) ada di `AGENTS.md`. |
| 🎵 **Video lirik bercerita** | Skill [`lirik-kartu-cerita`](skills/lirik-kartu-cerita/SKILL.md): lagu ditafsirkan jadi cerita lewat kartu, simbol berulang, dan satu kalimat penutup. |
| 🔤 **Gaya baru: Kata Jadi Wajah** | [`gaya/kata-jadi-wajah.md`](gaya/kata-jadi-wajah.md): ribuan kalimat menyusun potret, kamera zoom memperlihatkan kalimatnya, panel kode mengetik di bawahnya. |
| 💬 **Caption green-screen** | Skill [`captions`](skills/captions/SKILL.md): caption terpisah (layar hijau / ProRes alfa) untuk diedit di After Effects. |
| 🗣️ **Suara tokoh** | `scripts/suara-tokoh.py`: suara tiap tokoh lewat ElevenLabs (kunci di `.env`). Paket gratis = non-komersial + wajib kredit. |
| 🔍 **Bedah video referensi** | Opsional, pakai alat luar [rea-video](https://github.com/JuneYaooo/rea-video) (offline, gratis). Minta agen: *"Install rea-video lalu bedah video ini: <file>"*. Hasilnya: tiap shot dibuat dengan apa, ketukan musik, dan cara membuat ulang di Remotion. |
| ⚙️ **Render 3D lebih stabil** | `remotion.config.ts` & `npm run render` memakai GPU (`angle`), concurrency 2, timeout 120 dtk. |
| 📁 **Contoh proyek ikut di repo** | Naskah, gaya, rencana adegan, dan kode video Tegar kini ikut diunggah sebagai contoh. Yang tidak ikut: video jadi, semua audio (lagu, VO), lirik lagu, foto orang lain, dan cuplikan milik pihak lain. |

</details>

---

# Panduan lengkap

1. [Tutorial dari nol (tanpa terminal)](#tutorial-dari-nol-tanpa-terminal)
2. [Memilih gaya video](#memilih-gaya-video)
3. [Alur 7 langkah](#alur-7-langkah)
4. [Motion agar video lebih hidup](#motion-agar-video-lebih-hidup)
5. [Render sendiri](#render-sendiri)
6. [Masalah umum](#masalah-umum)
7. [Istilah singkat](#istilah-singkat)
8. [Lisensi](#lisensi)

## Tutorial dari nol (tanpa terminal)

Anda **tidak perlu mengetik perintah terminal**. Semua disiapkan oleh agen AI yang sudah Anda pasang
(Claude Code, Antigravity, Codex, dll). Anda cukup membuka proyek ini dan memberi perintah dengan kata-kata biasa.

### Langkah 1. Unduh proyek (pilih salah satu cara termudah)

- **Cara A: Download ZIP (paling mudah).**
  Buka https://github.com/tegarokta10/GenerateVideoAgent, klik tombol hijau **Code**, lalu **Download ZIP**.
  Ekstrak ZIP-nya ke folder yang mudah dicari, misalnya Documents.
- **Cara B: Clone lewat agen.**
  Buat folder kosong, buka di agen AI Anda, lalu ketik:
  > Clone repo https://github.com/tegarokta10/GenerateVideoAgent.git ke folder ini, lalu buka foldernya.
- **Cara C: Clone lewat editor.**
  Di VS Code atau Antigravity pilih **Clone Git Repository**, tempel alamat
  `https://github.com/tegarokta10/GenerateVideoAgent.git`, lalu pilih tempat menyimpan.

### Langkah 2. Buka folder proyek di agen AI

Di agen AI Anda, pilih **Open Folder** (Buka Folder), lalu pilih folder `GenerateVideoAgent` hasil unduhan tadi.
Agen otomatis membaca aturan di `AGENTS.md` (Claude Code lewat `CLAUDE.md`, Antigravity lewat `GEMINI.md`).

### Langkah 3. Suruh agen setup semua alat

Ketik ke agen:

> Lakukan setup semua tools dan skill sesuai readme.
> Kemudian beri tahu saya kapan saya bisa berikan naskah versi saya dan siap untuk di proses

Contoh tampilannya di Antigravity:

![Contoh setup awal di Antigravity](docs/contoh-setup-antigravity.png)

Agen akan memeriksa Node.js, Git, Python, FFmpeg, memasang faster-whisper dan Remotion, lalu menyinkronkan dan memeriksa skill.
Kalau ada alat yang belum terpasang, agen akan memandu Anda. Kalau agen meminta izin menjalankan perintah, setujui.

Setelah selesai, agen akan memberi tahu bahwa Anda sudah bisa memberikan naskah.

### Langkah 4. Berikan naskah dan gaya pribadi Anda

Ada dua cara:

- **Punya naskah sendiri:** tempel naskahnya ke agen, lalu ketik
  > Ini naskah saya, tolong simpan dan proses untuk video baru.
- **Belum punya naskah:** ketik
  > Mulai video baru tentang <topik Anda>

Lalu isi **gaya unik pribadi** Anda (warna, font, tokoh, gerak). Boleh mulai dari salah satu [gaya siap pakai](#memilih-gaya-video),
misalnya: `Saya pilih gaya marker-paper, ganti warna utamanya jadi hijau`.
Simpan file gaya Anda (`karakteristik.md`) agar bisa dipakai lagi di video berikutnya.

### Langkah 5. Ikuti 7 langkah bersama agen

Agen berhenti di tiap tahap dan menunggu persetujuan Anda (lihat [Alur 7 langkah](#alur-7-langkah)).
Pada tahap suara, rekam voice over Anda lalu simpan sebagai `proyek/<kategori>/<nama>/vo.mp3`.

### Langkah 6. Render video (pilih salah satu)

| Pilihan | Cara | Catatan |
|---------|------|---------|
| **A. Render sendiri (disarankan)** | Minta agen: *"Tuliskan perintah render dan jelaskan cara menjalankannya"* | **Hemat token.** Hasil bisa langsung dicek. |
| **B. Render lewat agen** | Ketik: *"Saya izinkan kamu render videonya"* | ⚠️ **Boros token**: prosesnya lama, keluaran panjang, dan revisi berarti render ulang. |

Agen akan mengingatkan soal token sebelum merender, dan hanya merender kalau Anda jawab "ya".
Hasil: `proyek/<kategori>/<nama>/out/<nama>.mp4`.

> **Bagian terminal di bawah ini hanya untuk Anda yang ingin melakukannya sendiri.**
> Pemula boleh melewatinya.

<details>
<summary>Pasang alat manual (opsional, lewat terminal)</summary>

Windows (PowerShell):

```
winget install OpenJS.NodeJS.LTS Git.Git Python.Python.3.12 Gyan.FFmpeg
pip install faster-whisper
cd remotion
npm install
```

Mac (Terminal): `brew install node git python ffmpeg`, lalu `pip3 install faster-whisper` dan `cd remotion && npm install`.

Cek: `node -v`, `git --version`, `python --version`, `ffmpeg -version`.
Setelah memasang, tutup lalu buka lagi terminalnya.

</details>

### Musik dan efek suara gratis (opsional)

Agen bisa mencarikan musik latar atau efek suara bebas lisensi dari [Openverse](https://openverse.org). Tanpa akun, tanpa pasang apa pun.
Cukup minta di langkah produksi, misalnya: *"Carikan musik latar tenang, maksimal 2 menit"*.
Agen menampilkan pilihan, Anda memilih, lalu file masuk ke `proyek/<kategori>/<nama>/audio/`.

> **Penting:** kebanyakan audio berlisensi CC BY, artinya **wajib mencantumkan kredit**.
> Agen mencatatnya di `proyek/<kategori>/<nama>/kredit-audio.md`. Tempel isinya ke deskripsi video Anda.

## Memilih gaya video

Folder [gaya/](gaya/) berisi 6 gaya siap pakai. Pilih satu pada langkah 2, lalu ubah warna, font, dan tokohnya jadi milik Anda.

| Gaya | Suasana | Cocok untuk |
|------|---------|-------------|
| [blueprint](gaya/blueprint.md) | Gambar teknik putih di kertas biru | Cara kerja, mesin, proses |
| [dark-keynote](gaya/dark-keynote.md) | Panggung gelap, satu warna aksen | Software, aplikasi, peluncuran |
| [marker-paper](gaya/marker-paper.md) | Spidol tebal di kertas putih | Penjelasan langkah demi langkah |
| [chalkboard](gaya/chalkboard.md) | Kapur di papan tulis hijau | Edukasi, tips singkat |
| [neon-tubes](gaya/neon-tubes.md) | Papan neon di malam hari | Hiburan, kuliner, promosi |
| [kata-jadi-wajah](gaya/kata-jadi-wajah.md) ✨ baru | Ribuan kalimat menyusun potret + panel kode | Video musik, ucapan maaf / terima kasih |

Cukup bilang ke agen, misalnya: `Saya pilih gaya marker-paper`.

### Gaya lain lewat skill

| Gaya | Cara memulai | Contoh di repo |
|------|--------------|----------------|
| **Cerita suka-suka 3D** (chibi di dunia 3D, logat lokal, kocak) | *"Buat video 3D kartun tentang <cerita>"* | `proyek/cerita-suka-suka/rapat-gta-7/`, `TegarVideo/cerita-suka-suka/karakteristik.md` |
| **Lirik kartu cerita** (lagu jadi cerita, tanpa VO) | *"Buat video lirik bercerita untuk lagu ini"* | `proyek/musik-lirik/doom-end-of-the-world/`, `proyek/musik-lirik/lyric-world-in-the-end/` |
| **Pixel RPG** (HUD game, kotak dialog) | *"Pakai gaya pixel RPG seperti bullet-pooling"* | `proyek/naratif-edukatif/bullet-pooling/` |

Gaya siap pakai juga bisa diubah jadi milik Anda. Contoh: `proyek/naratif-edukatif/gamedev-coyote-time/` (marker-paper dengan ungu Tegar + maskot doodle)
dan `proyek/naratif-edukatif/gamedev-delta-time/` (blueprint dengan maskot sketsa).

## Alur 7 langkah

| # | Langkah | Yang dikerjakan agen | Yang dikerjakan Anda |
|---|---------|----------------------|----------------------|
| 1 | Naskah | Menulis naskah dari topik | Memberi topik, menyetujui |
| 2 | Gaya saya | Menyiapkan `karakteristik.md` | Mengisi warna, font, tokoh, dan gerak sendiri |
| 3 | Review naskah | Memeriksa panjang & klaim | Menyetujui perbaikan |
| 4 | Suara | Transkripsi Whisper | Merekam voice over, mengoreksi nama yang salah dengar |
| 5 | Produksi | Rencana adegan, motion, dan kode Remotion | Menyetujui rencana |
| 6 | Review & render | Memperbaiki sesuai catatan | **Melihat di Studio & render** (sendiri, atau izinkan agen dengan peringatan token) |
| 7 | Penutup | Ucapan selamat | Menyimpan `karakteristik.md` |

Pada langkah 4, simpan rekaman Anda sebagai `proyek/<kategori>/<nama>/vo.mp3`.
File kerja tiap video ada di `proyek/<kategori>/<nama>/`. Folder `contoh/` hanya contoh, jangan diubah.

## Motion agar video lebih hidup

Skill pendukung [motion-graphics](skills/motion-graphics/SKILL.md) membantu agen membuat gerak yang menjelaskan isi narasi,
bukan sekadar teks yang muncul dan hilang. Agen memakainya otomatis di langkah 5 (Produksi), jadi **tidak ada yang perlu Anda pasang**.

| Kemampuan | Contoh permintaan |
|-----------|-------------------|
| Kamera yang bergerak di satu dunia yang menyambung | *"Buat adegan 2 memakai kamera yang mengikuti prosesnya"* |
| Gerak yang cocok dengan cerita (proses, perbandingan, satu aksi hasil besar) | *"Tunjukkan beda cara lama dan cara baru"* |
| Adegan terminal yang diketik huruf demi huruf | *"Tampilkan perintahnya di terminal"* |
| Sorotan stabilo pada artikel atau dokumen | *"Sorot kalimat penting di artikel ini"* |

Video yang sudah jadi juga bisa diperbaiki, misalnya: *"Detik 8 sampai 14 terasa kaku, perbaiki pakai skill motion-graphics"*.
Warna, font, tokoh, serta tempo geraknya mengikuti `karakteristik.md` Anda. File dari video lama tetap bisa dipakai.

## Render sendiri

Secara default render dilakukan **Anda** (hemat token). Agen hanya merender kalau Anda mengizinkan, dan akan memberi peringatan boros token dulu.
Kalau mau menjalankannya sendiri, dari folder `remotion/`:

```
npm run siapkan -- <nama>    # salin suara, aset, dan audio ke Studio
npm run studio               # lihat & cek di browser
npm run render -- <nama>     # hasil: proyek/<kategori>/<nama>/out/<nama>.mp4
```

`<nama>` adalah nama video (huruf kecil, pakai tanda hubung), misalnya `hemat-listrik`.
Render bisa makan beberapa menit; tunggu sampai terminal kembali menampilkan baris perintah.

## Masalah umum

1. **`node`/`ffmpeg`/`git` tidak dikenali** — minta agen: "Periksa dan pasang alat yang kurang". Kalau manual, pasang ulang lalu tutup dan buka lagi terminalnya.
2. **`pip` tidak dikenali** — pakai `python -m pip install faster-whisper` (Mac: `python3 -m pip ...`).
3. **`npm install` gagal** — pastikan Node.js 20 ke atas (`node -v`), pastikan sedang di folder `remotion`, lalu coba lagi.
4. **Whisper salah dengar nama** — normal. Koreksi kata di `proyek/<kategori>/<nama>/vo-transkrip.json` (jangan ubah angka waktu).
5. **Warna video pucat/aneh (yuvj420p)** — skrip render sudah memaksa `yuv420p`. Untuk file lama: `ffmpeg -i in.mp4 -pix_fmt yuv420p -c:v libx264 -c:a copy out.mp4`.
6. **Suara pecah / terlalu keras** — turunkan `volume` pada `<Audio>`, mis. `volume={0.8}`.
7. **Caption terpotong** — cek batas Y di `karakteristik.md` (default 1500) dan maksimal 2 baris.
8. **Gerak terasa kaku atau membosankan** — sebutkan detiknya ke agen dan minta perbaikan dengan skill `motion-graphics`.
9. **Studio tidak terbuka** — buka sendiri alamat yang tertulis di terminal, biasanya http://localhost:3000.

## Istilah singkat

- **Clone:** mengunduh salinan repo dari GitHub ke komputer Anda.
- **Repo:** folder proyek yang disimpan di GitHub.
- **Terminal:** jendela untuk mengetik perintah.
- **Remotion:** alat pembuat video dari kode.
- **Render:** proses mengubah kode menjadi file `.mp4`.
- **VO (voice over):** rekaman suara narasi Anda.
- **Motion:** gerak gambar, teks, dan kamera di dalam video.
- **Skill:** panduan tertulis yang diikuti agen di tiap langkah.

## Lisensi

Kode repo ini: MIT. **Remotion** gratis untuk perorangan dan tim kecil; perusahaan besar perlu lisensi Remotion,
lihat https://www.remotion.dev/license.

Lima gaya di folder `gaya/` diadaptasi dari [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) oleh Lemomo (LemoLab),
lisensi CC BY-NC 4.0 (non-komersial). Perubahan: diringkas dan diterjemahkan. `gaya/kata-jadi-wajah.md` orisinal (MIT). Detail di `gaya/README.md`.

Skill `skills/cartoon-3d-short/` berasal dari karya Mr omi, lisensi MIT (lihat `LICENSE` di folder itu); aturan Indonesia-nya ditambahkan di `AGENTS.md`.

Alat [rea-video](https://github.com/JuneYaooo/rea-video) (Apache-2.0) tidak disertakan; agen memasangnya terpisah bila diminta.

Skill `skills/motion-graphics/` diadaptasi dari [remotion-motion-graphics-skill](https://github.com/Liamrjohnston/remotion-motion-graphics-skill)
oleh Promptible (Liam Johnston), lisensi MIT. Perubahan: diringkas, diterjemahkan, dan disesuaikan dengan aturan repo ini;
logo dan video contohnya tidak disertakan.

## Ikut mengembangkan

Punya ide, menemukan masalah, atau membuat gaya baru? Buka [Issue](https://github.com/tegarokta10/GenerateVideoAgent/issues) atau kirim Pull Request. Sudah membuat video dengan repo ini? Tandai [@tegar.ov](https://www.instagram.com/tegar.ov), saya ingin lihat hasilnya.

<p align="center">
  Dibuat oleh <a href="https://github.com/tegarokta10">Tegar</a> di Indonesia 🇮🇩<br>
  <b>Kalau repo ini membantu, beri ⭐ ya. Terima kasih!</b>
</p>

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
5. Folder `contoh/` hanya contoh. Jangan diubah. Kerja pengguna ada di `proyek/<kategori>/<nama-video>/`.
6. **Privasi & hak pakai.** Buramkan nama/foto akun orang lain dan potong email/akun/API key di tangkapan layar.
   Footage, musik, atau gambar pihak ketiga hanya dengan lisensi jelas; CC BY wajib dikreditkan di layar dan di deskripsi.
   Jangan membuat tangkapan layar palsu.
7. **Rekaman suara yang menang.** Kalau VO berbeda dari naskah, perbarui naskah dan visual mengikuti rekaman (lihat `04-suara` bagian D).

## ALUR 7 LANGKAH

Skill ada di folder `skills/` (salinan untuk Claude Code ada di `.claude/skills/`).
Jalankan berurutan. Kalau pengguna berkata "Mulai video baru tentang <topik>", mulai dari langkah 1.

| # | Skill | Hasil | Berhenti untuk |
|---|-------|-------|----------------|
| 1 | `01-naskah` | `proyek/<kategori>/<nama>/naskah.md` | Persetujuan naskah |
| 2 | `02-gaya-saya` | `proyek/<kategori>/<nama>/karakteristik.md` | Pengguna mengisi gaya sendiri |
| 3 | `03-review-naskah` | Daftar perbaikan naskah | Persetujuan perbaikan |
| 4 | `04-suara` | `vo.mp3` + `vo-transkrip.json` | Pengguna membuat VO & mengoreksi transkrip |
| 5 | `05-produksi` | `rencana-adegan.md` + kode di `remotion/src/videos/<kategori>/<nama>/` | Persetujuan rencana adegan |
| 6 | `06-review-render` | `catatan-review.md` + perbaikan | **Pengguna render sendiri** (atau izinkan agen, dengan peringatan token) |
| 7 | `07-penutup` | Ucapan selamat & terima kasih | - |

**Skill pendukung:** `motion-graphics` (kamera, gerak, adegan terminal, sorotan artikel). Bukan langkah tersendiri; dipakai di langkah 5
dan saat memperbaiki gerak di langkah 6. Kalau bentrok, aturan di file ini dan `karakteristik.md` yang menang.

**Skill gaya lirik:** `lirik-kartu-cerita`. Pakai sejak langkah 1 kalau pengguna ingin video lirik/musik yang bercerita; lagunya menggantikan VO.

**Skill kartun 3D:** `cartoon-3d-short` (tokoh 2D chibi di dunia 3D, three.js + Remotion). Pakai sejak langkah 1 kalau pengguna
minta "video 3D kartun" / "cerita suka-suka". Skill ini berbahasa Inggris; **aturan di bawah ini menang** atas aturan skill.

### JALAN PINTAS: RECAP LARI

Kalau pengguna berkata "Buatkan recap lari saya", "Ambilkan data Strava saya", atau "Coba template recap-lari", **jangan** pakai alur 7 langkah.
Ikuti `docs/TUTORIAL-RECAP-LARI.md` bagian "Untuk agen": pasang alat yang kurang → `scripts/buat-recap.py` →
laporkan total km, jumlah lari, dan catatan skrip → **berhenti, tunggu pengguna mencocokkan** → Studio → render (Aturan 1 tetap berlaku).
- Jangan ubah `recap-run-2026` (video milik Tegar). ID template: `recap-lari`.
- Data lari berisi lokasi: jangan di-commit, jangan dikirim ke layanan lain, jangan tampilkan koordinatnya di chat.

### ATURAN VIDEO 3D KARTUN

1. **Bahasa Indonesia** santai di VO, caption, dan teks layar. Logat lokal boleh sesuai tempat cerita (mis. Suroboyoan: "Rek", "Cak", "ae").
2. **Durasi di bawah 60 detik** (target 45–55 dtk, ±2,3 kata/dtk, ±100–125 kata).
3. **Kocak dan padat:** hook ≤ 3 dtk; ada gag atau kejadian baru tiap 3–5 dtk; nada deadpan (yang lucu kejadiannya, bukan narasinya);
   ditutup punchline yang bisa *loop* ke awal. Ajakan komentar cukup teks di layar, tanpa VO.
4. **Cerita boleh absurd** (tidak masuk akal tapi menghibur). Aturan skill "lelucon harus fakta" tidak wajib,
   tapi **fakta yang diucapkan tetap harus benar** dan masuk tabel "Sumber fakta" di naskah.
5. **Tokoh selalu orisinal.** Tokoh game/film/brand pihak lain hanya disindir lewat ciri (mis. "si gepeng dari seri 1"), bukan ditiru.
   Nama game boleh diucapkan, tanpa logo. **Usaha nyata** (kafe, warkop, toko) diganti **nama plesetan** buatan sendiri.
6. **Gaya acuan:** video ref di `TegarVideo/cerita-suka-suka/` (dunia 3D cerah, tokoh chibi, pop "!?" di momen kaget).
   Tokoh "aku" = Tegar (chibi, kemeja putih, dasi navy).
7. **Format:** 1080×1920, 30 fps, caption di dalam video (sesuai KONVENSI). Ekspor 2K dan caption green-screen dari skill hanya kalau pengguna minta.
8. **Lingkungan terasa nyata sejak awal** (dari riset skill: `skills/cartoon-3d-short/bible/environment.md`,
   `references/reports/lighting.md`, `look_gap.md`). Daftar wajib di langkah 5:
   - **Tekstur di setiap permukaan besar** (tembok, lantai, kayu, semen, aspal, seng): tidak ada bidang polos. Contoh siap pakai: `remotion/src/videos/cerita-suka-suka/rapat-gta-7/tekstur.ts`.
   - **Tepi dibulatkan** (RoundedBoxGeometry) dan benda sedikit miring/tidak sempurna.
   - **Cahaya:** IBL (`RoomEnvironment`, tanpa unduhan) + matahari berbayangan + hemisfer dengan pantulan lantai hangat; bayangan berwarna hangat, bukan abu-abu.
   - **≥ 2 lampu hangat** di interior (lampu dinding/meja/bohlam) dan aksen kecil terang (lampu hias) untuk bloom.
   - **Tokoh menapak:** bayangan kontak lembut (blob) di bawah kaki; wajah tetap terang di bawah bayangan.
   - **Isi set padat:** interior ≥ 12 jenis benda, benda kecil di garis lantai-dinding (plint, kabel, sandal, pot).
   - **Atmosfer bergerak:** debu/uap/partikel di area bercahaya; kabut jarak = warna cakrawala; langit biru jenuh di atas.
   - **Post:** N8AO (gelap halus di sudut) → bloom → tone map NEUTRAL → sedikit saturasi & kontras → vignette.
     Studio pakai mutu ringan, render akhir mutu penuh (`getRemotionEnvironment().isRendering`).
   - **Render:** `remotion.config.ts` memakai `angle`, concurrency 2, timeout 120 dtk (tanpa ini render 3D gagal timeout).
9. **Alur tetap 7 langkah** dan **aturan render tetap berlaku** (agen tidak merender tanpa izin). Naskah 3D disimpan di
   `TegarVideo/cerita-suka-suka/Naskah<Judul>.md`; versi lama dipindah ke folder `arsip/` dengan akhiran `-vN-lama.md`, supaya hanya satu naskah final yang terlihat.

## STRUKTUR

- `skills/` — 7 skill langkah + skill pendukung (`motion-graphics`, `lirik-kartu-cerita`, `cartoon-3d-short`, `captions`) (SKILL.md per folder)
- `templates/` — template naskah, karakteristik, rencana adegan, catatan review
- `contoh/` — contoh gaya & naskah (jangan diubah)
- `gaya/` — 6 gaya siap pakai (blueprint, dark-keynote, marker-paper, chalkboard, neon-tubes, kata-jadi-wajah), titik awal `karakteristik.md`
- `proyek/<kategori>/<nama>/` — file kerja satu video (naskah, karakteristik, vo.mp3, transkrip, out/)
- **Kategori** (sama di `proyek/`, `remotion/src/videos/`, dan `TegarVideo/`):
  - `cerita-suka-suka` — cerita kartun 3D
  - `naratif-edukatif` — video penjelasan dengan VO (game dev, sejarah game)
  - `musik-lirik` — video lirik & video musik
  - `recap` — rangkuman/kilas balik
- `remotion/public/<nama>/` dan ID Composition tetap **tanpa** kategori. `npm run siapkan` / `render` cukup diberi `<nama>`.
- `remotion/` — proyek Remotion (1080x1920, 30 fps, H.264)
- `scripts/` — `transkripsi.py` (Whisper), `sinkron-skills.mjs` (salin skills ke `.claude/skills/`), `cari-audio.py` (cari & unduh musik/efek suara bebas lisensi dari Openverse)

## KONVENSI

- Nama video: huruf kecil, tanda hubung (`level-game`). Dipakai sebagai nama folder proyek (di dalam folder kategori), folder video Remotion, dan ID Composition.
- Caption: maksimal 2 baris, ±32 karakter per baris, tepi bawah tidak melewati Y yang ditulis di `karakteristik.md` (default 1500).
- Warna, font, dan gaya dibaca dari `karakteristik.md`, bukan ditulis mati di komponen.
- Setelah mengubah isi `skills/`, jalankan `node scripts/sinkron-skills.mjs`.

---
name: video-tegar
description: Pakai saat Tegar minta video pribadi atas namanya sendiri (jurnal belajar, portofolio, perkenalan diri) dengan karakter AI Tegar yang bicara. Bukan untuk video Asppendo/UMKM.
---

# video-tegar

Karakteristik video pribadi Tegar. Diambil dari episode 1 yang sudah dirender:
`Tegar porto/tegar-ep1` (komposisi `TegarEp1`), naskah `Tegar porto/naskah-01.md`.

**Pemisah dari Asppendo:** video Tegar memakai preset `brand` ungu miliknya sendiri, wordmark **TV.**, dan TIDAK memakai logo atau preset Asppendo. Aturan umum (ukuran, zona aman, caption, font) tetap ikut `Skill Pribadi/karakteristik.md`. Skill ini hanya menambah dan menimpa bagian pribadi.

## 1. Identitas

| Item | Isi |
|---|---|
| Tipe gaya | `TIPE_B_2D`, varian **gelap** |
| Seri | "Jurnal Belajar Video AI", dengan penomoran "hal. N" (judul seri masih sementara) |
| Narator | **AI Tegar**: versi digital Tegar, sudut pandang "aku", suara rekaman sendiri |
| Wordmark | **TV.** kecil di pojok kanan atas (Y 62–150, Poppins 800, sekitar 76 px) |
| Nama di kartu penutup | **Tegar Virdan** |
| Bahasa | Indonesia santai (aku/kamu), kalimat pendek, maks 12 kata |

## 2. Warna (`src/brand.ts`)

Diambil dari portofolio Tegar. Satu file, semua komponen mengimpor dari sini.

```ts
export const brand = {
  primary: "#5221E6",   // ungu utama (glow, pill nama)
  secondary: "#FF4F7B", // badge hook
  accent: "#FFC83D",    // kata kunci menyala + titik tanda tangan
  dark: "#181823",      // latar gelap
  dark2: "#241A4A",     // ujung gradasi latar
  light: "#FBE4FF",     // teks pendukung/ikon
  white: "#FFFFFF",
};
```

Latar: gradasi `dark` → `dark2` + bintang kecil berkedip pelan + dua cahaya lembut bergeser. Maks 3 warna utama per adegan.

## 3. Karakter AI Tegar

Aset di `Tegar porto/karakter/` (disalin ke `public/char/` di tiap project):
- `bicara.png` — mulut terbuka, tangan mempersilakan
- `mulut-tutup.png` — mulut tertutup, senyum
- Keduanya PNG transparan 2048×2048 (di project dipakai rasio 1495×1890), outline putih ala stiker, posisi kepala sejajar. Gambar asli: `Karakter yang tegar mau.jpg`.

Ciri: chibi, rambut cokelat tua belah tengah, kulit sawo matang, kemeja putih + dasi navy.

**Cara menggerakkan (wajib sama di tiap episode):**
1. Dua gambar ditumpuk di posisi yang sama. `bicara.png` selalu di bawah; `mulut-tutup.png` di atasnya, `opacity` 0 saat bicara dan 1 saat diam.
2. Mulut terbuka selama frame sebuah kata (`from`–`to` dari whisper `-ml 1 -sow`). Tutup 3 frame terakhir kata. Kata lebih dari 14 frame: ganti buka/tutup tiap ±11 frame (`t % 11 >= 8` → tutup).
3. Melayang `sin(frame / 20) × 8` px, miring `sin(frame / 30) × 1.5°`.
4. Masuk dari bawah pakai `spring()` `damping: 200` (offset 700 px → 0).
5. Loncat kecil 24 px (14 frame, gelombang sinus) tiap ganti adegan.
6. Glow ungu radial di belakang badan, opacity `0.3 + 0.12 × sin(frame / 15)`.
7. Tiga keadaan posisi, diinterpolasi `inOut(cubic)`: besar di tengah (tinggi 700), kecil di kiri saat ada foto/kartu (tinggi 600, `bodyX` 270), kecil di kartu penutup (tinggi 480). Adegan "pamer" memakai besar di tengah.
8. Pill nama di bawah karakter: "Tegar" → berganti "Tegar Virdan" di kartu penutup. Ungu `primary`, putih, Poppins 800, 46 px.

Catatan aset: bagian bawah badan terpotong melengkung (bekas bingkai). Tutup dengan pill nama atau tepi layar. Versi diam lebih lembut di tepi rambut; kalau ada waktu, buat ulang dari gambar asli.

## 4. Pola narasi (kerangka ±45 detik)

| Waktu | Babak |
|---|---|
| 0–4 dtk | **Hook** pertanyaan yang berlawanan dengan dugaan ("Game programmer kok belajar video AI?") + badge di atas |
| 4–22 dtk | **Siapa aku**: latar belakang, proyek, kegiatan nyata. Tiap klaim satu adegan + foto/tangkapan layar asli |
| 22–36 dtk | **Hal baru yang dipelajari** + sambungan ke identitas lama ("tetap game programmer"), momen "pamer" karakter di tengah |
| 36–41 dtk | **Pesan penutup** kalimat tunggal ("Belajar hal baru bukan berarti ninggalin yang lama.") + penutup seri ("halaman satu") |
| 41–44 dtk | **Kartu penutup 2,5 dtk**: kalimat inti 84 px + wordmark **TV.** + "Tegar Virdan"; karakter kecil di sisi |

Durasi video = durasi suara + ±0,4 dtk (ep1: 44,91 dtk → 1359 frame). Tempo ±2,2–2,5 kata/dtk. Narasi mengikuti rekaman Tegar apa adanya; caption mengikuti ucapan, bukan draf.

## 5. Elemen tanda tangan (ditambah DNA Gaya di karakteristik.md)

- **Kata kunci menyala:** caption putih, kata kunci `accent`, melompat kecil tepat saat diucapkan.
- **Badge hook** (Y 235–360, kiri 80 px): `secondary`, ikon `!` SVG yang bergoyang di awal, teks 50 px.
- **Label seri** kecil di bawah badge: "Jurnal Belajar Video AI · hal. N".
- **Chip** untuk kata kunci materi ("Unity", "Lagi dibangun", dst.), ungu/putih.
- **Kartu foto:** bingkai putih tipis, miring ±3°, masuk `spring()` `damping: 200`, bayangan lembut. **Tidak pernah di bawah Y = 1150.**
- **Tangkapan layar proyek** dalam jendela browser: isi membesar pelan, kursor klik tombol utama.
- **Percikan bintang** pada kata penegas ("tetap game programmer", "lama.").
- **Titik tanda tangan** `accent` berdenyut di sudut foto/objek.
- **Tiga kata melayang** untuk ritme ("salah → ulang → perbaiki").

## 6. Caption (tipe B)

- Satu kalimat/frasa per potongan, **maks 2 baris**, `bottom: 420` (tepi bawah Y = 1500), kiri/kanan 80 px.
- Putih, Poppins 800, **68 px**, tanpa outline, bayangan lembut `0 4px 12px rgba(0,0,0,0.5)`.
- Waktu kata dari whisper (`data.ts`: `words` dan `captions` dibuat dari rekaman), **ejaan dikoreksi manual** setelah transkripsi (model `base` sering salah).
- Setelah kartu penutup muncul, caption dimatikan.

## 7. Aset dan sumber fakta

- **Foto asli Tegar** dari portofolio (`Tegar porto/foto/`): bicara bermikrofon (jaket GT10), panggung, mengajar murid. Hanya foto yang pasti Tegar; foto grup tanpa kepastian tidak dipakai.
- **Tangkapan layar proyek** nyata: Meowtroblast, Cah Kalcer Run, AI Job Research.
- **Setiap klaim harus ada sumber:** portofolio atau pernyataan Tegar langsung. Tidak ada prestasi, angka, atau nama tempat yang tidak tertulis. Buat tabel "Sumber fakta" di naskah tiap episode.
- Cek isi foto sebelum dipakai: tulisan di spanduk, papan, atau logo pihak lain yang ikut terbaca.

## 8. Alur kerja episode baru

1. Baca `Skill Pribadi/karakteristik.md` (aturan global), lalu skill ini.
2. Tulis `naskah-NN.md`: teks rekam, tabel adegan, sumber fakta, daftar "perlu dicek".
3. Tegar merekam suara (WAV) → 16 kHz → whisper (`-ml 1 -sow`) → koreksi ejaan → `data.ts` + `timing.ts`.
4. Salin `tegar-ep1` sebagai kerangka (komponen `Character`, `Overlays`, `Parts`, `helpers`), ganti `data.ts`, `timing.ts`, adegan di `Video.tsx`.
5. Uji dengan `--frames=0-120`, jalankan `npm run lint`, lalu render:
   `npx remotion render TegarEpN out/TegarEpN.mp4 --codec=h264 --crf=18`

Aturan teknis Remotion: animasi hanya lewat `useCurrentFrame()` + `interpolate()`/`spring()`; tanpa CSS `transition`/`animation`; pakai `translate`/`scale`/`rotate` (bukan `transform`); tanpa `Math.random()` (pakai `rnd(n)` deterministik); aset lewat `staticFile()`; font Poppins dari `@remotion/google-fonts`; simbol (✓ ★) digambar sebagai SVG.

## 9. Larangan

- Jangan memakai logo, maskot, nama akun, atau judul milik pihak lain (termasuk dari gambar referensi gaya "jurnal").
- Jangan memakai logo/warna Asppendo di video ini.
- Jangan menulis peringkat, tempat mengajar, atau nama acara tanpa konfirmasi Tegar.
- Jangan menaruh teks di bawah Y = 1500, di atas Y = 220 (kecuali wordmark/badge), atau X > 920.
- Jangan memakai musik, foto, atau footage yang hak pakainya tidak jelas.

## 10. Checklist sebelum render

- [ ] 1080×1920, 30 fps; durasi = suara + ±0,4 dtk (diukur dengan `ffprobe`)
- [ ] Caption ≤ 2 baris, tepi bawah ≤ Y 1500; ejaan transkripsi sudah dikoreksi
- [ ] Warna dari `src/brand.ts` (ungu Tegar), bukan preset Asppendo
- [ ] Wordmark **TV.** di kanan atas; kartu penutup berisi kalimat inti + "Tegar Virdan"
- [ ] Hook badge, kata kunci menyala, titik tanda tangan, perubahan layar tiap ≤ 3 dtk
- [ ] Mulut karakter mengikuti waktu kata dari whisper, bukan ditebak
- [ ] Setiap klaim punya baris di tabel sumber fakta
- [ ] Foto: bukan foto orang lain, tidak ada tulisan/logo pihak lain yang terbaca, tidak di bawah Y 1150
- [ ] Hak pakai musik, foto, footage jelas
- [ ] `npm run lint` lolos; uji `--frames=0-120` sebelum render penuh
- [ ] Item "Perlu dicek" di naskah sudah dijawab Tegar

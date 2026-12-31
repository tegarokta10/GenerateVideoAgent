# Handoff Proyek Video: `bullet-pooling`

Dokumentasi ini dibuat agar agen AI lain (atau pengguna) bisa langsung melanjutkan pengerjaan video **Kenapa Game Bullet Heaven Tidak Ngelag? (Bullet Pooling)** tanpa kehilangan konteks.

---

## 1. Ringkasan Proyek & Status Terkini

- **Composition ID Remotion:** `bullet-pooling`
- **Resolusi & FPS:** `1080 × 1920`, `30 fps`, durasi `±85.5 detik` (VO `83.902 detik`)
- **Tahap Alur Kerja (`AGENTS.md`):**
  - Langkah 1 (`01-naskah`) — Selesai (`proyek/naratif-edukatif/bullet-pooling/naskah.md`)
  - Langkah 2 (`02-gaya-saya`) — Selesai (`proyek/naratif-edukatif/bullet-pooling/karakteristik.md`)
  - Langkah 3 (`03-review-naskah`) — Selesai
  - Langkah 4 (`04-suara`) — Selesai (`vo.mp3` + `vo-transkrip.json` 193 kata)
  - Langkah 5 (`05-produksi`) — Selesai (kode Remotion + 5 poin revisi sudah diterapkan)
  - **Langkah 6 (`06-review-render`) — Posisi Saat Ini:** Pengguna meninjau hasil di Remotion Studio, mengisi `catatan-review.md` jika masih ada perbaikan, lalu render sendiri.
  - Langkah 7 (`07-penutup`) — Menunggu Langkah 6 selesai.

---

## 2. Daftar 5 Revisi yang Sudah Diterapkan

1. **Hook awal 6 detik (2 game × 3 detik):**
   - `remotion/src/videos/naratif-edukatif/bullet-pooling/scenes/AdeganHook.tsx` diubah dari 4 klip menjadi 2 klip: `Vampire Survivors` (0–90 frame / 3 detik) dan `HoloCure` (90–180 frame / 3 detik).
2. **Karakter Tegar versi pixel (cropped):**
   - Menggunakan aset `proyek/naratif-edukatif/bullet-pooling/aset/karakter/Pixel Art Tegar-tight.png` (`584×352px`).
   - `remotion/src/videos/naratif-edukatif/bullet-pooling/components/KarakterTegar.tsx` diperbarui memakai `ASET.tegarPixelTight` dengan rasio `584/352` saat `modePixel` aktif.
   - `AdeganJudul.tsx` dan `AdeganPenutup.tsx` sudah memakai `modePixel` dan `tegarPixelTight`.
3. **Karakter utama & monster Meowtroblast single-frame & diperbesar:**
   - Menggunakan `KarakterUtama-single.png` (`844×1017px`) dan `MonsterMeow-single.png` (`574×722px`) agar tidak menampilkan sprite sheet penuh.
   - Diterapkan di `AdeganMasalah.tsx` dan `AdeganDiGame.tsx` dengan ukuran lebih besar.
4. **Detik 6–9,7 di Hook memakai gameplay Meowtroblast:**
   - Pada `AdeganHook.tsx` (frame 180–291), animasi peluru berputar diganti menjadi `OffthreadVideo` `ASET.vidMeow` (`Meowtroblast game saya.mp4`, muted) di dalam `PixelBox`.
5. **Teks penjelas dipindah ke luar & di bawah kotak `PixelBox`:**
   - Diterapkan pada `AdeganHook.tsx`, `AdeganMasalah.tsx`, `AdeganAnalogi.tsx` (fase boros & fase pooling), `AdeganDiGame.tsx`, dan `AdeganGameSaya.tsx` pada posisi `top: 1086–1122` (di bawah kotak `PixelBox`, tetap di atas batas caption `Y = 1500`).

---

## 3. Lokasi File Penting

### Folder Kerja (`proyek/naratif-edukatif/bullet-pooling/`)
- `naskah.md` — Naskah final
- `karakteristik.md` — Gaya visual (ungu `#5221E6`, Pixel RPG 16-bit, wordmark `TV.`, caption maks `Y = 1500`)
- `vo.mp3` & `vo-transkrip.json` — Voiceover dan transkrip per kata (193 kata, sudah dikoreksi)
- `rencana-adegan.md` — Pembagian 10 babak dan aset
- `catatan-review.md` — Diisi pengguna setelah meninjau preview di Remotion Studio
- `kredit-audio.md` — Kredit audio CC0 dari Openverse
- `audio/` — BGM (`Retro Game Beat`) + 4 SFX CC0
- `aset/karakter/` — `tegar-1-diam.png`, `tegar-2-bicara.png`, `Pixel Art Tegar.png`, `Pixel Art Tegar-tight.png`
- `aset/gambar/` — `KarakterUtama-single.png`, `MonsterMeow-single.png`, `BulletgameMeow.png`, `Logo meow.png`, dll.
- `aset/video/` — `Vampire sur real.mp4`, `Holocure.mp4`, `Brotato.mp4`, `Meowtroblast game saya.mp4`

### Kode Remotion (`remotion/src/videos/naratif-edukatif/bullet-pooling/`)
- `gaya.ts` — Konstanta warna, `BABAK`, `ASET`, `KATA_KUNCI`, helper `f()` dan `rnd()`
- `BulletPooling.tsx` — Komposisi utama (VO, BGM, SFX, Sequence babak, Caption)
- `components/LatarRetro.tsx` — Latar gelap retro + ProgressBar + wordmark `TV.`
- `components/PixelBox.tsx` — Kotak dialog RPG & `BarStatus`
- `components/KarakterTegar.tsx` — Karakter Tegar (biasa dengan lip-sync & `modePixel`)
- `scenes/AdeganHook.tsx` — Babak 1 (0–9,7 dtk)
- `scenes/AdeganJudul.tsx` — Babak 2 (9,7–14 dtk)
- `scenes/AdeganMasalah.tsx` — Babak 3–4 (14–33 dtk)
- `scenes/AdeganAnalogi.tsx` — Babak 5–6 (33–51,6 dtk)
- `scenes/AdeganDiGame.tsx` — Babak 7–8 (51,6–71,9 dtk)
- `scenes/AdeganGameSaya.tsx` — Babak 9 (71,9–76,4 dtk)
- `scenes/AdeganPenutup.tsx` — Babak 10 (76,4–85,5 dtk)

---

## 4. Perintah Penting untuk Melanjutkan

Jalankan dari folder `remotion/`:

1. **Salin aset proyek ke `remotion/public/bullet-pooling/`** (wajib tiap kali ada aset baru/diubah):
   ```powershell
   npm run siapkan -- bullet-pooling
   ```
2. **Cek tipe TypeScript:**
   ```powershell
   .\node_modules\.bin\tsc --noEmit
   ```
3. **Preview video di browser (Remotion Studio):**
   ```powershell
   npm run studio
   ```
   Lalu pilih komposisi **`bullet-pooling`** di sidebar kiri.
4. **Render video akhir (dilakukan oleh pengguna sendiri):**
   ```powershell
   npm run render -- bullet-pooling
   ```
   Hasil ekspor akan tersimpan di `proyek/naratif-edukatif/bullet-pooling/out/bullet-pooling.mp4` (atau sesuai skrip render repo).

---

## 5. Aturan Penting (`AGENTS.md`)

- **JANGAN** menjalankan `remotion render`, `npm run render`, atau ffmpeg ekspor akhir tanpa izin eksplisit pengguna (setelah peringatan boros token di Langkah 6).
- Folder `contoh/` tidak boleh diubah.
- Jika mengedit file di `skills/`, jalankan `node scripts/sinkron-skills.mjs`.
- Perintah yang butuh internet (`pip install`, `cari-audio.py`, download model Whisper) memerlukan akses jaringan luar sandbox.

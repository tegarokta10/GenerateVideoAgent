# Bikin video recap lari kamu sendiri

Hasilnya video vertikal (1080x1920, sekitar 18 detik): semua rute larimu setahun muncul satu per satu di sebuah bola dunia,
lengkap dengan total km, waktu, dan tanjakan. Kamu cukup menyiapkan data Strava. Sisanya dikerjakan agen AI.

## Cara paling singkat: satu pesan

Buka proyek ini di agen AI, lalu kirim:

```text
Baca docs/TUTORIAL-RECAP-LARI.md, lalu bantu saya dari mengambil
data Strava tahun ini sampai videonya jadi.
Tuntun saya satu langkah demi satu langkah.
```

Agen akan memandumu meminta arsip Strava, menanyakan akun dan label, mengolah data, lalu menampilkan videonya.
Yang tetap kamu lakukan sendiri: masuk ke Strava, mengunduh ZIP dari email, dan mencocokkan total km.

Mau tahu detail tiap langkahnya? **Pilih jalanmu:**

| Kamu punya | Ikuti |
|---|---|
| Laptop | [Cara A](#cara-a-pakai-laptop) |
| HP, dan laptop yang bisa ditinggal menyala | [Cara B](#cara-b-dari-hp-laptop-yang-bekerja) (paling enak kalau mau dari HP) |
| HP saja | [Cara C](#cara-c-hp-saja) (masih percobaan) |

## Siapkan dulu: data Strava

Gratis, tidak perlu langganan. Harus lewat browser (di HP juga bisa), bukan aplikasi Strava.

1. Buka **strava.com** lalu masuk.
2. Ganti bahasanya ke **English (US)** dulu, supaya semua angkamu terbaca lengkap.
3. Buka **Settings → My Account**, cari bagian mengunduh akun (**Download your account**), lalu tekan **Get Started**.
4. Tekan tombol minta unduhan (**Request download**).
   ⚠️ Baca tombolnya baik-baik. Kalau ada pilihan menghapus akun (*delete*), jangan ditekan.
5. Tunggu email dari Strava (bisa beberapa jam), lalu unduh file ZIP-nya. Tidak perlu diekstrak.

Nama tombolnya bisa sedikit berubah. Panduan resmi: [Strava Support](https://support.strava.com/en-us/articles/15401919-exporting-your-data-and-bulk-export).

Tidak pakai Strava? File `.gpx`, `.tcx`, atau `.fit` dari jam atau aplikasi lain juga bisa.

> Sambil menunggu email, kamu sudah bisa mencoba dengan data contoh. Lihat [Coba dulu](#coba-dulu-tanpa-data).

## Cara A: pakai laptop

1. Pasang agen AI, misalnya [Antigravity](https://antigravity.google), Claude Code, atau Codex.
2. Unduh proyek ini: buka [halaman GitHub-nya](https://github.com/tegarokta10/GenerateVideoAgent), tekan **Code → Download ZIP**, lalu ekstrak.
3. Buat folder `proyek/recap/recap-lari/data-saya/`. Taruh ZIP Strava di situ. Foto profil boleh ikut (`.jpg` atau `.png`).
4. Buka folder proyek di agen, lalu kirim pesan ini (ganti bagian dalam kurung siku):

   ```text
   Buatkan recap lari saya memakai template recap-lari.
   Data ada di proyek/recap/recap-lari/data-saya/.
   Akun: [@namakamu]
   Label: [Pelari Pemula]
   Sorotan: [terjauh / nanjak]
   Ikuti docs/TUTORIAL-RECAP-LARI.md. Pasang alat yang kurang,
   sebutkan total km dan jumlah lari supaya saya cek, lalu buka Studio.
   ```

5. Cocokkan totalnya dengan Strava, lalu lihat videonya di Studio (pilih **recap-lari**).
6. Sudah cocok? Jalankan render dari folder `remotion`:

   ```text
   npm run render -- recap-lari
   ```

   Atau suruh agen: *"Saya izinkan kamu render videonya."* Ini memakai lebih banyak token.
7. Videonya ada di `proyek/recap/recap-lari/out/recap-lari.mp4`.

## Cara B: dari HP, laptop yang bekerja

Kamu mengetik di aplikasi Antigravity di HP, laptop yang mengerjakan.

1. Kerjakan langkah 1 sampai 3 di [Cara A](#cara-a-pakai-laptop) memakai **Antigravity**.
2. Pasang aplikasi Antigravity di HP. Perlu Android 14 atau iOS 26 ke atas, usia 18+, dan akun Google pribadi.
3. Di laptop, buka **Settings → Environments**, nyalakan **Remote Control**, lalu pindai kode QR-nya dari HP. Akun Google-nya harus sama.
4. Biarkan laptop menyala dan tidak tidur.
5. Kirim pesan dari Cara A langkah 4 lewat HP. Setelah totalnya cocok, izinkan agen merender.
6. Pindahkan file `.mp4` ke HP, misalnya lewat Google Drive.

Panduan resmi: [Remote Control](https://antigravity.google/docs/remote-control).

## Cara C: HP saja

> **Masih percobaan.** Saya belum mencobanya dari awal sampai akhir. Render di cloud bisa lambat atau gagal,
> dan cara mengunduh hasilnya ke HP belum dijelaskan di panduan resmi. Kalau mentok, pakai Cara A atau B.

1. Buat akun GitHub, buka [proyek ini](https://github.com/tegarokta10/GenerateVideoAgent), lalu tekan **Fork** untuk membuat salinan milikmu.
2. Di aplikasi Antigravity, buat **Remote Agent**, sambungkan GitHub, lalu pilih hasil fork tadi.
3. Siapkan rutenya. Aplikasi HP **tidak menerima ZIP**, hanya maksimal 10 file sekali kirim (8 MB per file).
   Ekstrak ZIP Strava di HP, lalu lampirkan `activities.csv` beserta file `.gpx` dari folder `activities`.
   File yang berakhiran `.gz` mungkin ditolak. Lari tanpa file rute tetap dihitung, hanya garisnya tidak tampil.
4. Kirim pesan ini bersama lampirannya:

   ```text
   Buatkan recap lari saya memakai template recap-lari dari file yang saya lampirkan.
   Akun: [@namakamu]
   Label: [Pelari Pemula]
   Sorotan: [terjauh / nanjak]
   Ikuti docs/TUTORIAL-RECAP-LARI.md bagian "Untuk agen".
   Jangan commit atau push data saya ke GitHub.
   Sebutkan total km dan jumlah lari, tunggu saya cek.
   Setelah saya setuju, saya izinkan render dengan --gl=swangle.
   ```

Panduan resmi: [Remote Agents](https://antigravity.google/docs/remote-agents) dan [aplikasi HP](https://antigravity.google/docs/mobile/overview/).

## Coba dulu tanpa data

Kirim ke agen:

```text
Coba template recap-lari dengan data contoh, lalu buka Studio.
```

Angkanya karangan, jadi jangan diunggah seolah-olah hasil larimu.

## Yang bisa diganti

Bilang saja ke agen, misalnya *"ganti warnanya jadi merah"*.

| Bagian | Batas |
|---|---|
| Akun atau nama | 20 huruf |
| Label kanan atas | 18 huruf |
| Kalimat penutup | 36 huruf |
| Lari yang disorot | terjauh, atau paling nanjak |
| Warna rute sorotan | bebas |
| Foto profil | opsional; tanpa foto muncul huruf awal namamu |
| Tahun dan zona waktu | bawaan 2026 dan WIB |

Videonya tanpa suara. Paling gampang, tambahkan musik langsung di Instagram saat mengunggah.

## Jaga privasi

- Data mentah Strava berisi lokasi, termasuk sekitar rumahmu. **Jangan unggah ke GitHub.** Hasil fork dari repo publik ini juga publik.
- Di video, sekitar 300 meter awal dan akhir tiap rute dipotong. Yang tersisa hanya bentuknya, tanpa peta dan nama tempat.
  Bentuk rute yang khas tetap mungkin dikenali orang yang hafal daerahmu.
- Agen AI yang kamu pakai bisa membaca file yang kamu berikan. Kalau keberatan, jalankan sendiri perintah di bawah.
- Mau membuatkan untuk teman? Minta izinnya dulu, dan minta ia sendiri yang mengunduh datanya.

## Kalau ada masalah

| Masalah | Solusi |
|---|---|
| Total km beda dengan Strava | Baca catatan yang muncul. Biasanya ada lari yang terekam dua alat. Mau dihitung semua? Bilang *"pakai --semua"*. |
| "activities.csv tidak berbahasa Inggris" | Ganti bahasa Strava ke English, lalu minta arsip lagi. |
| "Tidak ada lari di tahun 2026" | Sebutkan tahunnya, misalnya *"pakai tahun 2025"*. |
| Layar video bertuliskan data belum ada | Data belum diolah. Minta agen menjalankan `scripts/buat-recap.py`. |
| Render gagal karena WebGL atau kartu grafis | `npm run render -- recap-lari --gl=swangle` (lebih lambat). |

## Untuk agen (dan yang suka terminal)

Urutan kalau pengguna minta dibantu "dari ambil data sampai video jadi". Satu langkah per pesan, tunggu jawabannya:

1. Cek `proyek/recap/recap-lari/data-saya/`. Ada data? Lanjut ke langkah 3.
2. Belum ada: buat foldernya, lalu tuntun pengguna lewat bagian "Siapkan dulu: data Strava". Pengguna yang masuk ke Strava dan
   mengunduh ZIP; jangan minta kata sandinya. Sambil menunggu email, tawarkan `--contoh`.
3. Tanyakan sekaligus: akun, label, foto (opsional), dan sorotan (terjauh atau nanjak).
4. Pasang alat yang kurang, jalankan `buat-recap.py`, laporkan total dan catatannya. **Berhenti** sampai pengguna bilang cocok.
5. Buka Studio, minta pengguna melihat **recap-lari**, perbaiki kalau ada catatan.
6. Tawarkan render: sendiri (hemat token) atau lewat agen dengan izin. Beri tahu letak file `.mp4`.

### Perintahnya

Perlu Node.js 20+ dan Python 3.10+. Jalankan dari folder utama repo:

```text
cd remotion && npm install && cd ..
python scripts/buat-recap.py --contoh
python scripts/buat-recap.py --data "proyek/recap/recap-lari/data-saya" --akun "@namakamu" --label "Pelari Pemula" --foto "foto.jpg"
cd remotion && npm run studio
```

- `--data` menerima ZIP, folder, atau beberapa file. ZIP di dalam folder ikut terbaca.
- File `.fit` perlu `python -m pip install fitdecode`. Ekspor Strava dari jam biasanya berisi `.fit.gz`, jadi pasang saja.
- Pilihan lain: `--sorotan nanjak`, `--warna "#E63946"`, `--ajakan "..."`, `--tahun 2025`, `--zona 8`, `--semua`.
- Laporkan total dan semua catatan dari skrip apa adanya. Jangan mengubah angka.
- Jangan render tanpa izin. Jangan commit data, foto, atau hasil video.

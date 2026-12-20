---
name: motion-graphics
description: Panduan gerak (motion) agar video Remotion lebih hidup dan sinematik, meliputi kamera menyambung, alur sebab-akibat, adegan terminal, dan sorotan artikel. Pakai di langkah 05-produksi saat menyusun rencana adegan dan menulis kode, atau saat pengguna minta motion/animasi/transisi/kamera diperbaiki.
---

# Motion Graphics (skill pendukung)

Skill ini **bukan langkah ke-8**. Ia dipakai di dalam `05-produksi` dan saat memperbaiki gerak di `06-review-render`.

## Kalau aturan bentrok
Urutan yang menang: `AGENTS.md` → `karakteristik.md` milik pengguna → skill ini.
- **Jangan merender** untuk memeriksa hasil, termasuk `remotion still`. Pengguna memeriksa di Studio.
- **Jangan pakai logo/brand pihak lain**; pakai bentuk orisinal.
- Format, warna, font, dan latar sudah ada di `karakteristik.md`; jangan ditanyakan lagi.

## Baca sesuai kebutuhan
| Kebutuhan | File |
|-----------|------|
| Adegan yang menyambung dengan kamera (paling sering) | `referensi/kamera.md` |
| Memilih ide gerak yang cocok dengan isi narasi | `referensi/mekanisme.md` |
| Adegan perintah/terminal/agen AI | `referensi/terminal.md` |
| Sorotan stabilo pada artikel/berita/dokumen | `referensi/artikel.md` |

## Prinsip
1. **Gerak menjelaskan, bukan menghias.** Setiap gerak menunjukkan sebab-akibat, skala, pergantian, perpindahan, atau perubahan keadaan. Kalau tidak bisa dijelaskan alasannya, hapus.
2. **Satu dunia, bukan kumpulan kartu.** Utamakan elemen yang berubah bentuk atau dikunjungi kamera, bukan panel yang muncul-hilang sendiri-sendiri.
3. **Satu aksi utama per ketukan narasi**, dan penonton paham dalam < 2 detik.
4. **Diam → pindah → diam.** Aksi selesai saat kamera diam; kamera pindah di antara aksi.
5. **Jangan menulis ulang narasi di layar.** Caption sudah melakukannya. Teks layar hanya untuk angka, nama file, perintah, atau label pendek. Kalau adegan terasa kosong, perbaiki gambarnya, jangan tambah teks.
6. **Sedikit tapi besar.** Objek fokus besar dan di tengah area aman; judul ≥ 64 px, teks yang harus dibaca ≥ 44 px.
7. **Akhiri dengan diam** 20–30 frame sebagai penutup video yang bersih.

## Hindari
- Kartu di tengah layar yang barisnya muncul satu-satu sambil zoom pelan (tampilan templat).
- Semua elemen memakai fade/scale yang sama; partikel, kilau, dan denyut tanpa makna.
- Kaca buram, gradien cyan-ungu, dan bola cahaya khas "template AI".
  Cahaya neon hanya dipakai kalau `karakteristik.md` memang memintanya (mis. gaya `neon-tubes`).
- Dashboard, angka, harga, atau hasil tes karangan. Tiruan UI harus jelas berupa ilustrasi.

## Menyesuaikan dengan gaya pengguna
Baca bagian **Gerak** di `karakteristik.md` (kalau tidak ada: tempo sedang, kamera halus).

| Pilihan | Arti |
|---------|------|
| Tempo tenang / sedang / cepat | Perpindahan kamera ±24–36 / 18–24 / 12–16 frame |
| Kamera diam | Tanpa perpindahan kamera; gerak terjadi pada objeknya |
| Kamera halus | Pindah hanya saat bagian narasi berganti |
| Kamera aktif | Boleh pindah di tiap ketukan narasi, tetap diam saat aksi berlangsung |

Aturan khas gaya selalu dipatuhi, mis. `blueprint` potong keras tanpa dissolve, `marker-paper` ditulis bertahap tanpa fade.

## Cara pakai di langkah 05
**Saat rencana adegan:** untuk tiap ketukan narasi, pilih mekanisme dari `referensi/mekanisme.md`, lalu isi kolom **Kamera & gerak**:
apa yang bergerak, apa akibatnya, kapan kamera diam atau pindah. Ambil waktunya dari kata pemicu di `vo-transkrip.json`.

**Saat menulis kode:**
- Semua gerak dari `useCurrentFrame()` dengan `interpolate()` atau `spring()`; tanpa CSS `transition/animation` dan `Math.random()`.
- `interpolate()` selalu memakai `extrapolateLeft/Right: "clamp"`; daftar frame harus naik terus, tidak boleh ada yang sama.
- `spring()` untuk benda yang tiba/mendarat; `Easing.inOut(Easing.cubic)` untuk kamera.
- Jeda antar elemen 4–12 frame, jangan muncul serempak.
- Angka yang berjalan memakai `fontVariantNumeric: "tabular-nums"` agar tidak bergoyang.
- `<Caption>` dan `<ProgressBar>` ditaruh **di luar** pembungkus kamera.

## Daftar cek (agen, dari kode, tanpa render)
- [ ] Setiap gerak punya alasan dan terikat kata pemicu.
- [ ] Objek fokus berada dalam bingkai dan tidak tertutup caption pada tiap posisi diam (hitung dari titik fokus dan zoom).
- [ ] Tidak ada perjalanan kamera melewati ruang kosong yang lama.
- [ ] Warna dan font dari `karakteristik.md`; tidak ada logo atau data karangan.
- [ ] `npx tsc --noEmit` di folder `remotion/` lolos.

Setelah itu minta pengguna memeriksa di Studio, sebutkan detik-detik perpindahan kamera yang perlu dilihat.

## Sumber & lisensi
Diadaptasi dari [remotion-motion-graphics-skill](https://github.com/Liamrjohnston/remotion-motion-graphics-skill) oleh Promptible (Liam Johnston),
lisensi MIT (lihat `LICENSE` di folder ini), commit `b860c79`. Perubahan: empat skill asli (`motion-graphics`, `cinematic-camera`,
`terminal-inserts`, `article-highlights`) diringkas, diterjemahkan, dan disesuaikan dengan aturan repo ini.
Skrip gate, logo brand, dan video contohnya tidak disertakan. Contoh hasil visual bisa dilihat di repo asalnya.

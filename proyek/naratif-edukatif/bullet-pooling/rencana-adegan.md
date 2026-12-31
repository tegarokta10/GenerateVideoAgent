# Rencana Adegan — bullet-pooling

Sumber waktu: `vo-transkrip.json` (total durasi audio: **83.902 detik** → video **±84.5 detik**, 30 fps = **2.535 frame**).

| Detik | Kata pemicu | Animasi & Visual | Teks layar / HUD |
|---|---|---|---|
| `0.00` | `"Di game seperti..."` | **Hook 6 detik (4 gameplay):** Tampilan kolase/bergantian cepat 4 footage vertikal selama 0–6 dtk (`Vampire sur real.mp4`, `Holocure.mp4`, `Brotato.mp4`, `Meowtroblast game saya.mp4`), lalu transisi ke arena pixel dengan `BulletgameMeow.png` berputar di detik 6.0–9.3 | Badge hook: `!` + `"1.000+ PELURU?"` • Counter: `PELURU: 12 → 1.024` • Wordmark `TV.` |
| `10.06` | `"Rahasianya namanya..."` | **Judul:** Transisi mosaic; kartu judul retro pixel muncul dari tengah, AI Tegar (`Pixel Art Tegar.png` / `tegar-2-bicara.png`) masuk dengan spring dari bawah | `"BULLET POOLING"` • Label seri: `Jurnal Belajar Video AI` |
| `14.16` | `"Cara paling gampang..."` | **Masalah 1 (Create & Destroy):** `KarakterUtama.png` menembak `BulletgameMeow.png` ke `MonsterMeow.png`, peluru meledak lalu jatuh ke ikon tong sampah pixel di pojok | HUD atas: `MEMBUAT PELURU...` / `DIBUANG KE SAMPAH` • Counter `DIBUAT: 1, 2, 3...` |
| `22.06` | `"1-2 peluru tidak masalah..."` | **Masalah 2 (Lag):** Peluru dan sampah menumpuk memenuhi pojok; animasi **membeku sesaat (freeze 0.8 dtk)** lalu layar bergetar; bar HP game turun drastis | Bar `HP GAME` turun (merah) • Teks peringatan besar: `"LAG!"` |
| `33.26` | `"Bayangkan warung makan..."` | **Analogi Masalah:** Latar kota/warung pixel; piring baru muncul untuk pembeli lalu langsung dilempar ke tumpukan tempat sampah | Bar `UANG WARUNG` turun • Label: `PIRING BARU → BUANG` |
| `41.28` | `"Warung pintar..."` | **Analogi Solusi:** Muncul **Rak Piring**; siklus animasi berputar mulus: `Rak → Pembeli → Cuci → Kembali ke Rak` | Menu inventory: `RAK PIRING: 10/10` • Chip: `"PAKAI ULANG"` |
| `51.78` | `"Di game sama saja..."` | **Implementasi di Game:** Kembali ke arena Meowtroblast; panel `RAK PELURU` terbuka di sisi layar; `BulletgameMeow.png` keluar dari rak → kena `MonsterMeow.png` → kembali masuk rak (disembunyikan) | Inventory: `RAK PELURU: 500 → 499 → 500` |
| `63.22` | `"Tapi ada pertanyaan..."` | **Edge Case / Boss:** Layar *battle* retro `RAK KOSONG`; stok menyentuh `0`; muncul 2 kotak pilihan strategi dengan kursor tangan berkedip | `BOSS: RAK KOSONG (0)` • Pilihan: `1. Tambah isi rak` / `2. Pakai ulang paling lama` |
| `72.20` | `"Di game saya, Meowtroblast..."` | **Bukti Game Asli:** Bingkai `SAVE FILE` retro menampilkan video asli `Meowtroblast game saya.mp4` + `Logo meow.png` di atas + titik aksen berdenyut | Badge `SAVE FILE: MEOWTROBLAST` • Indikator `60 FPS STABIL` |
| `76.54` | `"Jadi, game yang mulus..."` | **Ajakan & Kartu Penutup:** Karakter AI Tegar (`tegar-1-diam.png` / `tegar-2-bicara.png`) tampil di posisi penutup; kotak dialog retro muncul lalu ditutup kartu penutup `TV. · Tegar Virdan` | Kotak dialog: `"PAKAI ULANG > BUAT BARU ▼"` • Kartu penutup: `"Tulis teknik berikutnya di komentar!"` |

## Audio & SFX (Openverse)
- Voice over utama: `vo.mp3` (volume `1.0`)
- Musik latar chiptune: dipilih dari hasil pencarian Openverse (`volume: 0.15`)
- Efek suara retro (*blip* / *item get* / *save*): opsional dari Openverse (`volume: 0.35`)

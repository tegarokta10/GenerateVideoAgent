# Naskah v2 — "Kenapa Game Bullet Heaven Tidak Ngelag?" (Bullet Pooling)

- Durasi: ±120 detik, tempo pelan. Ukuran: 1080×1920.
- **Narasi tidak diubah** dari v1. Yang dikembangkan: visual, UI game, dan suara.
- **Art style: 16-bit Pixel RPG** (`styles/pixel-rpg/STYLE.md` di lemo-opuscar) + **aset asli game Meow**: tokoh utama (cewek), musuh, peluru, dan logo.
- Audio: BGM & SFX dari **Openverse** (lisensi Creative Commons).

## Kenapa Pixel RPG

- Tokoh pixel 2D Anda langsung cocok. Gaya `hd-2d` justru menambah kedalaman dan cahaya yang tidak Anda butuhkan.
- Pixel RPG punya **menu, inventory, bar status, dan kotak dialog**, jadi konsep abstrak bisa digambar sebagai "sistem game":
  - **Pool = menu inventory "RAK PELURU"** dengan angka stok yang naik-turun
  - **Lag = HP game turun** dan layar bergetar
  - **Analogi warung = satu adegan "kota"** di dunia pixel yang sama, bukan kartu sketsa terpisah

## Penyesuaian dari STYLE.md (wajib dibaca agen)

| STYLE.md | Video ini |
|---|---|
| 320×180 mendatar | **180×320 tegak**, diperbesar ×6 → 1080×1920 |
| Kotak dialog di seperempat bawah | **Dinaikkan**, tepi bawah maks Y 1500 (aturan caption `karakteristik.md`) |
| Tokoh rig buatan agen | **Pakai sprite Meow** (tokoh cewek, musuh, peluru); agen cukup menganimasikan, jangan menggambar ulang |
| 24 fps | Ikuti STYLE.md (24 fps), sprite bergerak 8–12 fps |
| Musik & SFX chiptune dibuat agen | **Diganti audio dari Openverse** (lihat bagian Audio); volume musik turun ±7 dB saat narasi |

## Naskah

| Detik | Label | Narasi (tetap) | Visual (Pixel RPG) | Suara / UI |
|---|---|---|---|---|
| 0–8 | HOOK | "Di game seperti Vampire Survivors atau HoloCure, layar bisa penuh ribuan peluru. Tapi kenapa game-nya tidak ngelag?" | Arena top-down; **tokoh cewek Meow** di tengah, **peluru Meow** berputar makin rapat, **musuh Meow** mendekat dari tepi | Penghitung pojok kanan atas "PELURU: 12 → 1.024" |
| 8–14 | JUDUL | "Rahasianya namanya *bullet pooling*. Pelan-pelan saya jelaskan." | Transisi **mosaic**; **logo Meow** kecil di atas, judul pixel "BULLET POOLING" muncul pelan | Bunyi *item get* |
| 14–30 | MASALAH | "Cara paling gampang: setiap kali menembak, game **membuat** peluru baru. Begitu kena musuh atau keluar layar, peluru itu **dibuang**." | Tokoh Meow menembak 1 peluru Meow per ketukan (tempo lambat). Tiap peluru "lahir" dari kilatan, lalu jatuh ke tong sampah pixel di pojok | Pesan atas: "MEMBUAT PELURU…" / "MEMBUANG PELURU…" |
| 30–44 | MASALAH | "Satu-dua peluru tidak masalah. Tapi ribuan per menit? Komputer jadi sibuk membuat dan membersihkan sampah. Hasilnya: game tersendat sebentar. Itu yang disebut *lag*." | Tong sampah meluap; petugas kebersihan pixel datang dan **semua gerakan membeku 1 detik** | Bar "HP GAME" turun; layar bergetar 3-2-1 px; teks merah "LAG!" |
| 44–60 | ANALOGI | "Bayangkan warung makan. Kalau tiap pembeli dibelikan piring baru lalu piringnya dibuang, warung cepat bangkrut dan dapurnya penuh sampah." | Transisi **mosaic** ke peta kota; tokoh masuk warung pixel. Tiap pembeli menerima piring baru → piring dilempar ke tumpukan | Bar "UANG WARUNG" turun |
| 60–74 | SOLUSI | "Warung pintar menyiapkan setumpuk piring di awal. Selesai dipakai, piring dicuci lalu ditaruh lagi di rak. Itulah *pooling*: **pakai ulang, bukan buat baru**." | Rak piring muncul; piring berputar: rak → pembeli → cuci → rak | Menu inventory "RAK PIRING: 10" yang tidak pernah habis; fanfare kecil |
| 74–90 | DI GAME | "Di game sama saja. Sejak awal disiapkan, misalnya, 500 peluru yang disembunyikan. Saat menembak, ambil satu dari 'rak'. Saat kena musuh, peluru tidak dibuang, cukup disembunyikan dan dikembalikan." | Kembali ke arena (mosaic). Menu **RAK PELURU** terbuka di sepertiga layar, peluru keluar-masuk menu | Angka stok 500 → 499 → 500; bunyi *blip* tiap peluru kembali |
| 90–100 | BOSS | "Tapi ada pertanyaan: bagaimana kalau raknya habis? Pilihannya: tambah isi rak, atau pakai ulang peluru yang paling lama. Ini yang diatur programmer." | Layar **battle**: boss "RAK KOSONG" (stok 0). Menu 2 pilihan, kursor tangan diam sejenak (ragu) | Musik boss; kursor *blip* |
| 100–112 | GAME SAYA | "Di game saya, Meow, teknik ini yang membuat [jumlah] peluru tetap lancar." | **Rekaman asli Meow** dalam bingkai "SAVE FILE" + logo Meow | Penghitung FPS stabil di pojok |
| 112–120 | AJAKAN | "Jadi, game yang mulus bukan karena komputernya kuat, tapi karena tidak membuang-buang. Next: teknik apa lagi? Tulis di komentar." | Tokoh cewek Meow di titik simpan (save point), menoleh, melambai; logo Meow di bawah | Kotak dialog: "PAKAI ULANG > BUAT BARU ▼"; bunyi *save* |

## Audio (Openverse)

Cari lewat situs openverse.org (filter **Audio**) atau API `api.openverse.org/v1/audio/`.
**Filter wajib:** `license_type=commercial,modification`, artinya boleh dipakai di video yang dimonetisasi dan boleh dipotong/di-loop. Hindari lisensi NC (non-komersial) dan ND (tidak boleh diubah).

| Detik | Kebutuhan | Kata kunci pencarian | Kategori |
|---|---|---|---|
| 0–120 | BGM utama, loop pelan | `chiptune loop`, `8-bit calm`, `retro game background` | music |
| 30–44 | BGM berhenti mendadak saat lag | (potong BGM, sisakan hening 1 dtk) | — |
| 44–74 | BGM santai warung | `8-bit town`, `chiptune cozy` | music |
| 90–100 | BGM boss | `chiptune boss`, `8-bit battle` | music |
| 0–14 | Tembakan | `laser 8bit`, `retro shot` | sound_effect |
| 8–14 | Judul / item didapat | `power up 8bit`, `item pickup` | sound_effect |
| 14–30 | Peluru dibuang | `trash`, `pop 8bit` | sound_effect |
| 30–44 | Lag / layar bergetar | `glitch`, `error buzz`, `hit 8bit` | sound_effect |
| 44–74 | Piring | `dish clatter`, `plate`, `dish washing` | sound_effect |
| 74–90 | Peluru kembali ke rak | `blip`, `menu select 8bit` | sound_effect |
| 112–120 | Save / penutup | `save game`, `coin 8bit` | sound_effect |

**Aturan audio untuk agen:**
- Simpan file di `assets/audio/` dan catat di `assets/audio/KREDIT.md`: judul, pembuat, lisensi, link (ambil dari kolom `attribution` di hasil Openverse).
- Kredit wajib ditempel di deskripsi YouTube/IG untuk lisensi CC BY / BY-SA.
- Narasi selalu paling jelas: musik turun ±7 dB saat ada suara, SFX tidak menutupi kata penting.
- Dengarkan dulu sebelum dipakai; lisensi di Openverse berasal dari situs sumber dan bisa saja keliru.

## Yang perlu Anda siapkan untuk agen

1. **Aset Meow** di `assets/meow/`: `tokoh-cewek.png`, `enemy.png`, `bullet.png`, `logo.png` (sprite sheet: tulis ukuran per frame & jumlah frame)
2. **Rekaman Meow** 10–15 detik + angka asli (jumlah peluru di pool, FPS)
3. **Audio** dari Openverse + `KREDIT.md`
4. Perintah ke agen: *"Baca styles/pixel-rpg/STYLE.md, lalu NaskahBulletPooling.md. Ikuti tabel 'Penyesuaian'. Jangan render."*
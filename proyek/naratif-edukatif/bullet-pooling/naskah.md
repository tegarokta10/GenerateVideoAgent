# Naskah — "Kenapa Game Bullet Heaven Tidak Ngelag?" (Bullet Pooling)

- Topik: Bullet pooling dijelaskan untuk orang awam
- Tujuan: Penonton paham kenapa ribuan peluru tidak membuat game patah-patah
- Penonton: Non-programmer, pemain game kasual
- Durasi aktual VO: ±84 detik (`vo.mp3`)
- Ukuran: 1080×1920, caption tepi bawah maks Y 1500

## Art Style & Aset

- **Gaya:** Pixel RPG 16-bit + Karakter AI Tegar (`Pixel Art Tegar.png` / `tegar-1-diam.png` & `tegar-2-bicara.png`)
- **Aset Game Asli (Meowtroblast):**
  - `aset/gambar/KarakterUtama.png` (karakter kucing)
  - `aset/gambar/BulletgameMeow.png` (peluru)
  - `aset/gambar/MonsterMeow.png` (musuh)
  - `aset/gambar/Logo meow.png` & `aset/gambar/meowtroblast-gameplay.png`
  - `aset/video/Meowtroblast game saya.mp4`
- **Aset Referensi yang Disediakan Pengguna:**
  - `aset/video/Vampire sur real.mp4`, `aset/video/Holocure.mp4`, `aset/video/Brotato.mp4`
- **Visual Konsep & Analogi (dibuat komponen Remotion):**
  - Tong sampah memori & efek "LAG!" + bar HP GAME
  - Adegan kota/warung makan, piring kotor dibuang vs rak piring dicuci
  - Menu inventory `RAK PELURU`, boss `RAK KOSONG`, kotak dialog retro

## Tabel Naskah

| Detik (Target) | Label | Narasi (Sesuai Naskah v2) | Visual (Pixel RPG + Aset) | Suara / UI |
|---|---|---|---|---|
| 0–8 | HOOK | "Di game seperti Vampire Survivors atau HoloCure, layar bisa penuh ribuan peluru. Tapi kenapa game-nya tidak ngelag?" | Arena top-down; peluru (`BulletgameMeow.png`) & karakter (`KarakterUtama.png`) atau cuplikan gameplay bullet heaven | Penghitung pojok kanan atas "PELURU: 12 → 1.024" |
| 8–14 | JUDUL | "Rahasianya namanya *bullet pooling*. Pelan-pelan saya jelaskan." | Transisi mosaic; judul pixel "BULLET POOLING" muncul; karakter Tegar tampil | Bunyi *item get* |
| 14–30 | MASALAH | "Cara paling gampang: setiap kali menembak, game **membuat** peluru baru. Begitu kena musuh atau keluar layar, peluru itu **dibuang**." | Karakter menembak peluru (`BulletgameMeow.png`) kena `MonsterMeow.png`, lalu jatuh ke tong sampah pixel di pojok | Pesan atas: "MEMBUAT PELURU…" / "MEMBUANG PELURU…" |
| 30–44 | MASALAH | "Satu-dua peluru tidak masalah. Tapi ribuan per menit? Komputer jadi sibuk membuat dan membersihkan sampah. Hasilnya: game tersendat sebentar. Itu yang disebut *lag*." | Tong sampah meluap; semua gerakan membeku sesaat | Bar "HP GAME" turun; layar bergetar; teks merah "LAG!" |
| 44–60 | ANALOGI | "Bayangkan warung makan. Kalau tiap pembeli dibelikan piring baru lalu piringnya dibuang, warung cepat bangkrut dan dapurnya penuh sampah." | Adegan warung pixel; piring baru dipakai → dilempar ke tumpukan sampah | Bar "UANG WARUNG" turun |
| 60–74 | SOLUSI | "Warung pintar menyiapkan setumpuk piring di awal. Selesai dipakai, piring dicuci lalu ditaruh lagi di rak. Itulah *pooling*: **pakai ulang, bukan buat baru**." | Rak piring muncul; piring berputar: rak → pembeli → cuci → rak | Menu inventory "RAK PIRING: 10"; fanfare kecil |
| 74–90 | DI GAME | "Di game sama saja. Sejak awal disiapkan, misalnya, 500 peluru yang disembunyikan. Saat menembak, ambil satu dari 'rak'. Saat kena musuh, peluru tidak dibuang, cukup disembunyikan dan dikembalikan." | Kembali ke arena; menu **RAK PELURU** terbuka, peluru keluar-masuk menu | Angka stok 500 → 499 → 500; bunyi *blip* tiap peluru kembali |
| 90–100 | BOSS | "Tapi ada pertanyaan: bagaimana kalau raknya habis? Pilihannya: tambah isi rak, atau pakai ulang peluru yang paling lama. Ini yang diatur programmer." | Layar battle: boss "RAK KOSONG" (stok 0). Menu 2 pilihan dengan kursor | Musik boss; kursor *blip* |
| 100–112 | GAME SAYA | "Di game saya, Meowtroblast, teknik ini yang membuat banyak peluru tetap lancar." *(mengikuti rekaman VO)* | Rekaman asli `Meowtroblast game saya.mp4` + `Logo meow.png` dalam bingkai "SAVE FILE" | Penghitung FPS stabil di pojok |
| 112–120 | AJAKAN | "Jadi, game yang mulus bukan karena komputernya kuat, tapi karena tidak membuang-buang. Next: teknik apa lagi? Tulis di komentar." | Tokoh Tegar melambai | Kotak dialog: "PAKAI ULANG > BUAT BARU ▼"; bunyi *save* |

## Catatan Review

- **Suara VO:** Sudah tersedia di `proyek/naratif-edukatif/bullet-pooling/vo.mp3` (hasil konversi dari `VoiceVideoPooling.wav`, durasi 83,88 detik).
- **Kepatuhan Aset Pihak Lain:** `AGENTS.md` menyarankan tidak memakai logo/tokoh/cuplikan game milik pihak lain. Mohon konfirmasi apakah `Vampire sur real.mp4`, `Holocure.mp4`, dan `Brotato.mp4` tetap ingin ditampilkan di hook (dengan catatan risiko klaim hak cipta di platform) atau diganti animasi arena pixel orisinal memakai aset Meowtroblast.

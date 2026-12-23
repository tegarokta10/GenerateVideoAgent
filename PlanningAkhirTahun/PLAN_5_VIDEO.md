# PLAN 5 VIDEO AKHIR TAHUN

Plan ini menggantikan "3 prototipe + 10 episode" di `PLAN_VIDEO.md` Tahap 1–2, sesuai permintaan pengguna 23 Des 2026.
Setiap video tetap memakai **alur 7 langkah** (`AGENTS.md`). Ini baru **plan narasi**; naskah lengkap dibuat di langkah 1 per video.

| # | Folder (`proyek/…`) | Jenis | Gaya | Durasi | Skill utama |
|---|---|---|---|---|---|
| 1 | `cerita-tahun-baru-ngelag` | Cerita suka-suka 3D | Seri Ceritasukasuka | 45–55 dtk | `cartoon-3d-short` |
| 2 | `cerita-npc-minta-cuti` | Cerita suka-suka 3D | Seri Ceritasukasuka | 45–55 dtk | `cartoon-3d-short` |
| 3 | `gamedev-coyote-time` | Pembahasan game dev | **Marker-paper** (baru) | 35–45 dtk | `01-naskah` → `05-produksi` |
| 4 | `gamedev-delta-time` | Pembahasan game dev | **Blueprint** (baru) | 35–45 dtk | `01-naskah` → `05-produksi` |
| 5 | `musik-tren-akhir-tahun` | Video lirik bercerita | Seperti doom (kartu cerita) | ±60–70 dtk | `lirik-kartu-cerita` |

Maskot di semua video: **Tegar** (kemeja putih, dasi navy, rambut cokelat belah tengah). Gambarnya mengikuti gaya tiap video.

---

## 1. Cerita suka-suka: "Hitung Mundur Ngelag"
**Logline:** Malam tahun baru di kampung Surabaya. Pas hitung mundur, langitnya *ngelag* dan "Tahun 2027" macet mengunduh di 99%.
**Tokoh:** aku (Tegar), Cak Warkop (dari `rapat-gta-7`), tetangga-tetangga. Logat Suroboyoan.
**Set:** pakai ulang teras rumah + Warkop STK dari `rapat-gta-7` (hemat waktu produksi).

| Detik | Kejadian (gag tiap 3–5 dtk) |
|---|---|
| 0–3 | **Hook:** "Sepuluh… sembilan…" lalu kembang api **membeku di udara**, lingkaran *loading* muncul di langit. Pop "!?" |
| 3–8 | Cak Warkop: "Rek, langite ngelag!" Kembang api mengambang, ada yang ditusuk sate oleh tetangga. |
| 8–15 | Bar raksasa di langit: "Mengunduh 2027… 99%". Aku mencoba mencabut colokan TV, lalu mengetuk langit pakai sapu. |
| 15–22 | Tetangga: "Matikan-hidupkan ae." Seluruh kampung padam lalu menyala. Masih 99%. |
| 22–32 | Pop-up: "Penyimpanan penuh. Hapus kenangan 2026?" Cak Warkop menekan "Hapus utang" → "Utang tidak dapat dihapus." |
| 32–42 | Aku menghapus "jadwal begadang". Bar langsung 100%. |
| 42–48 | Kembang api meledak, "Selamat Tahun Baru 2027". Catatan patch: "Perbaikan: hari Senin tetap ada." |
| 48–52 | **Punchline loop:** "Ayo ngitung maneh." "Sepuluh…" Langit *loading* lagi → kembali ke detik 0. |

Teks layar akhir (tanpa VO): "Kamu mau hapus apa dari 2026?"
Fakta yang diucapkan: hampir tidak ada. Kalau nanti ditambah, wajib masuk tabel "Sumber fakta".

## 2. Cerita suka-suka: "NPC Minta Cuti"
**Logline:** Monster dari game buatanku sendiri (Meowtroblast) keluar dari laptop dan menuntut cuti akhir tahun.
**Tokoh:** aku, Monster Meow, karakter utama Meowtroblast, para peluru. Semua tokoh milik Tegar sendiri, jadi aman dipakai.

| Detik | Kejadian |
|---|---|
| 0–3 | **Hook:** aku membuka laptop mau tes game. Layarnya kosong, ada stiker "LAGI CUTI". !? |
| 3–10 | Monster Meow keluar dari laptop membawa koper dan memakai sandal jepit: "Cak, kami minta cuti." |
| 10–18 | Peluru-peluru antre absen: "Kami ditembakkan, disimpan, ditembakkan lagi. Gak tau pulang." (Sindiran ke video *bullet pooling*.) |
| 18–28 | Negosiasi: aku menawarkan "XP dobel", ditolak. "Skin baru", ditolak. "Bonus akhir tahun?" Semua diam, lalu menunjuk dompetku. |
| 28–38 | Aku mencoba jadi monster sendiri pakai kardus. Jalannya kaku dan aku kena tembak peluru sendiri. |
| 38–46 | Para NPC "mudik" naik bus pixel, tapi macet di kabel charger. |
| 46–52 | **Punchline loop:** notifikasi "NPC kembali tahun depan". Aku: "Lha aku cutine kapan?" Laptop menutup sendiri → kembali ke awal. |

Teks layar akhir: "Kalau kamu NPC, minta cuti berapa hari?"
Fakta: "object pooling memakai ulang objek" (benar, sudah dibahas di `bullet-pooling`).

## 3. Game dev: "Coyote Time" (gaya marker-paper)
**Pertanyaan hook:** "Kenapa kamu masih bisa lompat padahal sudah jatuh dari tepi?"
**Isi:** game diam-diam memberi waktu sesaat setelah kaki lepas dari pinggiran, agar lompatan terasa adil. Bonus singkat: *input buffer*.
**Gaya baru:** spidol tebal di kertas putih dengan tipografi besar. Tegar digambar seperti doodle spidol dan ikut terjatuh di gambar.
**Kaitan pribadi:** contoh di game saya atau prototipe kecil.
**Cek fakta di langkah 1:** lama coyote time yang umum (biasanya sepersekian detik, berbeda tiap game). Sebut sebagai "kira-kira", jangan angka pasti tanpa sumber.

## 4. Game dev: "Delta Time" (gaya blueprint)
**Pertanyaan hook:** "Kenapa karaktermu tidak lari 2x lebih cepat di PC yang 2x lebih kencang?"
**Isi:** gerakan dikalikan waktu antar-frame (delta time). Tanpa itu, game di FPS tinggi jadi lebih cepat.
**Gaya baru:** gambar teknik putih di kertas biru. Tegar tampil sebagai sketsa blueprint dengan anotasi ukuran.
**Cek fakta di langkah 1:** contoh game nyata yang fisikanya terikat FPS. Hanya dipakai kalau ada sumber jelas, tanpa logo.

**Topik cadangan** kalau salah satu kurang menarik: *hitstop* ("kenapa pukulan terasa berat"), *pseudo-random* ("kenapa drop item terasa curang"), cara kerja *save file*.

## 5. Video musik tren (gaya doom)
Format sama seperti `doom-end-of-the-world`: lagu ditafsirkan jadi cerita lewat kartu, simbol berulang, ditutup satu kalimat yang menusuk.

**Kandidat lagu** (ramai di TikTok, Desember 2026; pengguna memilih 1):
| Lagu | Kenapa cocok |
|---|---|
| "Teh Hijau" — Tulus | Reflektif, pas untuk momen pergantian tahun; lagu Indonesia |
| "Kok Masih Rindu?" — Mingse & Akbar Chalay | Melankolis, gampang dijadikan cerita kehilangan |
| "SENAYAN" — Warren Hue & NIKI | Sedang naik paling cepat; latar kota Jakarta yang mudah divisualkan |

Cerita baru ditentukan **setelah lagu dipilih dan liriknya ditranskripsi** (agar simbol jatuh tepat di lirik).

⚠️ **Hak lagu:** `AGENTS.md` aturan 6 meminta lisensi jelas. Lagu tren adalah milik label. Risiko: video bisa dibisukan atau diklaim. Video doom sebelumnya juga memakai lagu berhak cipta, jadi ini keputusan pengguna.

---

## Urutan kerja yang disarankan (2 hari)
1. **Naskah dulu, semua 5 video** (langkah 1–3). Ini pekerjaan ringan untuk pengguna dan berat untuk Claude.
2. Rekam VO: 2 game dev (sendiri) dan 2 cerita (narasi + suara tokoh). Video musik tidak perlu VO.
3. Produksi diurutkan dari yang paling cepat: game dev ×2 → musik → cerita ×2 (3D paling berat; `rapat-gta-7` butuh 4 putaran revisi).
4. Kalau waktu mepet, video cerita ke-2 lanjut setelah 25 Des (2x pemakaian berlaku sampai 4 Jan).

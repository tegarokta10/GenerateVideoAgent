# Rencana Adegan — cerita-npc-minta-cuti ("NPC Minta Cuti")

Sumber waktu: `vo-transkrip.json` + `vo-susunan.json` (total **54,14 dtk = 1624 frame** @30 fps, tanpa ekor: frame terakhir (laptop tertutup) menyambung ke frame 0 (laptop dibuka)).
Naskah: `TegarVideo/cerita-suka-suka/NaskahNPCMintaCuti.md` (v2). Gaya: `proyek/cerita-suka-suka/cerita-npc-minta-cuti/karakteristik.md` (seri Cerita Suka-Suka · ep. 3).
Skill: `cartoon-3d-short` + `motion-graphics`. Nama gerak kamera/akting = preset skill.

## A. Rencana teknis

| Hal | Rencana |
|---|---|
| Mesin 3D | three.js di Remotion, gaya court/PBR seperti ep. 1–2. Pakai ulang `toon.ts`, `tokoh.ts`, `tekstur.ts`, `CaptionKartun.tsx` dari `cerita-tahun-baru-ngelag` |
| Set 1: Kamar malam | Meja kerja kayu menempel dinding di depan jendela (bulan biru di luar). Di meja: **laptop polos tanpa logo** (layar bisa membuka/menutup), lampu meja kuning, gelas kopi + uap, kabel charger melingkar ke stopkontak, tumpukan kertas, pot kaktus, toples. Sekitar: rak buku, jam dinding, poster tanpa merek, lampu hias tumbler di rak, kardus bekas di lantai, sandal, plint. ≥ 12 jenis benda |
| Set 2: Dunia game piksel | Di dalam layar laptop (babak 4): lantai tosca gelap `#22393D` berpetak, kristal/batu kotak bertepi bulat, partikel bintang kecil, bar HP merah di atas kepalaku. Kamera "masuk" lewat layar |
| Cahaya | Lampu meja hangat (utama) + cahaya layar laptop biru-ungu (berubah sesuai isi layar) + cahaya bulan biru lembut berbayangan dari jendela + lampu hias tumbler (bloom). IBL `RoomEnvironment` redup, bayangan kontak di bawah semua tokoh, debu halus di sorot lampu meja |
| Post | N8AO → bloom → tone map NEUTRAL → saturasi/kontras sedikit → vignette (Studio ringan, render penuh) |
| Tokoh | **Aku** (kartu chibi Tegar, kemeja putih + dasi navy; kostum kardus kepala kucing di babak 4). **Monster Meow** (kartu baru digambar kode dari bentuk asli Meowtroblast: kucing hitam pekat, 2 mata putih bulat beda ukuran, kaki melengkung) + kacamata hitam, sandal jepit, plester di kepala, koper merah-oranye 3D. **Peluru bintang** (kartu baru: bintang oranye `#F5A54A` bertepi `#8E4A3A`, mata kecil, tangan garis), 6 ekor; satu memakai **helm kerja kuning "LEMBUR"** + termos |
| Ukuran | Meja = "panggung". Monster Meow ±25 cm, peluru ±8 cm (kecil di meja, kamera makro). Aku duduk di kursi di depan meja (badan atas terlihat) |
| Benda gag | Stiker "LAGI CUTI 🏖️" di layar, papan kecil "Tutup s/d tahun depan", surat "PERMOHONAN CUTI", kotak "POOL" bergaya kolam renang (air biru, tangga kecil), kartu "XP ×2" (retak), gantungan baju + skin peluru berkilau, dompet + ngengat, bus piksel 3D (kotak-kotak, jendela, roda), notifikasi besar di layar |
| Lapisan 2D | Caption, pop **"!?"**, "-1 HP", wordmark **TV.** + label **`Cerita Suka-Suka · ep. 3`**, ajakan komentar di akhir. Teks di dalam game memakai font piksel **Press Start 2P** |
| Caption | Dari transkrip, 2–4 kata, Y ≤ 1500. **Kata kuning:** cuti, kutembak, pooling, XP, dobel, dompete, lembur, tugas, charger, surungen, NPC, cutine |
| Loop | Frame terakhir: laptop tertutup, kamar remang. Frame 0: laptop yang sama mulai dibuka → potongan tidak terasa |
| File kode | `remotion/src/videos/cerita-suka-suka/cerita-npc-minta-cuti/` (`NpcMintaCuti.tsx`, `gaya.ts`, `dunia.ts` (kamar + dunia game), `meow.ts` (kartu Monster Meow & peluru), `layar.ts` (isi layar laptop), `adegan.ts`, `tokoh.ts`, `toon.ts`, `tekstur.ts`, `CaptionKartun.tsx`, `daftar.tsx`) |
| Render | **Tidak** oleh agen. Pengguna melihat di Remotion Studio (langkah 6) |

## B. Tabel adegan

Caption selalu tampil dan tidak ditulis ulang di kolom teks layar. Detik = detik di `vo.mp3`.

| Detik | Kata pemicu | Animasi | Kamera & gerak | Teks layar |
|---|---|---|---|---|
| 0,0–1,8 | "Aku buka game buatanku." | Kamar malam. Aku duduk, **membuka layar laptop** (engsel berputar, cahaya biru menyala di wajahku) | `cold_open_strike`: dari belakang bahuku ke layar | TV. + label seri (sepanjang video) |
| 1,8–4,3 | "Isinya cuma: **lagi cuti**." | Layar bukan gameplay: latar tosca kosong + **stiker "LAGI CUTI 🏖️"** menempel miring, papan "Tutup s/d tahun depan". Aku `startle_hop` di "cuti" (3,3) | dorong pelan ke layar | pop **"!?"** di atas kepalaku (3,3) |
| 4,5–6,4 | "Cak, kami minta cuti akhir taun." (Monster Meow) | Monster Meow **memanjat keluar** dari layar (squash & stretch), mendarat di meja, menyeret koper; kacamata hitam & sandal jepit | mundur jadi sedang, setinggi meja | — |
| 6,6–10,2 | "Itu monster dari gameku. Musuh yang tiap hari **kutembak**." | Label kecil "Monster Meow · Meowtroblast" muncul di sampingnya; ia menaruh surat **"PERMOHONAN CUTI"** di keyboard. Di "kutembak" (9,5) terlihat **plester** di kepalanya, ia menunjuknya | sorong ke Monster Meow, tahan | label nama |
| 10,5–15,4 | "Awak dhewe ditembakno, disimpen, ditembakno maneh!" (peluru) | 6 peluru bintang **keluar berbaris** dari layar, antre absen di samping laptop. Di "ditembakno" pertama (11,6) satu peluru melesat ke depan, di "disimpen" (12,7) tersedot balik ke kotak, di "ditembakno" kedua (13,6) melesat lagi | `group_tableau` makro di permukaan meja | — |
| 15,6–19,0 | "Namanya **object pooling**. Pelurunya dipakai ulang." | **Kotak "POOL"** seperti kolam renang (air biru, tangga) muncul; peluru melompat masuk-keluar kolam bergantian | turun ke kolam, sedikit dari atas | tulisan "POOL" di kotak |
| 19,3–21,3 | "Gak tau mulih, Cak!" (peluru) | Satu peluru mengelap keringat pakai **handuk kecil**, bahunya turun | dekat ke peluru itu | — |
| 21,7–23,3 | "Aku tawarkan **XP dobel**." | Aku mengangkat kartu **"XP ×2"** → Monster Meow menggeleng → kartu **retak** di "dobel" | dua tokoh (aku & Monster Meow) | kartu XP ×2 |
| 23,6–24,4 | "Skin baru." | Aku menyodorkan **gantungan baju** berisi skin peluru berkilau → semua peluru melipat tangan | tahan | — |
| 24,8–26,8 | "Bonus akhir tahun?" | Semua **mendadak diam** (napas & kedip tetap), suara jangkrik, lampu hias berkedip pelan | tahan diam ±1 dtk (waktu tertawa) | — |
| 26,8–30,0 | "Iku lho, Cak. **Dompete**." (Monster Meow) | Semua menunjuk dompetku → aku membuka dompet di "Dompete" (28,4) → **seekor ngengat terbang keluar** melingkar ke lampu meja | sorong ke dompet, lalu ikuti ngengat | — |
| 30,0–32,5 | "Ya wis. Aku jadi monsternya sendiri." | Aku memakai **kardus kepala kucing** (mata spidol) dengan pasrah | dekat ke wajahku → kardus turun menutupinya | — |
| 32,5–34,0 | "**Jalanku** kaku." | Kamera **masuk ke layar laptop** → dunia game piksel; aku (berkardus) berjalan kaku seperti robot, kardus bergoyang | `whip pan` masuk layar, lalu `jump_follow` samping | bar HP di atas kepalaku |
| 34,1–36,3 | "Terus ada satu peluru **lembur**." | Satu peluru muncul dari balik batu memakai **helm "LEMBUR"** + termos kopi, menyeruput | sorong ke peluru lembur | tulisan "LEMBUR" di helm |
| 36,5–38,5 | "Sepurane, Cak. **Tugas**." (peluru lembur) | Peluru itu menaruh termos, **menembakku** di "Tugas" (37,8) → **"-1 HP"** pop, kardus penyok, aku terjengkang | hentak + guncang kecil | pop **"-1 HP"** |
| 39,0–41,9 | "Ayo rek, bis mudike wis teko!" (Monster Meow) | Kembali ke kamar: **bus piksel** kecil datang melaju di atas meja, klakson; Monster Meow & para peluru naik membawa koper (peluru lembur ikut, helm masih dipakai) | keluar dari layar → lebar meja | — |
| 42,2–44,8 | "Busnya macet. Nyangkut **kabel charger**." | Roda bus berputar di tempat, asap piksel, **tersangkut kabel charger** yang melingkar | dekat ke roda & kabel | — |
| 45,0–46,4 | "Cak, tulung **surungen**!" (peluru dari jendela bus) | Satu peluru menjulurkan kepala dari jendela; aku (kardus penyok) **mendorong bus dengan satu jari** di "surungen" (45,7) → bus lepas dan melaju keluar dari tepi meja | ikuti bus sebentar | — |
| 46,7–50,9 | "Lalu muncul notifikasi: **NPC** kembali tahun depan." | Layar laptop menyala: notifikasi besar **"NPC kembali tahun depan."** (font piksel); stiker "LAGI CUTI" masih menempel | dorong pelan ke layar | notifikasi |
| 51,4–53,2 | "Lha aku **cutine** kapan?" | Aku sendirian di depan laptop, kardus penyok masih di kepala, menatap kamera | dekat ke wajah, tahan | ajakan: **"Kalau kamu NPC, minta cuti berapa hari? 👇"** (atas, 49,5–53,6, pudar sebelum loop) |
| 53,2–54,14 | (tanpa suara) | Laptop **menutup sendiri** "klep" → kamar remang → potong ke frame 0 (laptop dibuka lagi = loop) | kembali ke posisi pembuka | — |

## C. Efek suara & musik (Openverse dulu, ElevenLabs kalau Openverse gagal/kosong)

Sudah ada (`audio/sfx/`, ElevenLabs ep. 1): pop, whoosh, piksel, ding, rimshot.
Masih perlu: laptop dibuka/ditutup, memanjat/plop keluar layar, koper beroda, tembakan piksel, "-1 HP"/kena, jangkrik (bisa pakai dari Hitung Mundur), ngengat terbang, kartu retak, klakson bus piksel + mesin, roda selip, ketukan kardus.
Musik latar: jenaka santai (cari di Openverse dulu), ducking saat ada suara, berhenti di "Bonus akhir tahun?" dan sebelum punchline.

## D. Revisi 27 Des (masukan pengguna)

- **Tata letak vertikal:** aku duduk di **belakang** meja menghadap kamera (wajah di atas bingkai), laptop di depan-kanan dengan layar menghadap penonton, tokoh kecil di depan meja. Versi lama (aku di samping meja) membuat wajahku & benda di tanganku keluar bingkai 9:16.
- Semua shot dicek dengan hitungan proyeksi kamera (tanpa render): wajahku, layar, kartu XP, gantungan, **amplop "BONUS?"** (baru), dompet, ngengat, bus, dan peluru lembur ada di dalam bingkai pada momennya.
- Layar laptop tidak lagi di-zoom terlalu dekat (layar utuh ±1,1 m). Shot dompet dari kanan atas supaya Monster Meow tidak menutupi. "Lha aku cutine kapan?" = wajahku di tengah.
- Benda di tangan diperbesar 1,8×. VO: narasi +12 % lebih cepat & lebih keras, dialog +6 %, jeda −20 % (54,6 → 49,1 dtk). "Dompeté" (é tertutup).
- Mix: efek suara ×0,6, musik 0,14 di jeda / 0,06 saat bicara.

## E. Catatan

- Durasi 54,14 dtk (< 60 dtk, sesuai aturan 3D).
- Tokoh Meowtroblast milik Tegar; karakter utama berambut merah **tidak** dipakai (belum dikonfirmasi).
- Peluru = bintang piksel lucu, "-1 HP" tanpa luka (sesuai larangan kekerasan di karakteristik).
- Laptop, poster, dan semua benda tanpa logo/merek.
- Agen tidak merender. Pemeriksaan tampilan dilakukan pengguna di Remotion Studio (langkah 6).

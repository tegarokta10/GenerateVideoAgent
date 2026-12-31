# Rencana Adegan — cerita-tahun-baru-ngelag ("Hitung Mundur Ngelag")

Sumber waktu: `vo-transkrip.json` + `vo-susunan.json` (total **52,83 dtk = 1585 frame** @30 fps, tanpa ekor: frame terakhir menyambung ke frame 0).
Naskah: `TegarVideo/cerita-suka-suka/NaskahHitungMundurNgelag.md` (v2). Gaya: `TegarVideo/cerita-suka-suka/karakteristik.md` (seri Cerita Suka-Suka).
Skill: `cartoon-3d-short` + `motion-graphics`. Nama gerak kamera/akting = preset skill (`presets/camera_recipes.json`, `presets/acting_presets.json`).

## A. Rencana teknis

| Hal | Rencana |
|---|---|
| Mesin 3D | three.js di Remotion (`@remotion/three`, sudah terpasang sejak `rapat-gta-7`). Gaya court/PBR: IBL + cahaya berbayangan, latar sedikit buram, tanpa garis tinta di bangunan |
| Pakai ulang | Salin dari `remotion/src/videos/cerita-suka-suka/rapat-gta-7/`: `toon.ts`, `tokoh.ts` (Aku + Cak Warkop sudah ada), `tekstur.ts`, set **gang** + **Warkop STK** dari `dunia.ts` → disesuaikan jadi **malam** |
| Set (satu lokasi, malam) | **Gang kampung Surabaya** yang ujungnya Warkop STK. Isi ≥ 12 jenis benda: rumah petak bertembok tekstur, pagar besi, **pos ronda** (bangku kayu, kentongan, **saklar besar** merah), tiang listrik + kabel melintang, **lampu hias tahun baru** (untaian bohlam warna), lampu jalan kuning, motor parkir, jemuran, pot tanaman, sandal di depan pintu, plint & got kecil di garis lantai-dinding, bangku panjang warkop, bohlam warkop |
| Langit | Kubah langit biru tua → ungu di cakrawala, bintang kecil, bulan. Kabut jarak = warna cakrawala |
| "UI" di langit | Bidang datar yang menyala (kanvas → tekstur, kena bloom): lingkaran *loading*, bar **"Mengunduh 2027…"**, kotak pesan **"Penyimpanan penuh"** + tombol, pop-up merah, **tong sampah** + folder, gulungan **"Catatan Pembaruan 2027"**. Teks Poppins 800, warna seri (kuning `#FFD23F`, merah-oranye `#FF5A36`, ungu `#5221E6`) |
| Kembang api | Partikel (Points) per ledakan. Mode **ngelag**: partikel berhenti di tengah ledakan, bergetar patah-patah tiap 2 frame + "sobekan" piksel kecil (efek *glitch* 4 frame di kata "ngelag"). Mode **lancar**: meledak lalu jatuh pelan |
| Cahaya malam (aturan 3D no. 8) | IBL `RoomEnvironment` redup + **cahaya bulan** biru lembut berbayangan + hemisfer (langit biru tua, pantulan tanah hangat). **≥ 2 lampu hangat**: lampu jalan, bohlam warkop, lampu pos ronda + untaian lampu hias (bloom). Cahaya isi lembut dari arah kamera supaya **wajah tokoh tetap terang**. Bayangan kontak (blob) di bawah kaki semua tokoh |
| Atmosfer | Asap tipis kembang api melayang, ngengat kecil di sekitar lampu jalan, kerlip lampu hias |
| Post | N8AO → bloom (lebih kuat dari ep. 1, untuk kembang api & UI langit) → tone map NEUTRAL → saturasi/kontras sedikit → vignette. Studio mutu ringan, render mutu penuh (`getRemotionEnvironment().isRendering`) |
| Tokoh (kartu 2D chibi) | **Aku** (Tegar, kemeja putih + dasi navy, rambut cokelat belah tengah) · **Cak Warkop** (dari ep. 1) · **Pak RT** (baru, orisinal: peci hitam, kemeja batik cokelat, sarung kotak hijau, kumis tipis, badan agak gemuk) · **Warga** 4 orang: ibu berdaster + kerudung, bapak bersarung, bocah bertopi kerucut tahun baru, mbak berjaket. Semua selalu bergerak kecil (napas/kedip), tidak pernah membeku, termasuk saat "diam serempak" |
| Lapisan 2D | Caption, pop **"!?"**, wordmark **TV.** + label **`Cerita Suka-Suka · ep. 2`**, ajakan komentar di akhir |
| Caption | Dari transkrip, 2–4 kata, Y ≤ 1500. **Kata kuning:** ngelag, macet, 99%, pateni, uripno, penyimpanan penuh, utangku, Ditolak, jadwal begadang, 100%, Senin, jaluk |
| Loop | Frame terakhir = kembang api baru membeku + lingkaran loading muncul, kamera di posisi pembuka. Frame 0 = keadaan yang sama → suara "Sepuluh…" (akhir) menyambung ke "sembilan…" (awal) |
| File kode | `remotion/src/videos/cerita-suka-suka/cerita-tahun-baru-ngelag/` (`HitungMundurNgelag.tsx`, `gaya.ts`, `dunia.ts`, `langit.ts` (UI + kembang api), `tokoh.ts`, `toon.ts`, `tekstur.ts`, `adegan.ts`, `CaptionKartun.tsx`, `daftar.tsx`) |
| Render | **Tidak** oleh agen. Pengguna melihat di Remotion Studio (langkah 6) |

## B. Tabel adegan

Caption selalu tampil dan tidak ditulis ulang di kolom teks layar. Detik = detik di `vo.mp3`.

| Detik | Kata pemicu | Animasi | Kamera & gerak | Teks layar |
|---|---|---|---|---|
| 0,0–1,9 | "sembilan…" (warga) | **Gang malam.** Warga & aku berdiri mendongak, bocah memegang terompet. Di langit, kembang api **membeku di tengah ledakan**, bergetar patah-patah; lingkaran *loading* berputar di antaranya. Di ±0,9 dtk aku `startle_hop` | `cold_open_strike`: rendah di belakang kepala warga, menghadap langit | pop **"!?"** di atas kepalaku (±0,9) · TV. + label seri (sepanjang video) |
| 2,1–4,2 | "Malam tahun baru." | Asap kembang api diam di udara seperti foto; ngengat di lampu jalan tetap bergerak (kontras: dunia jalan, langit macet) | `crane_up_reveal` pelan ke langit | — |
| 4,2–5,2 | "Langitnya **ngelag**." | Di "ngelag" (4,67): seluruh langit **glitch** 4 frame (geser warna merah-biru, kotak piksel), lalu kembali macet | hentak kecil + guncang 4 frame | — |
| 5,4–7,2 | "Rek, kembang apine **macet**!" | Cak Warkop naik ke bangku warkop, mengangkat **tusuk sate** → di "macet" (6,53) menusuk satu percikan yang mengambang; percikan menempel di tusuk, menyala seperti sate | `whip_to_reaction` ke Cak Warkop, sedikit dari bawah | — |
| 7,5–9,2 | "Di langit muncul tulisan." | Garis bingkai bar raksasa **tergambar sendiri** di langit (garis berjalan, ease-out) | dorong pelan ke langit | — |
| 9,4–14,2 | "Mengunduh 2027… **99%**." | Tulisan **"Mengunduh 2027…"** muncul; isi bar hijau meluncur cepat lalu **berhenti di 99%** tepat di "99%" (12,39), garis ujungnya bergetar tapi tidak maju | lebar dari tanah: warga kecil di bawah bar raksasa (`group_tableau` sudut rendah) | angka **99%** di bar |
| 14,5–17,7 | "Wis, **pateni** ae, terus **uripno** maneh." | Pak RT keluar dari pos ronda dengan gaya ahli, menunjuk **saklar besar merah**; di "uripno" (16,79) memegang tuasnya | `whip_to_reaction` ke pos ronda, lalu dorong pelan ke tangan & saklar | label kecil di saklar: "UTAMA" |
| 17,9–19,9 | "Sekampung **dimatikan**." | Di "dimatikan" (18,63): tuas ditarik → **semua lampu kampung padam** (lampu jalan, bohlam warkop, lampu hias). Yang tetap menyala hanya **bar 99% di langit** (lucunya) dan mata warga yang berkedip | potong ke lebar sekampung dari atas (`overhead_drift`) | — |
| 19,9–21,0 | "**Dihidupkan** lagi." | Di "Dihidupkan" (20,03): lampu menyala kembali berkedip-kedip satu per satu (tiang → warkop → lampu hias) | tahan lebar | — |
| 21,3–23,6 | "Masih **99%**." | Semua warga menoleh ke langit **serempak** → bar tetap 99%. Semua diam (napas & kedip tetap), suara jangkrik | tahan diam 10 frame setelah "99%" (waktu tertawa) | — |
| 24,1–27,6 | "Lalu muncul pesan: **penyimpanan penuh**." | Di "pesan" (25,17) **kotak pesan raksasa** melompat masuk di langit (spring), menggeser bar ke atas; di "penyimpanan" (26,35) judul **"Penyimpanan penuh."** muncul | `crane_up_reveal` ke kotak pesan | — |
| 27,8–29,7 | "Hapus kenangan 2026?" | Baris kedua **"Hapus kenangan 2026?"** + 3 tombol muncul satu per satu: **"Utang"**, **"Jadwal begadang"**, **"Chat grup keluarga"** | tahan, sedikit dorong | 3 tombol pilihan |
| 30,0–31,9 | "Hapus **utangku** ae!" | Cak Warkop **melompat sangat tinggi** dari bangku (squash & stretch), memukul tombol "Utang" dengan **sapu** tepat di "ae" (31,45) | `jump_follow` mengikuti lompatan ke langit | — |
| 32,2–33,1 | "**Ditolak**." | Pop-up **merah**: **"Utang tidak dapat dihapus."** + bunyi buzzer; Cak Warkop jatuh kembali ke bangku, lemas (`sad`) | hentak ke pop-up, lalu turun ke Cak Warkop | pop-up merah |
| 33,6–37,0 | "Aku hapus satu file saja: **jadwal begadang**." | Aku mengangkat HP, menggeser jari → tombol "Jadwal begadang" lepas jadi **folder** dan melayang ke **tong sampah** di pojok langit; masuk tepat di "begadang" (36,25), tutup tong memantul | sorong ke tangan & HP, lalu `whip pan` mengikuti folder ke tong | — |
| 37,2–39,0 | "Langsung **100%**." | Bar **melesat ke 100%** di "100%" (38,01), kilau hijau + "ding" | dorong cepat ke bar | angka **100%** |
| 39,2–41,1 | "Selamat Tahun Baru!" (warga) | Di "Selamat" (39,21) **semua kembang api beku meledak bersamaan**, langit penuh warna, tulisan berkilau **2027**; warga melompat bersorak, bocah meniup terompet, lampu hias berkedip cepat | hentak mundur jadi lebar + guncang kecil, bloom naik | **2027** di langit |
| 41,4–43,1 | "Lalu muncul catatan pembaruan." | Gulungan kertas **"Catatan Pembaruan 2027"** turun dari langit dan terbuka (gaya gulungan, ease-out) | `crane_up_reveal` ke gulungan | judul gulungan |
| 43,3–46,2 | "Perbaikan: hari **Senin** tetap ada." | Daftar di gulungan muncul satu per satu: "• Kembang api lebih lancar", "• Bug begadang diperbaiki", lalu baris terakhir **"• Hari Senin tetap ada."** disorot **kuning** di "Senin" (45,11). Warga terdiam, tersenyumnya hilang | `push_in_end` ke baris terakhir, tahan 8 frame | daftar catatan |
| 46,5–48,9 | "Sopo sing **jaluk** iku?" | Cak Warkop **melempar sandal** ke gulungan di "iku" (48,23) → sandal memantul dan jatuh **mengenai kepalanya sendiri** | `whip_to_reaction` ke Cak Warkop, tahan saat sandal jatuh | — |
| 49,3–51,5 | "Ya wis. Ayo ngitung maneh." | Warga menghela napas (`relief`), lalu mendongak lagi; bocah meniup terompet lemas | kamera kembali pelan ke **posisi pembuka** (rendah di belakang warga) | ajakan: **"Kamu mau hapus apa dari 2026? 👇"** (atas, 48,9–52,4, pudar sebelum loop) |
| 51,8–52,83 | "Sepuluh…" (warga) | Kembang api baru meluncur → **membeku lagi** di tengah ledakan, lingkaran *loading* muncul = sama persis dengan frame 0 | diam di posisi pembuka → **loop** | — |

## C. Efek suara & musik (dicari sesudah rencana disetujui)

Sudah ada (`audio/sfx/`, ElevenLabs): pop, whoosh, ding, rimshot, klik-bohlam, piksel.
Masih perlu:
- **Efek suara:** kembang api meluncur (siulan) + meledak, suara *glitch*/macet, "ceklek" saklar besar + dengung listrik padam/nyala, jangkrik, buzzer error, folder masuk tong sampah, sorak warga + terompet, kertas gulungan terbuka, sandal "plak".
  Cara: ElevenLabs gratis (±16 kredit per efek, non-komersial + kredit) atau CC0 dari OpenGameArt/Openverse.
- **Musik latar:** santai jenaka bernuansa malam (CC0), volume ±0,12 dengan ducking saat ada suara (seperti Coyote/Delta), **berhenti** saat "Masih 99%" dan sebelum "hari Senin", lalu meriah di "Selamat Tahun Baru!".

## D. Catatan

- Durasi 52,83 dtk (< 60 dtk, sesuai aturan 3D).
- Tombol ketiga **"Chat grup keluarga"** = tambahan visual (tidak diucapkan), dipilih pengguna.
- Pak RT dan 4 warga = tokoh baru orisinal; Cak Warkop & Warkop STK dipakai ulang dari ep. 1 (nama STK hanya teks, tanpa logo asli).
- Agen tidak merender. Pemeriksaan tampilan dilakukan pengguna di Remotion Studio (langkah 6).

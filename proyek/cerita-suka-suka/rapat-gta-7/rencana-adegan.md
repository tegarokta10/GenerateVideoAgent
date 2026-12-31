# Rencana Adegan — rapat-gta-7

Sumber waktu: `vo-transkrip.json` (cap waktu per kata, total **71,6 dtk** = 2148 frame @30 fps).
Gaya: `karakteristik.md` (tokoh kartu 2D chibi di dunia 3D, cerah, Suroboyoan). Skill: `cartoon-3d-short` + `motion-graphics`.
Nama gerak kamera/akting = preset skill `cartoon-3d-short` (`presets/camera_recipes.json`, `presets/acting_presets.json`).

## A. Rencana teknis

| Hal | Rencana |
|---|---|
| Mesin 3D | three.js di Remotion (`@remotion/three`), dasar **template court/PBR** dari skill (cahaya matahari + IBL, latar buram, bayangan lembut, **tanpa garis tinta di bangunan**) |
| Paket yang perlu dipasang (oleh agen, bukan render) | `three`, `@remotion/three`, `@react-three/fiber`, `@react-three/postprocessing`, `postprocessing` di folder `remotion/` |
| Tokoh | Kartu 2D digambar kode (`toon.ts`, Canvas2D) dengan garis tepi `#1E1B2E`, berdiri di dunia 3D, menerima cahaya & bayangan. 10 tokoh: Aku, CJ, Niko, Michael, Franklin, Trevor, Lucia, Jason, Cak Warkop + latar (mahasiswa, 2 bapak domino, pengamen) |
| Set (dibangun dari kotak/silinder sederhana) | **Set 1 Kamar** (TV tabung, sofa, karpet, meja + kopi, kipas, jendela) · **Set 2 Gang** (lorong pendek, kabel, motor) · **Set 3 Warkop STK** (atap seng, cat kuning-hitam-merah, bangku panjang, etalase, renteng kopi, papan nama, TV kecil, bohlam) |
| Lapisan 2D di atas 3D | Caption, pop "!?", "13 TAHUN", "sedulur = saudara", panah giliran, bintang wanted, wordmark **TV.** + label **Cerita Suka-Suka · ep. 1**, ajakan komentar |
| File kode | `remotion/src/videos/cerita-suka-suka/rapat-gta-7/` (`RapatGta7.tsx`, `world.ts`, `cast.ts`, `toon.ts`, `shots.ts`, `daftar.tsx`) |
| Audio | `vo.mp3` (sudah final). Efek suara & musik: dicari setelah rencana disetujui (lihat bagian C) |
| Render | **Tidak** oleh agen. Pengguna melihat di Remotion Studio di langkah 6 |

## B. Tabel adegan

Caption selalu tampil (2–4 kata, ikut suara, Y ≤ 1500, kata lucu kuning) dan tidak ditulis ulang di kolom teks layar.

| Detik | Kata pemicu | Animasi | Kamera & gerak | Teks layar |
|---|---|---|---|---|
| 0,0–0,5 | "Lagi" | **Set 1, siang.** Aku bersila di karpet main game, kopi mengepul di meja, kipas menggeleng | `cold_open_strike`: mulai dekat di belakang bahuku ke arah TV | TV. + label seri (sepanjang video) |
| 0,5–1,4 | "GTA" | Layar TV **menggembung** seperti balon, kilau ungu `#5221E6` | dorong pelan ke TV | — |
| 1,4–4,4 | "CJ" | CJ **melesat keluar** bersama BMX (squash & stretch), mendarat di karpet; aku `startle_hop` | hentak mundur (ease-out) jadi lebar | pop **"!?"** di atas kepalaku |
| 4,5–5,2 | "minum" | CJ menyambar gelasku, menyeruput keras | sorong ke tangan CJ & gelas | — |
| 5,2–7,6 | "kopiku" | Uap hilang, gelas kosong; aku menatap gelas (`sad`) | tahan | — |
| 7,7–10,0 | "Aduh … Rek" | CJ menghela napas (`relief`), **menatap kamera** | dorong pelan ke wajah CJ, tahan 8 frame | — |
| 10,3–11,9 | "Niko" | TV bergetar, kabel antena berayun → Niko **meluncur keluar** seperti karcis, mendarat berdiri, wajah datar | `whip_to_reaction` ke TV lalu ke Niko | — |
| 11,9–14,4 | "HP-nya … terus" | HP lipat jadul bergetar di tangannya (ikon bola bowling) | sorong ke tangan Niko | — |
| 14,4–17,6 | "Sepupuku … bowling" | Niko menolak panggilan dengan wajah datar | kembali ke wajah Niko | — |
| 17,7–19,0 | "lagi" | HP **langsung bergetar lagi**; Niko memejam pasrah | tahan (waktu tertawa) | — |
| 19,0–22,6 | "Michael … Franklin … Trevor" | Ketiganya jatuh **bertumpuk** dari TV satu per satu, tepat di nama masing-masing | `group_tableau` lebar setinggi mata | — |
| 22,6–24,9 | "Satu jalan … dua bengong" | **Panah kuning** di atas Franklin → hanya dia yang jalan ke sofa; Michael & Trevor diam (tetap kedip & napas) | tahan lebar | panah giliran |
| 24,9–26,4 | "Giliranku!" | Panah **pindah** ke Trevor → dia melesat jalan; Franklin membeku | hentak kecil mengikuti Trevor | panah giliran |
| 26,4–28,0 | "Darurat, Rek!" | CJ `determined` menunjuk pintu, semua berbaris | `jump_follow` mengikuti barisan | — |
| 28,0–29,5 | "Rapat nang Warkop STK" | **Set 2 Gang** (lewat cepat), aku terseret, sandal jepit lepas → **Set 3 Warkop STK**, sore keemasan | whip pan → `crane_up_reveal` ke papan **"WARKOP STK · SEDULUR TUNGGAL KOPI"** | — |
| 29,5–32,8 | "Agenda siji … onok gak?" | Semua di bangku panjang; CJ mengetuk meja 3× dengan gelas (di "Agenda", "siji", "gak"), gelas lain melompat kecil | `group_tableau` dari ujung meja, agak dari atas | — |
| 32,8–34,7 | "polisi skena" | Mahasiswa laptop & bapak domino di latar (buram), santai | pelan ke arah Trevor | — |
| 34,7–37,4 | "Bintang … hilang" | **5 bintang** di atas kepala Trevor padam satu per satu sampai "hilang" | `dive_push_in` ke kepala Trevor | 5 bintang wanted |
| 37,4–40,0 | "Aaah… adem" | Trevor "kempes" lega (`relief`), bersandar | tahan dekat | — |
| 40,0–41,5 | "Lucia … Jason … telat" | Pintu terbuka, **siluet** pasangan dengan cahaya senja dari belakang, lalu masuk | `low_creep` dari bawah, seperti pahlawan masuk | — |
| 41,5–43,0 | "Label … nempel" | Label harga oranye bergoyang di kepala keduanya; kilau "baru rilis"; **semua menoleh bersamaan** | potong halus ke reaksi meja | — |
| 43,0–44,9 | "Seri pitu kapan?" | Semua tokoh mencondongkan badan serempak | `whip_to_reaction` ke Jason | — |
| 44,9–48,9 | "Kami aja … tiga belas tahun, Cak" | Jason gugup (`nervous`), 3 tetes keringat, menggaruk tengkuk | `push_in_end` ke wajah Jason | pop **"13 TAHUN"** di "tiga belas" |
| 49,0–51,2 | "Sabar ae, Rek" | Lucia menepuk bahu Jason sambil melirik sinis | mundur sedikit jadi dua tokoh | — |
| 51,2–53,6 | "Hasil rapat … sabar" | **Bohlam kuning menyala** satu per satu, langit mulai senja | `group_tableau` | — |
| 53,6–55,6 | "sambil ngopi" | Semua menyeruput **serempak**; Niko dengan es teh plastik | tahan diam 10 frame (waktu tertawa) | — |
| 55,6–57,5 | "Mas, bayar sik" | Cak Warkop menyodorkan bon sambil tersenyum | sorong ke bon | — |
| 57,5–60,7 | "Mereka bayar … game" | CJ menyerahkan uang mainan hijau → di "game" uangnya **pecah jadi kepingan piksel** | dekat ke tangan & uang | — |
| 60,7–62,3 | "Lho, iki duwik opo, Rek?" | Cak Warkop melotot (`angry`) | hentak ke wajah Cak Warkop | pop **"!?"** |
| 62,3–63,9 | "Semua kabur … TV" | Semua melompat ke **TV kecil di pojok** (`jump_into`) satu per satu, seperti tersedot | ikut arah lompatan | — |
| 63,9–67,7 | "Yang bayar? … Aku" | Tinggal aku, bon di tangan, satu sandal jepit; di "Aku" bahu turun (slump) | `overhead_drift`: aku kecil di tengah meja kosong | — |
| 67,7–70,6 | "Sedulur Tunggal Kopi" | Papan nama menyala di langit senja ungu; kata **SEDULUR** menyala kuning | `crane_up_reveal` ke papan | **"sedulur = saudara"** kecil di bawah papan |
| 70,6–71,6 | "aku tok?" | Aku menatap kamera, bon di tangan; TV kecil berkedip → **loop** ke awal | turun cepat ke wajahku | ajakan: **"GTA 7 rilis tahun berapa? Tebak di komen."** (atas, 2 dtk terakhir) |

## C. Efek suara & musik (dicari sesudah rencana disetujui)

Dicari lewat `scripts/cari-audio.py` (Openverse, bebas lisensi). Daftar ditunjukkan dulu ke pengguna sebelum diunduh.
- **Efek suara:** TV "plop"/balon, seruput kopi, getar HP, bunyi "ding" bintang padam (5×), ketukan gelas di meja, pintu berderit, kepingan piksel pecah, "whoosh" tersedot ke TV
- **Musik latar:** santai jenaka (ukulele/funk ringan), volume ≤ 0,15, berhenti sebentar di "Aku." dan punchline

## D. Catatan

- Durasi 71,6 dtk (di atas 60 dtk) **diizinkan pengguna** untuk video ini.
- Aturan "tokoh tidak pernah membeku" tetap berlaku, termasuk saat "bengong" (kedip + napas).
- Tokoh GTA = parodi chibi gambar sendiri, tanpa logo; STK hanya teks biasa tanpa logo asli.
- Karena agen tidak boleh merender, pemeriksaan tampilan dilakukan pengguna di Remotion Studio (langkah 6).
  Agen bisa merender gambar diam (still) **hanya bila pengguna mengizinkan** di langkah 6.

# Rencana Adegan — musik-my-love-mine ("Kursi yang Disisakan")

Sumber waktu: `lirik-potongan.json` (lokal; detik 0 = detik 108,8 lagu) · `vo.mp3` = potongan lagu **51,2 dtk = 1536 frame** @30 fps.
Naskah: `naskah.md` (v2). Gaya: `karakteristik.md` (*Senja Paralaks*). Skill: `lirik-kartu-cerita` (cara bercerita + pemandu) + `motion-graphics` (kamera).

## A. Rencana teknis

| Hal | Rencana |
|---|---|
| Mesin | **2D Remotion (React + SVG)**, tanpa 3D. Tiap adegan = tumpukan **lapis SVG** di dalam satu `<Kamera>` yang menggeser/memperbesar tiap lapis dengan faktor kedalaman berbeda (parallax) |
| Lapis & faktor kedalaman | langit 0,05 · jauh 0,15 · tengah 0,4 · tokoh/teras 1,0 · depan 1,6 (diburamkan 8 px). Zoom kamera juga dikalikan faktor (lapis jauh membesar lebih sedikit) → terasa dalam |
| Kesan lukisan | Bentuk SVG dengan gradasi lembut + filter `feTurbulence`/`feDisplacementMap` halus (tepi seperti kuas) + lapis **butiran kertas** (noise statis) + **butiran film** (noise berganti tiap 2 frame, 5 %) + vignette hangat |
| Cahaya | Sorot senja (god rays tipis, gradasi linear miring, `mix-blend-mode: screen`) · **cahaya mekar** saat kenangan (lingkaran putih hangat membesar) · lampu teras & bulan (glow radial) |
| Atmosfer | Debu cahaya (titik kecil melayang, deterministik dari `sin`), kelopak kamboja jatuh berputar, uap teh, burung pulang, hujan (garis miring) di kenangan payung |
| Tokoh | SVG digambar kode: **Kakek** (duduk di kursi rotan, bungkuk, rambut & kumis putih, kacamata bulat, batik cokelat pudar, sarung), **Nenek** (sanggul abu, kebaya krem, selendang sage), **versi muda** (rambut hitam). Gerak kecil selalu: napas (skala dada ±1,5 %), kedip tiap 3–4 dtk, rambut/selendang tertiup angin. Pose kunci: duduk, mengusap foto, menoleh, menyampirkan selendang, menuang teh, menari, berpayung |
| Pemandu | **Kunang-kunang emas**: titik terang + halo + ekor 8 posisi sebelumnya; lintasan kurva halus antar titik kunci + goyang `sin`; tiba di benda 4–8 frame sebelum benda itu berubah |
| Lirik | Bawah tengah, kata per kata dari `lirik-potongan.json`, Cormorant Garamond italic 600, 58 px, Y ≤ 1500; kata aktif krem + glow, kata kunci (love, mine, heart, shine, Earth) emas |
| Tanda tangan | Watermark **TV. + TEGAR VIRDAN** kanan atas (top 146, right 64, opasitas 0,72) sepanjang video; hilang saat kartu kredit (48,5 dtk) |
| Loop | Frame terakhir: bintang → kilau di sudut foto, kamera di posisi frame 0 → menyambung ke frame 0 |
| File kode | `remotion/src/videos/musik-lirik/musik-my-love-mine/` (`KursiDisisakan.tsx`, `gaya.ts`, `kamera.tsx` (lapis parallax), `lukis.tsx` (filter kuas, butiran, cahaya), `tokoh.tsx` (kakek, nenek, muda), `adegan/*.tsx`, `lirik.tsx`, `pemandu.tsx`, `daftar.tsx`). **Folder kode di-.gitignore** (membaca lirik lokal), seperti video musik sebelumnya |
| Render | **Tidak** oleh agen. Pengguna cek di Remotion Studio (langkah 6) |

## B. Tabel adegan

Frame = detik × 30. Lirik selalu tampil di bawah dan tidak ditulis ulang di kolom teks layar.

| Klip (dtk) | Frame | Kata pemicu | Adegan & animasi | Lapis parallax | Kamera & gerak | Pemandu | Transisi / teks layar |
|---|---|---|---|---|---|---|---|
| 0,0–0,8 | 0–24 | (intro) | **A1 Foto.** Tangan keriput memegang foto lama cokelat (pasangan muda tertawa di sepeda), kilau kecil di sudut foto | langit senja bokeh (0,05) · teras buram (0,4) · tangan+foto (1,0) · daun depan buram (1,6) | Sangat dekat, dorong maju pelan (zoom 1,00→1,04) | Muncul dari kilau foto | — |
| 0,8–4,9 | 24–147 | "My" 0,80 · "Earth" 4,20 | Kunang-kunang mendarat di sudut foto (tiba frame 20); ibu jari mengusap wajah gadis di foto (mulai di "baby" 2,04); foto berkilau di "Earth" | sama | Dorong pelan + geser kecil ke kanan | Hinggap di foto | — |
| 4,9–9,0 | 147–270 | "Showed" 4,90 · "heart" 7,22 | **A2 Teras senja.** Kamera mundur: tangan → kakek di kursi rotan, teras kayu, pohon kamboja, pagar bambu, matahari rendah. Di "heart" kakek menarik napas, tersenyum kecil | langit gradasi+awan (0,05) · gunung jauh (0,15) · kamboja & pagar (0,4) · kakek+kursi (1,0) · kelopak jatuh di depan (1,6) | **Mundur** (zoom 2,2→1,0, ease 3,5 dtk): lapis depan melesat keluar, langit hampir diam | Terbang dari foto ke dada kakek | **Larut fokus** (A1 buram → A2 tajam) |
| 9,0–12,9 | 270–387 | "So" 9,04 · "turn" 12,42 | **Geser** ke kanan memperlihatkan **kursi rotan kedua kosong**: selendang tersampir, cangkir teh kedua mengepul di meja kecil | sama | **Geser samping** ke kanan (x +320 px di lapis tokoh), lapis jauh hanya +50 | Hinggap di cangkir kedua (tiba frame 360) | Melesat |
| 12,9–17,5 | 387–525 | "shine" 13,50 · "her" 16,66 | Sorot matahari miring jatuh tepat di kursi kosong ("shine"); burung pulang melintas; kakek menoleh ke kursi itu di "her" | + god rays (lapis cahaya) | Diam lalu dorong pelan ke kursi kosong | Berputar pelan di sorot | — |
| 17,5–21,5 | 525–645 | "'Cause" 17,54 · "love" 18,32 | Kunang-kunang **menyentuh cangkir** (frame 520) → **cahaya mekar** putih hangat memenuhi layar 10 frame → **A3 Kenangan teras**: warna lebih terang & kuning, nenek duduk di kursinya menuang teh; di "love" dua tangan tua bergenggaman di antara kursi | sama, palet kenangan, tepi layar memudar putih (seperti foto lama) | Diam, sedikit dorong ke tangan | Menyentuh cangkir = pemicu | **Balik suasana** (cahaya mekar) |
| 21,5–23,5 | 645–705 | "I" 21,56 · "love" 22,48 | **A4 Dapur muda.** Masuk ke radio tua di meja → dapur kayu, jendela senja: mereka muda **menari pelan**, radio di rak | dinding dapur (0,15) · rak & jendela (0,4) · pasangan menari (1,0) · tirai depan (1,6) | Zoom masuk ke radio (tembus) lalu geser pelan mengikuti putaran tari | Melayang di atas radio, lalu mengitari mereka | **Tembus** (zoom ke radio) |
| 23,5–25,6 | 705–768 | "mine" 23,56–25,02 | **A5 Hujan.** Berbagi satu payung di jalan desa, tertawa, genangan memantulkan langit | langit hujan (0,05) · rumah desa (0,15) · pepohonan (0,4) · pasangan+payung (1,0) · garis hujan depan (1,6) | Geser pelan ke kiri mengikuti langkah | Berteduh di ujung payung | **Larut fokus** |
| 25,6–30,0 | 768–900 | "Nothing" 25,58 · "world" 27,64 · "me" 29,28 | **A6 Klimaks (puncak lagu).** Teras kenangan: dua kursi rotan, nenek menyandarkan kepala di bahu kakek; kelopak kamboja **paling banyak**; matahari paling hangat | palet kenangan, kelopak depan banyak | **Paling dekat**: dorong maju pelan 1,0→1,25 ke wajah mereka | Diam di antara keduanya | **Geser lapis** (lapis depan menyapu dari A5) |
| 30,0–34,5 | 900–1035 | "But" 29,98 · "love" 31,16 | Nenek **larut menjadi selendang** di kursinya (partikel cahaya naik dari tubuhnya, 1,2 dtk); palet kembali senja tenang | palet kenangan → senja | Mundur sedikit (1,25→1,05) | Tetap di kursi nenek | **Larut fokus** (warna) |
| 34,5–38,2 | 1035–1146 | "Nothing" 34,54 | **A7 Malam turun.** Langit berganti ungu-biru, lampu teras menyala, bintang pertama; **satu aksi:** kakek mengambil selendang dan menyampirkannya ke bahunya | langit malam (0,05) · siluet gunung (0,15) · kamboja gelap (0,4) · kakek (1,0) · kelopak sedikit (1,6) | Geser pelan ke atas (langit lebih banyak) | Pindah ke bahu kakek | Pergantian warna langit (bukan potong) |
| 38,2–43,8 | 1146–1314 | "But" 38,18 · "love" 39,80 · "mine" 43,16 | Bulan & bintang di latar. **Satu aksi:** kakek menuang teh ke cangkir kedua (uap naik) → di "love" sekilas **siluet cahaya nenek** di kursi kosong (0,8 dtk), lalu hilang | sama | Diam, dorong sangat pelan | Duduk di kursi kosong, membentuk siluet | — |
| 43,8–48,5 | 1314–1455 | (instrumental) | **A8 Penutup.** Kamera mundur jauh: rumah kayu kecil, dua kursi & dua cangkir di teras, lampu kuning; kunang-kunang naik menjadi **bintang paling terang** | langit bintang (0,05) · gunung (0,15) · pohon & pagar (0,4) · rumah+teras (1,0) | **Mundur terjauh** (1,0→0,6), makin pelan | Naik ke langit (tiba sebagai bintang di frame 1420) | Teks 44,3: **"Some seats are never empty."** · 46,0: **"Who would you keep a seat for? 👇"** (kapsul gelap) |
| 48,5–51,2 | 1455–1536 | (ekor) | Kartu kredit penutup di langit (judul lagu · MITSKI · lyric motion by TV. Tegar Virdan · @tegar.ov · Fan-made…); watermark hilang. Frame 1500–1536: bintang berkilau → **larut menjadi kilau di sudut foto** (komposisi frame 0) | langit → A1 | Zoom masuk ke bintang lalu silang ke A1 | Bintang = kilau foto | **Larut ke frame 0 (loop)** |

## C. Audio
- Hanya lagu (`vo.mp3`, potongan 108,8–160,0 dengan fade masuk 0,4 dtk & keluar 2,5 dtk). Tanpa efek suara supaya tetap tenang.
- Lagu berhak cipta: saat upload, paling aman ekspor tanpa audio lalu tambahkan lagu dari fitur musik IG/TikTok (detik 1:48,8 lagu).

## D. Revisi 27 Des (masukan pengguna)
- **Parallax lebih terasa:** kamera selalu melayang halus (±30 px), lapis baru **pepohonan jauh** (0,25), lapis **paling depan** rumpun kamboja buram (2,0) yang menyapu cepat saat kamera geser, sedikit buram di lapis jauh (kedalaman fokus).
- **POV dari belakang** kakek & nenek: klimaks 762–905 (nenek bersandar di bahu kakek, matahari tepat di antara kepala mereka) dan malam turun 1035–1160 (kakek mengambil selendang dari kursi kosong lalu menyampirkannya). Adegan depan tetap untuk nenek larut (900–1035) dan menuang teh (1146–1314).
- **Duduk lebih terasa:** pangkuan & lutut menghadap penonton, betis turun ke lantai, bantal dudukan, sandaran tangan kursi digambar **di depan** tokoh.

### Revisi 27 Des (2) — bedah referensi (`bedah-referensi.md`)
- Tokoh digambar ulang **vektor bersih** proporsi dewasa (±6–7 kepala), sisi bayangan halus + garis cahaya tipis, tanpa efek kuas; latar tetap, kuas latar diperhalus (skala 5 → 3).
- Ekspresi minimal: kakek **sedih** saat menoleh ke kursi kosong (16,5–17,5 dtk) & saat nenek larut (30,8–34,5), **tersenyum terpejam** saat mengenang (18,7–21,3).
- **Cincin kawin** emas di jari tangan yang memegang foto. Tekstur rajutan di selendang. Pemandu disesuaikan dengan tinggi tokoh baru (dapur, payung).

## E. Catatan
- Sepertiga lebih adegan keluar dari "satu benda di tengah" (A4 dapur, A5 hujan, A8 penutup lebar), sesuai skill.
- Pergantian suasana hanya saat emosi berganti: senja (kini) → kenangan (17,5) → senja (30) → malam (34,5).
- Agen tidak merender. Pemeriksaan tampilan di Remotion Studio (langkah 6).

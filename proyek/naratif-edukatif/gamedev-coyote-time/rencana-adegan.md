# Rencana Adegan — gamedev-coyote-time

## ⚠️ Pembaruan v4 (25 Des) — berlaku di atas tabel lama
- **Waktu otomatis** dari `vo-transkrip.json` (`gaya.ts`), jadi tetap pas setelah VO direkam ulang. Detik di tabel bawah = rekaman lama.
- **Lembar 1 diganti (hook B):** level game doodle (bukit, rumput, blok, jurang berduri, 3 koin berputar, musuh, bendera, awan bergeser).
  Tegar doodle lari → lewat tepi → **zona coyote merah** menyala → tetap lompat, ambil koin (+3), mendarat ✓ + bintang. Kamera dorong pelan ke tepi.
  Badge hook pink **"Kok bisa lompat?!"** + label **"Jurnal Belajar Video AI · hal. 8"**; **AI Tegar** (lip-sync) di kiri bawah.
- **Lembar 2:** + tulisan "jeda sekejap = zona coyote".
- **Lembar 3:** dua level mini: kiri tanpa zona → jatuh ke duri; kanan dengan zona → berhasil, koin, bintang.
- **Ciri khas Tegar di semua lembar:** wordmark TV. (Poppins 800, Y 62–150), kata kunci melompat + stabilo kuning, percikan bintang, titik kuning berdenyut di sudut kartu.
- **Lembar 8 baru: kartu penutup 2,5 dtk** — "AI yang nulis, *kamu yang ngerasain.*" + TV. + pill "Tegar Virdan" + label seri + AI Tegar + kredit SuperTux.

Sumber waktu: `vo-transkrip.json` (49,7 dtk = **1490 frame** @30 fps). Naskah: `naskah.md` v3.1. Gaya: `karakteristik.md` (marker-paper versi Tegar).

## Aturan gerak dari gaya
- Satu **lembar kertas** per gagasan (7 lembar). Pindah lembar: **kertas dikelupas** ke kiri atas (±14 frame) atau **didorong** oleh bentuk yang digambar. Tanpa fade.
- Semua garis & tulisan **ditulis bertahap** (goresan spidol), garis bergetar tiap 3 frame.
- Warna: hitam spidol; **ungu** = yang diketahui (tebing, tombol, AI); **merah** = jawaban / yang dicari (jam pasir, "COYOTE TIME", angka studi). Merah selalu goresan terakhir.
- Isi lembar di atas **Y 1100**; caption = potongan kertas sobek di Y ±1180–1480 (2 baris, ±32 huruf, kata kunci ungu/merah).
- Wordmark **TV.** kecil di kanan atas, tetap di semua lembar. Kanan ±140 px dikosongkan untuk tombol IG/TikTok.
- Kamera halus: diam selama aksi, bergerak hanya di pergantian bagian (18–24 frame, `Easing.inOut(cubic)`).

## Tabel adegan
| Detik (frame) | Kata pemicu | Animasi | Kamera & gerak | Teks layar |
|---|---|---|---|---|
| **LEMBAR 1 — "AI bikin game"** | | | | |
| 0,0 (0) | — | Kertas kosong, kotak prompt digambar (4 sisi berurutan) | Diam, lembar penuh | — |
| 0,9 (26) | "AI" | Teks prompt ditulis huruf demi huruf: `buatkan game lompat` (ungu) | Diam | prompt |
| 3,0 (89) | "game" | Di bawah prompt, **layar game doodle tergambar cepat** (tanah, 3 tebing, awan, Tegar kecil) — 20 frame | Diam | — |
| 3,8 (113) | "menit." | Jam kecil di pojok prompt: jarum berputar 1 kali → "1 menit" ✓ | Diam | `1 menit` |
| 4,4–7,2 (132–216) | "sekecil" (198) | Lingkaran spidol merah mengelilingi **satu tepi tebing kecil** di game doodle | **Zoom** ke tepi tebing 1,0 → 2,2 (132–160), lalu diam | "!?" ditulis saat "sekecil" |
| **LEMBAR 2 — "Coyote time"** | | | | |
| 7,3 (219) | — | Lembar 1 dikelupas | Ganti lembar | — |
| 7,8 (234) | "Namanya" | Judul **COYOTE TIME** ditulis merah 112 px di kiri atas | Diam | judul |
| 8,8 (265) | "time." | Garis bawah dua kali | Diam | — |
| 10,1–13,7 (303–412) | "tepi," (339) | **Kartu kertas ±900×506** "tertempel selotip" berisi klip **SuperTux 4 dtk**. Waktu klip: 0–0,4 dtk normal (12 f) → **0,4–0,7 dtk diperlambat 0,25×** (36 f, Tux di tepi) → 0,7–2,7 dtk normal (60 f). Saat lambat: **jam pasir merah** digambar di atas Tux, pasirnya habis | Kartu masuk dengan pegas (6 f), diam | Kredit kecil di bawah kartu: *SuperTux (GPL) · video: Dabmasterars / Wikimedia Commons* |
| 12,8 (385) | "lompat" | Panah spidol melengkung mengikuti lompatan Tux | Diam | — |
| 13,3 (400) | "sekejap." | Centang ✓ merah di pojok kartu | Diam | — |
| **LEMBAR 3 — "Terasa curang"** | | | | |
| 13,8 (414) | — | Lembar 2 dikelupas | Ganti lembar | — |
| 14,1 (424) | "Tanpa" | Garis tengah membelah lembar. **Kiri** "tanpa jeda": Tegar doodle lari ke tepi, tekan lompat → **jatuh** (garis jatuh bergetar) | Diam | label `tanpa jeda` |
| 15,8 (475) | "curang." | Wajah Tegar kiri kesal + coretan awan marah | Diam | `curang!` (merah) |
| 16,7 (502) | "Pemain" | **Kanan** "dengan jeda": Tegar sama → **berhasil lompat** ✓ | Diam | label `dengan jeda` |
| 18,9 (566) | "merasakannya." | Gelembung pikiran di atas Tegar kanan: "??" dicoret → "enak!" | Diam | Label kecil: *Dipakai juga di Celeste (2018)* |
| **LEMBAR 4 — "AI tidak memegang stik"** | | | | |
| 19,8 (594) | — | Lembar 3 didorong ke kiri oleh tangan robot yang digambar masuk | Ganti lembar | — |
| 20,2 (607) | "AI" | Robot doodle (ungu) mengetik; baris kode spidol muncul cepat di layar kecil | Diam | — |
| 21,8 (655) | "kodenya," | Layar kode penuh ✓ | Diam | — |
| 23,2 (695) | "AI" | **Stik game** digambar di meja sebelah robot | Diam | — |
| 24,2 (727) | "stiknya." | Tanda silang tipis di antara tangan robot dan stik (robot tidak menyentuhnya) | Dorong pelan ke stik 1,0 → 1,25 (727–750) | — |
| 26,0 (780) | "aneh" | Tegar doodle masuk, **memungut stik**, alis naik | Diam | "kok aneh?" |
| 26,9 (806) | "kamu." | Panah merah menunjuk Tegar | Diam | `kamu` (merah) |
| **LEMBAR 5 — "Studi Anthropic"** | | | | |
| 27,6 (828) | — | Lembar 4 dikelupas | Ganti lembar, zoom kembali 1,0 | — |
| 28,4 (851) | "studi" | **Kartu catatan** ditempel selotip, judul ditulis | Diam | `Anthropic · Jan 2026` · `uji acak · 52 developer` |
| 31,0 (930) | "menyuruh" | **Grafik batang spidol**: batang "tanpa AI" naik ke **67%** (ungu), lalu "dengan AI" ke **50%** (merah) | Diam | angka 67% / 50%, sumber kecil: `anthropic.com/research/AI-assistance-coding-skills` |
| 33,1 (992) | "kodenya." | Teks kecil di bawah grafik: `skor kuis pemahaman` | Diam | — |
| 34,7 (1042) | "bertanya" | Grafik bergeser ke atas; di bawahnya dua orang doodle: kiri tombol "buatkan" → **bohlam redup**; | Geser kamera turun 0 → 220 px (1030–1050) | — |
| 35,1 (1052) | "kenapa," | kanan menulis "kenapa?" (merah) → | Diam | — |
| 36,6 (1097) | "paham." | **bohlam kanan menyala** (goresan sinar) | Diam | `bertanya = tetap paham` |
| **LEMBAR 6 — "Lebih lambat"** | | | | |
| 37,3 (1119) | — | Lembar 5 dikelupas | Ganti lembar | — |
| 39,2 (1175) | "lambat" | Jam dinding besar digambar, jarum berputar cepat; Tegar kecil mencoret catatan | Diam | — |
| 40,4 (1213) | "menyuruh." | Di sebelah jam: tombol "buatkan" kecil dengan tanda ⚡ (cepat) | Diam | `lambat` vs `cepat` |
| **LEMBAR 7 — "Minta dengan tepat"** | | | | |
| 41,2 (1236) | — | Lembar 6 dikelupas | Ganti lembar | — |
| 42,1 (1263) | "tahu" | Kotak prompt baru digambar (sama dengan lembar 1 → menyambung) | Diam | — |
| 45,0 (1351) | "Tambahkan" | Teks prompt ditulis: `tambahkan coyote time` ("coyote time" merah) | Diam | prompt |
| 45,8 (1375) | "time." | **Screenshot SuperTux** muncul di kartu tertempel + centang ✓ | Kartu masuk pegas | Kredit kecil screenshot |
| 46,9 (1406) | "Trik" | Kartu mengecil ke atas; kotak komentar spidol digambar | Diam | `Tulis di komentar ↓` |
| 48,9–49,7 (1468–1490) | "enak?" | Diam (penutup) | Diam | — |

## Aset
| Aset | Sumber |
|---|---|
| `aset/referensi/supertux-lompat-celah.mp4` | Wikimedia Commons, GPL (lihat `naskah.md` → Sumber gambar) |
| `aset/referensi/supertux-bonus-island.png` | Wikimedia Commons (lihat `naskah.md`) |
| Tegar doodle, robot, stik, jam, bohlam | Digambar di kode (SVG goresan) |
| Musik latar | Cari CC0 di Openverse saat kode (lo-fi pelan, volume ≤ 0,15) |
| Efek: goresan spidol, kertas dikelupas, "ding" centang | Cari CC0 di Openverse |

## Cek
- [ ] Tidak ada teks penting di bawah Y 1100 (kecuali caption) atau di kanan X > 940
- [ ] Kredit SuperTux tampil selama klip & screenshot
- [ ] `npx tsc --noEmit` lolos

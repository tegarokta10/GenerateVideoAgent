# Rencana Adegan — kata-jadi-wajah-natty

Sumber: `TegarVideo/musik-lirik/VideoSoryy/naskah.md` + `karakteristik.md`. Tanpa VO, jadi waktu diambil dari **titik perubahan lagu** (bedah rea-video), bukan dari transkrip.
Panduan ketukan: `audio/panduan-ketukan.wav` (musik dari template, **dibisukan saat ekspor**; lagu asli ditambahkan lewat TikTok/IG).

## Dunia & kamera
- **Dunia** = mozaik 1080x1130. Foto Natty diskalakan ×0,831 (lebar 1080) dan diletakkan mulai Y 80.
- Titik wajah (koordinat dunia): **dahi** (515, 329) · **kacamata** (274, 512) · **mata** (582, 433) · **bros** (790, 458) · **senyum** (532, 662).
- **Kata pahlawan** "terima kasih" selalu di dahi (515, 329), baik saat kata-kata tersebar maupun saat membentuk wajah. Kata inilah yang di-zoom di awal dan akhir, jadi videonya bisa **loop**.
- Kamera (tempo sedang, halus): zoom 3,2 di dahi → mundur ke 1,0 → diam selama kursor berkeliling → dorong pelan 1,12 → kembali zoom 3,2 di dahi.
- Baris POV, panel kode, HUD, dan footer berada **di luar kamera** (tidak ikut bergerak).

## Tabel adegan
| Detik (frame) | Pemicu (lagu) | Animasi | Kamera & gerak | Teks layar |
|---|---|---|---|---|
| 0,00 (0) | awal | 9.000 kata **tersebar** di langit; kata pahlawan emas berdenyut tiap ketukan (±11 frame) | Zoom 3,2 di dahi, diam | Kode baris 1 diketik |
| 2,00 (60) | frasa 2 | Kata tetap tersebar, bergetar halus | **Mundur** 60→123: zoom 3,2 → 1,0, tengah ke (540, 565) | Miring: *setiap kata, bahasa yang berbeda…* · baris 2–3 |
| 4,10 (123) | ketukan berhenti | Semua kata **diam satu ketukan** | Diam | — |
| 4,10–4,60 (123–138) | ketukan | Gelombang 1: kata area **kerudung** terbang ke tempatnya (`spring`) | Diam | Baris 4: `kata.menjadi(fotoNatty)` |
| 4,60–5,17 (138–155) | ketukan | Gelombang 2: **kacamata & alis** | Diam | — |
| 5,17–6,20 (155–186) | ketukan | Gelombang 3: **mata, hidung, senyum** dan sisanya | Diam | Miring: *…dan semuanya untuk satu orang.* · baris 4 jadi `.hitamPutih()` |
| 6,20–7,67 (186–230) | — | Wajah utuh, kata "bernapas" (getar ±1 px) | Diam | Miring memudar |
| 7,67 (230) | perubahan | Kursor ungu terbang ke **kacamata** → kata di radius 40 px jadi emas → mekar (8 garis cahaya) → label | Diam | Label **JAWA · matur nuwun** · baris 5 |
| 9,10 (273) | ketukan | Kursor ke **mata** → mekar | Diam | **JEPANG · ありがとう** |
| 10,50 (315) | ketukan | Kursor ke **bros** → mekar | Diam | **SUNDA · hatur nuhun** |
| 11,90 (357) | ketukan | Kursor ke **senyum** → mekar paling besar | Diam | **PRANCIS · merci** |
| 13,20 (396) | perubahan | Bar kemajuan terisi 4 bagian ✓ | Diam | Baris 6: `titik.nyala().mekar().melayang()` |
| 14,07 (422) | perubahan | 4 titik emas **naik pelan seperti lampion** dengan jejak cahaya | **Dorong** 422→513: zoom 1,0 → 1,12 ke (540, 500) | — |
| 17,10 (513) | perubahan | Wajah meredup 40%; kata emas menyusun kalimat di bawah dagu | Diam | ***terima kasih, Natty*** · baris 7 |
| 17,93 (538) | ketukan | Kalimat bersinar; kembang api kecil di 4 titik sekaligus | Diam | (tetap) |
| 20,43 (613) | perubahan | Kalimat larut; semua kata **kembali ke posisi tersebar** | **Maju** 613→700: zoom 1,12 → 3,2 ke dahi | Baris 8: `kamera.maju(...)` |
| 23,33–24,00 (700–720) | akhir | Sama persis dengan frame 0 (tersebar, kata pahlawan berdenyut) | Diam 20 frame | Panel dikosongkan → loop ke baris 1 |

## Lapisan tetap (di luar kamera)
| Lapisan | Y | Isi |
|---|---|---|
| HUD | 40–110 | `terimakasih_2026.ts · 9.000 kata · 50+ bahasa`, jam berjalan `00:xx` (tabular-nums) |
| Baris POV | 1160–1260 | `POV: makasih yang nggak terucap…` / `jadi kutulis 9.000 kali 🥹` |
| Panel kode | 1290–1600 | Editor `terimakasih_2026.ts`, 3 lampu jendela (ungu, emas, krem), nomor baris, baris aktif disorot |
| Footer | 1630–1680 | `TV. · TERIMA KASIH DALAM 50+ BAHASA · DIBUAT DENGAN KODE` |

## Teknik
- **Canvas 2D** satu kanvas 1080x1130. Kisi kata dibuat sekali (`useMemo`): sampel kecerahan foto (abu-abu, kontras naik) → 9.000 kata. Ukuran kata 10–34 px sesuai terang, warna krem dengan alfa sesuai terang.
- Foto dibaca dengan `delayRender` + `Image` → kanvas tersembunyi → data piksel.
- Posisi tersebar dari `random("sebar-" + i)`; posisi wajah dari kisi. Perpindahan pakai `spring()` per gelombang + jeda acak 0–8 frame.
- Font Noto per aksara dimuat dengan `@remotion/google-fonts`.
- Audio panduan **hanya diputar di Studio** (`getRemotionEnvironment().isStudio`); saat render tidak ikut, jadi hasil ekspor otomatis tanpa musik.

## Cek dari kode (tanpa render)
- [ ] Kata pahlawan di frame 0 dan 719 sama → loop mulus
- [ ] Label & kursor tidak melewati X 940 (bros di X 790 → label diletakkan **di kiri** titik)
- [ ] `npx tsc --noEmit` lolos

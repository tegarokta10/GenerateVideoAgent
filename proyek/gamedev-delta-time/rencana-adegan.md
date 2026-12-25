# Rencana Adegan — gamedev-delta-time

Sumber waktu: `vo-transkrip.json` (51,2 dtk = **1537 frame**) + kartu penutup 2,5 dtk → **1612 frame (53,7 dtk)**.
Naskah: `naskah.md` v2.1 · Gaya: `karakteristik.md` (blueprint versi Tegar) + **ciri khas Tegar** (sama seperti Coyote Time).
Seri: **Jurnal Belajar Video AI · hal. 9** (lanjutan Coyote Time hal. 8).
Waktu di kode dihitung **otomatis dari transkrip** (seperti Coyote Time), jadi aman bila VO diganti.

## Dunia & kamera
- **Satu lembar cetak biru raksasa** (1080 × ±4600 px), kamera **aktif menyusuri dari atas ke bawah**: 7 "stasiun" gambar.
  Kamera diam selama aksi, pindah di pergantian kalimat (20 frame, `inOut(cubic)`), sedikit zoom (0,95–1,1).
- Garis digambar bertahap: garis tengah → kontur → detail → arsiran → ukuran → label. **Potong keras di ketukan, tanpa dissolve.**
- Warna: biru tua #18336B + garis putih kebiruan; **ungu muda #B9A6FF hanya untuk Δt & rumus**; **merah hanya sekali: stempel PATCH**.
- Grid tipis + **kotak judul gambar** kecil (B612) di tiap stasiun: `GBR. 0N — <judul> · SKALA 1:1 · TV.`
- Caption: kotak **"CATATAN"** berbingkai garis ganda putih di Y ±1260–1480, teks ditulis kiri→kanan, kata kunci ungu muda.

## Ciri khas Tegar (lapisan tetap, di luar kamera)
- **AI Tegar** set GTA (lip-sync per kata, pose sama) di stasiun 1 dan 7 + **pose keren** di kartu penutup.
- **Tegar pixel** (Bullet Pooling) sebagai tokoh yang berlari di semua gambar ukur.
- **Badge hook pink** "PC kencang = lari cepat?" + label seri (0–5,8 dtk). *Pengecualian warna gaya blueprint, demi ciri khas.*
- Wordmark **TV.** (Poppins 800, Y 62–150), kata kunci melompat + garis stabilo ungu muda, **percikan bintang** kecil, kartu penutup.
- Efek suara ElevenLabs (garis digambar, stempel, koin/ding) + musik CC0 chiptune.

## Tabel adegan
| Detik (frame) | Kata pemicu | Animasi | Kamera & gerak | Teks layar |
|---|---|---|---|---|
| **ST 1 — HOOK** | | | | |
| 0,0 (0) | "PC" | Dua monitor sketsa tergambar cepat (8 f), keduanya memutar **gameplay Meowtroblast** | Diam di ST1, zoom 1,0 | Badge pink + label seri |
| 1,6 (49) | "kencang." | Penghitung di monitor: kiri **60 FPS**, kanan **120 FPS** (angka naik cepat) | Diam | `60 FPS` · `120 FPS` |
| 3,5 (106) | "lari" | Di bawah monitor: **dua Tegar pixel lari berdampingan** di lintasan bergaris ukur | Diam | — |
| 4,5 (135) | "cepat?" | Keduanya sampai garis finish **bersamaan** → "!?" | Diam | `!?` |
| **ST 2 — JUDUL** | | | | |
| 5,8 (174) | "Jawabannya," | — | **Turun ke ST2** (174–194) | — |
| 6,8 (205) | "delta" | Simbol **Δt** besar (ungu muda) digambar, panah anotasi | Diam | `Δt = waktu antar-frame` |
| **ST 3 — FRAME & FPS** | | | | |
| 8,3 (250) | "menggambar" | 6 lembar frame (diambil dari klip Meowtroblast 1 dtk) muncul berjajar seperti buku gambar, satu per satu | **Turun ke ST3** (240–260) | — |
| 12,4 (372) | "frame." | Satu lembar diangkat & diberi label "1 frame" + garis ukur | Diam | `1 frame` |
| 14,4 (431) | "FPS." | Penghitung "frame per detik" naik 1 → 60 di atas tumpukan | Diam | `FPS = frames per second` |
| **ST 4 — MASALAH** | | | | |
| 15,6 (469) | "Misalnya," | Penggaris panjang tergambar (skala langkah) | **Turun ke ST4** (460–480) | — |
| 18,2 (545) | "lima" | Tegar pixel melangkah **5 kotak per frame** (lompatan diskret, ditandai titik) | Diam | `5 langkah × 60 = 300` |
| 19,5 (584) | "120" | Baris kedua: Tegar pixel 120 FPS melesat **2× lebih jauh**, keluar ujung penggaris | Geser kanan sedikit mengikuti | `5 × 120 = 600 → 2×` |
| **ST 5 — CONTOH NYATA** | | | | |
| 23,8 (715) | "sungguhan." | Kartu berita blueprint dibentangkan (teks saja, tanpa logo) | **Turun ke ST5** (705–725) | `Dark Souls II · 2014–2015` |
| 24,9–28,5 (746–854) | "Dark", "60", "rusak." | Pedang sketsa orisinal di dua kolom: bar daya tahan 30 FPS turun pelan, **60 FPS turun 2× lebih cepat** | Diam | `30 FPS` · `60 FPS` |
| 28,8 (865) | "Kerusakannya" | Pedang 60 FPS **retak** (garis patah) | Diam | sumber kecil: VideoGamer · Softpedia |
| 32,9 (988) | "patch." | **Stempel merah "PATCH"** menghantam kartu (satu-satunya merah) + efek stempel | Getar kecil 4 f | sumber kecil: PC Gamer |
| **ST 6 — SOLUSI** | | | | |
| 33,7 (1012) | "Solusinya" | — | **Turun ke ST6** (1002–1022) | — |
| 35,1 (1054) | "dikali" | Rumus digambar ungu muda: **jarak = kecepatan × Δt** | Diam | rumus |
| 37,2 (1116) | "cepat," | Baris 120 FPS: banyak langkah kecil di penggaris | Diam | `Δt = 1/120 dtk` |
| 39,3 (1178) | "lambat," | Baris 60 FPS: lebih sedikit langkah, tapi besar | Diam | `Δt = 1/60 dtk` |
| 41,1 (1232) | "Hasilnya" | Kedua baris sampai **titik yang sama** | Diam | — |
| 42,8 (1285) | "sama" | Garis ukur sama panjang + **cap ✓** + bintang | Diam | `sama jauh ✓` |
| **ST 7 — KENDALA** | | | | |
| 43,8 (1313) | "Tapi" | Monitor ketiga: gameplay Meowtroblast **diputar 15 FPS** (frame ditahan) | **Turun ke ST7** (1305–1325) | `15 FPS` |
| 45,1 (1352) | "menambah" | Penghitung 15 tidak naik meski ditekan tombol "+Δt" | Diam | — |
| 46,8 (1403) | "PC", "lemah," | Tegar pixel tetap sampai finish tepat waktu, tapi **putus-putus** (pose sedikit, jarak besar) | Diam | `tetap sampai, tapi patah-patah` |
| 50,1 (1502) | "berapa" | Kotak komentar blueprint: "Tulis di komentar ↓" | Diam | ajakan |
| **KARTU PENUTUP** (1537–1612) | — | Kalimat inti: **"Frame boleh beda, waktunya harus sama."** + TV. + pill "Tegar Virdan" + label seri + AI Tegar pose keren + kredit kecil | Potong keras | — |

## Aset
| Aset | Sumber |
|---|---|
| `aset/meowtroblast-gameplay.mp4` | Game Meowtroblast milik Tegar |
| AI Tegar set GTA, Tegar pixel | Milik Tegar (disalin dari `gamedev-coyote-time/aset/karakter/`) |
| Pedang, monitor, penggaris, kartu berita | Digambar di kode (sketsa orisinal) |
| Efek suara | ElevenLabs (paket gratis: kredit wajib, non-komersial) |
| Musik | CC0 Juhani Junkala (OpenGameArt) |

## Cek
- [ ] Tidak ada teks penting di X > 920 atau di bawah Y 1500 (kecuali kotak CATATAN)
- [ ] Merah hanya untuk stempel PATCH
- [ ] Tidak ada gambar/logo Dark Souls (hanya nama + sumber)
- [ ] `npx tsc --noEmit` lolos

# Naskah v2 — "Kata Jadi Wajah: I'm Sorry, Natty"

> v2 (24 Des 2026), berdasarkan masukan pengguna: tema **sorry**, **semua teks di layar bahasa Inggris** (hanya lagunya berbahasa Indonesia),
> wajah harus lebih jelas, dan saat zoom terbaca kalimat maaf. Lagu diganti ke Pamungkas.

- **ID:** `kata-jadi-wajah-natty` · kode `remotion/src/videos/musik-lirik/kata-jadi-wajah-natty/` · aset `proyek/musik-lirik/kata-jadi-wajah-natty/`
- **Durasi:** 24,0 dtk = 720 frame @30 fps, 1080x1920, 1 shot tanpa potongan, loop
- **Lagu:** Pamungkas — *Berapa Kali Kita Akan Saling Memaafkan*, potongan **58,0–82,0 dtk** (reff pertama). Tempo ±94 BPM;
  ketukan `t = 0,62 + k × 0,6385` dtk. Masuk/keluar lagu dihaluskan 8 / 24 frame.
- **Foto:** Natty (izin sudah ada) · **Tanpa VO.**

## Babak
| # | Babak | Detik | Isi |
|---|---|---|---|
| 1 | Pembuka | 0–5,1 | Zoom dekat: "I'm sorry" emas di dahi, sekelilingnya kalimat maaf terbaca. Saat "Oh…" di lagu, kamera mundur |
| 2 | Pengungkapan | 5,1–8,3 | Kalimat mendarat dalam 3 gelombang (kerudung → kacamata → wajah); wajah Natty terbentuk |
| 3 | Menyusuri wajah | 11,5–17,2 | Kursor ke kacamata, mata, bros, senyum; tiap titik mekar dan memunculkan satu kalimat maaf |
| 4 | Puncak | 17,9–21,7 | *I'm sorry, Natty*; cahaya titik melayang naik; kilau di ketukan |
| 5 | Penutup | 21,7–24 | Kalimat kembali tersebar, kamera masuk lagi ke "I'm sorry" → loop |

## Detail (frame = ketukan)
| Frame | Kejadian | Teks layar | Panel kode |
|---|---|---|---|
| 0 | Zoom 3,2 di dahi, "I'm sorry" berdenyut tiap ketukan | — | `// typed "sorry" until it looked like you` |
| 50 | — | — | `const lines = apologies(<jumlah>)` |
| 95 (k4) | Kamera mundur ke seluruh mozaik (selesai frame 153) | *every line, another way to say sorry…* | `camera.pullBack(from: "I'm sorry")` |
| 153 / 191 / 229 (k7/9/11) | Gelombang 1 kerudung · 2 kacamata · 3 wajah; lapisan foto tipis muncul | *…and every one of them is for you.* (239–338) | `lines.arrangeInto(photo)` + `.grayscale()` |
| 344 (k17) | Kursor masuk | — | `cursor.visit(glasses, eyes, brooch, smile)` |
| 363 (k18) | Kacamata mekar | **GLASSES** · sorry I didn't see it sooner | — |
| 402 (k20) | Mata mekar | **EYES** · sorry for every tear | — |
| 440 (k22) | Bros mekar | **BROOCH** · sorry for the little things | — |
| 478 (k24) | Senyum mekar | **SMILE** · sorry I ever made it fade | — |
| 517 (k26) | Bar ✓, cahaya mulai melayang naik | — | `spot.glow().bloom().drift()` |
| 536 (k27) | Wajah meredup, kalimat puncak, kamera dorong 1,12 | ***I'm sorry, Natty*** | `whisper("I'm sorry, Natty")` |
| 574 (k29) | Kilau di 4 titik | — | — |
| 651 (k33) | Kalimat larut, semua kalimat kembali tersebar, kamera maju ke dahi (sampai 705) | — | `camera.pushIn(to: "I'm sorry") // loop` |
| 705–720 | Diam = frame 0 | — | panel dikosongkan (690) |

**Lapisan tetap:** HUD `sorry_natty.ts · <jumlah> apologies · 1 person` · POV `POV: some sorrys never leave your mouth…` / `so I typed it <jumlah> times 🥺`
· Footer `TV. · ONE APOLOGY, WRITTEN IN CODE`. `<jumlah>` dihitung otomatis dari kalimat yang benar-benar ada di layar.

## Teknik wajah (v2)
Kalimat disusun **rapat per baris** (Noto Serif tebal 10 px, baris 10 px). Huruf yang mendarat menjadi "jendela" yang memperlihatkan
nada foto (kontras lokal + gamma), ditambah lapisan foto **12%** di sela huruf. Diuji dengan simulasi: kacamata, mata, dan senyum terbaca.

## Kalimat maaf (mozaik)
I'm sorry · sorry · I'm so sorry · forgive me · please forgive me · I was wrong · my fault · I didn't mean it · sorry for everything ·
it was me · I should have listened · sorry for the silence · sorry for the words · let me make it right · I'm still sorry · sorry, again ·
can we start over? · I'm sorry, really

## ⚠️ Hak lagu
Lagu Pamungkas dimasukkan langsung atas permintaan pengguna. Hak cipta milik pemiliknya; video bisa dibisukan atau diklaim di platform.
Cantumkan di deskripsi: `🎵 Pamungkas — Berapa Kali Kita Akan Saling Memaafkan`. Kalau dibisukan, unggah ulang tanpa audio lalu pilih lagu yang sama dari pustaka TikTok/IG.

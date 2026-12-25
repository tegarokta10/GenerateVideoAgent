# Rencana Adegan — musik-tren-akhir-tahun ("Late Night Drive: Pulang")

Sumber waktu: `vo.mp3` (potongan lagu 35,4 dtk) + `lirik-potongan.json`. Tempo ±69,8 BPM → **ketukan tiap ±25,8 frame**,
ketukan pertama di frame **21** (21, 47, 73, 99, 124, 150, 176, 202, 228, 253, …). Semua kejadian jatuh di ketukan.
Durasi video: **1100 frame (36,7 dtk)** = lagu + 1,3 dtk ekor senyap untuk kalimat penutup.
Gaya: `karakteristik.md` ("Kaca Mobil Malam") · Seri: **Jurnal Belajar Video AI · hal. 10** (asumsi, bisa diganti).

## Dunia & kamera
- **Satu kabin mobil** digambar di kode (2D berlapis, SVG + CSS): kaca depan (atas), dasbor & jam (tengah), siluet Tegar di kursi kemudi (kiri),
  HP di kursi samping (kanan bawah). Dunia luar di balik kaca: jalan, marka, lampu jalan, kota jauh — bergerak paralaks.
- Kamera **diam** di kabin dengan **goyang jalan** halus (sin ±3 px). Satu gerakan besar: frame 847 kamera **geser ke jendela samping** (zoom 1,0→1,35).
- Hujan: tetes di kaca (deterministik, `random(seed)`), wiper menyapu tiap 2 ketukan sampai reff.
- Lirik = **pantulan di kaca** (Fraunces italic, putih 85%, blur 0,6 px, ikut goyang), maks 2 baris di Y 1180–1480. Lirik setelah 34,0 dtk tidak ditampilkan (bait baru).

## Tabel adegan
| Frame (dtk) | Ketukan/pemicu | Animasi | Kamera & gerak | Teks layar |
|---|---|---|---|---|
| **BABAK 1 — Pulang lembur** (0–186) | | | | |
| 0 | awal | Kabin gelap muncul, hujan di kaca, lampu dasbor teal redup | Diam + goyang | Label seri kecil + TV. |
| 21, 73, 124, 176 | tiap 2 ketukan | **Wiper menyapu** → tetes hujan tersapu, muncul lagi | — | — |
| 47 | ketukan | **Jam dasbor 01:12** menyala (7-segmen teal) | — | `01:12` |
| 73–170 | ketukan | Kartu monolog (Caveat) menempel di sudut kaca | — | *"lembur lagi."* |
| 99, 124, 150, 176 | tiap ketukan | **Lampu jalan oranye lewat** dari depan ke belakang (cahaya menyapu kabin & wajah siluet) | — | — |
| 150–230 | ketukan | Kartu monolog kedua | — | *"jalan pulang terasa lebih panjang."* |
| **BABAK 2 — Pesan dari "♡"** (186–426) | | | | |
| 202 | "come back" | **HP di kursi samping menyala pink** → notifikasi *"udah pulang?"* dari **"♡"** | Dorong pelan ke HP 1,0→1,08 lalu kembali | notifikasi |
| 253 | ketukan | **Masuk terowongan**: luar gelap, lampu terowongan jadi **garis cahaya memanjang** tiap ketukan (253–408) | — | — |
| 305 | ketukan | HP menyala lagi: *"aku kangen"* | — | notifikasi |
| 357 | ketukan | HP menyala lagi: *"angkat dong"* — siluet melirik, tangan tetap di setir | — | notifikasi |
| **BABAK 3 — Persimpangan** (426–616) | | | | |
| 426 | baris baru | **Keluar terowongan**, hujan kembali terlihat | — | — |
| 434 | ketukan | **Papan tol hijau** tergantung di atas jalan, membesar mendekat: ⬅ **EXIT: Masa Lalu 1 km** · ⬆ **Rumah** | — | papan jalan |
| 511 | ketukan | **Lampu sein kiri** berkedip di dasbor (tik-tok tiap ½ ketukan) | — | ikon sein |
| 589 | ketukan | Sein **dimatikan**; papan EXIT lewat ke kiri, mobil tetap lurus | — | — |
| **BABAK 4 — Lega (reff)** (616–1005) | | | | |
| 616 | "tell me…" | **Hujan berhenti**: tetes terakhir meluncur turun di kaca. Lirik **besar** terpantul di kaca | Diam | lirik besar |
| 674 | "tell me…" (2) | Kaca jernih, lampu kota jauh terlihat tajam | — | — |
| 718 | ketukan | **Jendela samping turun** (718–769) → angin: rambut siluet bergoyang, garis angin putih | — | — |
| 795 | ketukan | HP **dibalik tengkurap** (layar pink hilang) | — | *"bukan malam ini."* |
| 847 | ketukan | — | **Geser ke jendela samping** (847–872), zoom 1,35 | — |
| 872–1001 | tiap ketukan | Jalan tol kosong, kota jauh, **bintang muncul satu per satu** di tiap ketukan | Diam | — |
| 950 | ketukan | Kembali melihat dasbor kecil di tepi: jam **01:47** | Geser balik (940–960) | `01:47` |
| **BABAK 5 — Sampai rumah** (1005–1100) | | | | |
| 1005 | energi turun | Mobil melambat, **berhenti di depan rumah** (siluet rumah lewat kaca) | Diam | — |
| 1027 | ketukan | **Mesin mati**: lampu dasbor padam | — | — |
| 1053 | ketukan | **Satu lampu jendela rumah menyala** kuning hangat | — | — |
| 1053–1100 | — | Kalimat penutup ditulis di kaca berembun (seperti jari) | Diam | **"Nggak semua yang manggil harus dijawab malam ini."** · TV. · *"Lagu apa yang nemenin kamu pulang malam? 👇"* |

## Aset
| Aset | Sumber |
|---|---|
| Lagu (`vo.mp3`) | Potongan lagu pengguna (berhak cipta; tidak diunggah ke GitHub) |
| Kabin, mobil, HP, papan tol, kota, rumah | Digambar di kode (orisinal, tanpa merek) |
| Siluet Tegar | Digambar di kode (rambut belah tengah khas) |
| Efek kecil (opsional) | ElevenLabs: wiper, sein tik-tok, jendela turun, mesin mati (±16 kredit/efek, volume kecil di bawah lagu) |

## Cek
- [ ] Lirik dikoreksi pengguna di `lirik-potongan.json` (Whisper bisa salah dengar; file lokal saja)
- [ ] Tanpa logo merek mobil/aplikasi; nama kontak hanya "♡"
- [ ] Teks penting X ≤ 920, lirik Y ≤ 1500
- [ ] `npx tsc --noEmit` lolos

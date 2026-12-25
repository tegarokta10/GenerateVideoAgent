# Naskah — "PC Kencang, Lari Tetap Sama?" (Delta Time)

> v2.1 (25 Des): narasi mengikuti rekaman `vo.mp3` (51,2 dtk, jeda panjang dipangkas). Visual dipadatkan dengan gameplay Meowtroblast (milik sendiri) + kartu data bersumber.

- Topik: Delta time, alasan gerakan di game tidak ikut cepat di PC yang lebih kencang
- Tujuan: Penonton paham bahwa gerakan dihitung per detik, bukan per frame
- Penonton: Pemain game kasual dan pemula game dev
- Durasi target: ±42 detik (±105 kata)
- Gaya: blueprint (garis teknik putih di kertas biru, anotasi ukuran). Maskot Tegar versi sketsa blueprint.

| Detik (rekaman) | Label | Narasi (sesuai `vo.mp3`) | Visual (apa yang berubah → akibatnya) | Info di layar |
|---|---|---|---|---|
| 0,0–2,0 | HOOK | PC temanmu dua kali lebih kencang. | Dua monitor sketsa blueprint, keduanya memutar **gameplay Meowtroblast** (`aset/meowtroblast-gameplay.mp4`, game Tegar sendiri) | Penghitung: **60 FPS** vs **120 FPS** |
| 2,4–4,9 | HOOK | Kenapa karakternya tidak lari dua kali lebih cepat? | Dua Tegar sketsa lari berdampingan di bawah monitor, **sama cepat** → "!?" | — |
| 5,8–7,6 | JUDUL | Jawabannya, delta time. | Simbol **Δt** digambar garis teknik + panah anotasi | *Δt = waktu antar-frame* |
| 8,1–10,8 | LANGKAH 1 | Game menggambar ulang layar berkali-kali tiap detik. | Klip Meowtroblast 1 dtk dipecah jadi **6 lembar frame** yang berjajar seperti buku gambar | — |
| 11,2–12,7 | LANGKAH 1 | Tiap gambar disebut frame. | Satu lembar diangkat, diberi label "frame" | — |
| 13,2–14,8 | LANGKAH 1 | Jumlahnya per detik FPS. | Penghitung naik 1 → 60 di atas tumpukan lembar | *FPS = frames per second* |
| 15,6–18,8 | MASALAH | Misalnya, tiap frame karakter maju lima langkah. | Penggaris ukur: Tegar sketsa melangkah 5 kotak per frame | *5 langkah × 60 frame = 300* |
| 19,2–22,7 | MASALAH | Di 120 FPS, ia maju dua kali lebih jauh. | Tegar 120 FPS melesat dua kali lebih jauh lalu keluar kertas | *5 × 120 = 600 → 2× lebih jauh* |
| 23,0–24,3 | CONTOH NYATA | Ini pernah terjadi sungguhan. | Lembar blueprint dibalik → "ARSIP 2015" | — |
| 24,7–28,8 | CONTOH NYATA | Di Dark Souls 2 versi 60 FPS, senjata lebih cepat rusak. | **Kartu berita** (teks saja, tanpa logo/gambar game): pedang sketsa orisinal, bar daya tahan 30 FPS vs 60 FPS — yang 60 turun lebih cepat | *Dark Souls II · PC/PS4/Xbox One 60 FPS* |
| 28,8–30,7 | CONTOH NYATA | Kerusakannya ikut FPS. | Pedang 60 FPS retak | Sumber kecil: VideoGamer, Softpedia |
| 31,3–33,3 | CONTOH NYATA | Akhirnya diperbaiki lewat patch. | Stempel merah **PATCH** menghantam kartu (satu-satunya merah) | Sumber kecil: PC Gamer |
| 33,7–36,6 | SOLUSI | Solusinya gerakan dikali waktu antar frame. | Rumus digambar: **jarak = kecepatan × Δt** | — |
| 36,9–38,5 | SOLUSI | Frame cepat, langkah kecil. | 120 FPS: banyak langkah kecil di penggaris | *Δt = 1/120 dtk* |
| 39,0–40,5 | SOLUSI | Frame lambat, langkah besar. | 60 FPS: lebih sedikit langkah, tapi besar | *Δt = 1/60 dtk* |
| 41,1–43,6 | HASIL | Hasilnya satu detik tetap sama jauh. | Dua garis ukur sejajar sama panjang, cap ✓ | — |
| 43,8–45,9 | KENDALA | Tapi delta time tidak menambah FPS. | Monitor ketiga: gameplay Meowtroblast **diputar 15 FPS** (frame ditahan) | Penghitung **15 FPS** |
| 46,6–48,7 | KENDALA | Di PC lemah, game tetap patah-patah. | Karakter tetap sampai tujuan tepat waktu, tapi geraknya putus-putus | — |
| 49,1–50,6 | AJAKAN | Kamu main di berapa FPS? | Kotak komentar blueprint: "Tulis di komentar ↓" | — |

Jumlah kata narasi: ±106. (v2: 5 perbaikan review langkah 3 diterapkan) Setiap kalimat ≤ 64 karakter.

## Sumber gambar & video
| File | Dipakai | Asal | Hak pakai |
|---|---|---|---|
| `aset/meowtroblast-gameplay.mp4` | Hook, frame, 15 FPS | Rekaman game Meowtroblast milik Tegar | Milik sendiri |
| Dark Souls 2 | — | **Tidak memakai gambar/cuplikan** (tidak ada izin pakai yang jelas). Hanya kartu teks + pedang sketsa orisinal | Nama game disebut, sumber berita dicantumkan |

## Sumber fakta
| Klaim | Sumber |
|---|---|
| Dark Souls 2: daya tahan senjata terikat frame rate, versi 60 FPS lebih cepat rusak | Softpedia: https://games.softpedia.com/blog/Dark-Souls-2-Scholar-of-the-First-Sin-Will-Finally-Get-the-Weapon-Durability-Loss-Bug-Fixed-478869.shtml · VideoGamer: https://www.videogamer.com/news/dark-souls-2s-weapon-durability-bug-tied-to-60fps-frame-rate-to-be-fixed-in-upcoming-patch |
| Bug itu diperbaiki lewat patch | PC Gamer: https://www.pcgamer.com/dark-souls-2-weapon-durability-patch-has-arrived |
| "Maju 5 langkah per frame → 2x lebih jauh di 120 FPS" | Hitungan contoh (5 × 120 = 2 × 5 × 60), bukan data game nyata |

## Catatan
- Nama game diucapkan saja, tanpa logo atau cuplikan. Pedangnya sketsa orisinal.
- **Perlu konfirmasi Anda:** apakah Meowtroblast memakai delta time? Kalau ya, kalimat "Di game saya, Meowtroblast, gerakannya juga dikali delta time." bisa ditambahkan sebelum AJAKAN (+3 dtk).

# Naskah — "PC Kencang, Lari Tetap Sama?" (Delta Time)

- Topik: Delta time, alasan gerakan di game tidak ikut cepat di PC yang lebih kencang
- Tujuan: Penonton paham bahwa gerakan dihitung per detik, bukan per frame
- Penonton: Pemain game kasual dan pemula game dev
- Durasi target: ±42 detik (±105 kata)
- Gaya: blueprint (garis teknik putih di kertas biru, anotasi ukuran). Maskot Tegar versi sketsa blueprint.

| Detik | Label | Narasi | Visual |
|-------|-------|--------|--------|
| 0–6 | HOOK | PC temanmu dua kali lebih kencang. Kenapa karakternya tidak lari dua kali lebih cepat? | Dua monitor sketsa: "60 FPS" dan "120 FPS". Dua Tegar sketsa lari berdampingan **sama cepat** → tanda "!?" |
| 6–9 | JUDUL | Jawabannya: delta time. | Simbol besar **Δt** digambar garis teknik, panah anotasi menunjuk "waktu antar-frame" |
| 9–15 | LANGKAH 1 | Game menggambar layar berkali-kali tiap detik. Itulah FPS. | Lembar-lembar frame terbuka seperti buku gambar bergerak → penghitung naik 1…60 |
| 15–22 | MASALAH | Misalnya, tiap frame karakter maju lima langkah. Di 120 FPS, ia maju dua kali lebih jauh. | Penggaris ukur di bawah: Tegar 120 FPS melesat **dua kali lebih jauh** lalu keluar dari kertas |
| 22–31 | KENDALA | Ini pernah terjadi sungguhan. Di Dark Souls 2 versi 60 FPS, senjata lebih cepat rusak. Daya tahannya terikat FPS, lalu diperbaiki lewat patch. | Pedang sketsa di dua kolom: sisi 60 FPS retak lebih cepat dari sisi 30 FPS → stempel "PATCH" menghantam kertas |
| 31–38 | HASIL | Solusinya: gerakan dikali waktu antar-frame. Frame cepat, langkah kecil. Frame lambat, langkah besar. | Rumus terbentuk: **jarak = kecepatan × Δt** → langkah Tegar 120 FPS mengecil, langkah 60 FPS membesar |
| 38–42 | AJAKAN | Hasilnya, satu detik tetap sama jauh. Kamu main di berapa FPS? | Dua garis ukur sejajar, panjangnya sama, cap ✓ → kotak komentar blueprint: "Tulis di komentar ↓" |

Jumlah kata narasi: ±100. Setiap kalimat ≤ 64 karakter.

## Sumber fakta
| Klaim | Sumber |
|---|---|
| Dark Souls 2: daya tahan senjata terikat frame rate, versi 60 FPS lebih cepat rusak | Softpedia: https://games.softpedia.com/blog/Dark-Souls-2-Scholar-of-the-First-Sin-Will-Finally-Get-the-Weapon-Durability-Loss-Bug-Fixed-478869.shtml · VideoGamer: https://www.videogamer.com/news/dark-souls-2s-weapon-durability-bug-tied-to-60fps-frame-rate-to-be-fixed-in-upcoming-patch |
| Bug itu diperbaiki lewat patch | PC Gamer: https://www.pcgamer.com/dark-souls-2-weapon-durability-patch-has-arrived |
| "Maju 5 langkah per frame → 2x lebih jauh di 120 FPS" | Hitungan contoh (5 × 120 = 2 × 5 × 60), bukan data game nyata |

## Catatan
- Nama game diucapkan saja, tanpa logo atau cuplikan. Pedangnya sketsa orisinal.
- **Perlu konfirmasi Anda:** apakah Meowtroblast memakai delta time? Kalau ya, kalimat "Di game saya, Meowtroblast, gerakannya juga dikali delta time." bisa ditambahkan sebelum AJAKAN (+3 dtk).

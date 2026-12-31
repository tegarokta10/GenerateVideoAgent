# Template narasi "aku" — Hitung Mundur Ngelag (Google AI Studio)

Naskah: `TegarVideo/cerita-suka-suka/NaskahHitungMundurNgelag.md` (v2). Dialog tokoh dibuat terpisah lewat ElevenLabs (`suara-tokoh/dialog.json`).

## Pengaturan
- aistudio.google.com → **Generate speech**, mode **Single-speaker**, model **Gemini 3.1 Flash TTS**
- Suara **Umbriel** (sama dengan seri Cerita suka-suka)
- Simpan hasil sebagai `proyek/cerita-suka-suka/cerita-tahun-baru-ngelag/narasi-utuh.wav` → Claude memotong per kalimat & menyusun dengan dialog.

⚠️ **Jangan pakai tag `<annoyance>` dan `<slow>`** — di rekaman Coyote/Delta keduanya ikut terbaca ("Annoying", "Slow").
Tag yang aman: `<fast>`, `<amusement>`, `<interest>`, `<determination>`, `<frustration>`, `<short pause>`, `<long pause>`.

## Blok 1 — Instruksi gaya
```
Bahasa Indonesia santai, pemuda Surabaya curhat ke teman nongkrong. Nada deadpan: datar dan kalem,
lucunya dari kalimat, bukan dari nada. Tempo sedang. Ucapkan "2027" sebagai "dua ribu dua puluh tujuh".
Beri jeda pendek sebelum "Perbaikan: hari Senin tetap ada." supaya jadi punchline.
```

## Blok 2 — Teks dengan ekspresi (salin ini)
```
Malam tahun baru. <short pause> Langitnya ngelag. <long pause>
Di langit muncul tulisan. <short pause>
Mengunduh dua ribu dua puluh tujuh… sembilan puluh sembilan persen. <long pause>
<fast> Sekampung dimatikan. <short pause> Dihidupkan lagi. <long pause>
Masih sembilan puluh sembilan persen. <long pause>
<interest> Lalu muncul pesan: penyimpanan penuh. <short pause>
Hapus kenangan dua ribu dua enam? <long pause>
Ditolak. <long pause>
<determination> Aku hapus satu file saja: <short pause> jadwal begadang. <long pause>
<amusement> Langsung seratus persen. <long pause>
Lalu muncul catatan pembaruan. <long pause>
Perbaikan: hari Senin tetap ada. <long pause>
<frustration> Ya wis. <short pause> Ayo ngitung maneh.
```

## Blok 3 — Teks polos (cadangan)
```
Malam tahun baru. Langitnya ngelag.
Di langit muncul tulisan.
Mengunduh dua ribu dua puluh tujuh… sembilan puluh sembilan persen.
Sekampung dimatikan. Dihidupkan lagi.
Masih sembilan puluh sembilan persen.
Lalu muncul pesan: penyimpanan penuh.
Hapus kenangan dua ribu dua enam?
Ditolak.
Aku hapus satu file saja: jadwal begadang.
Langsung seratus persen.
Lalu muncul catatan pembaruan.
Perbaikan: hari Senin tetap ada.
Ya wis. Ayo ngitung maneh.
```

# Template VO — gamedev-coyote-time (Google AI Studio)

## Cara pakai
1. Buka Google AI Studio → **Generate speech**, mode **Single-speaker**, model **Gemini 3.1 Flash TTS**.
2. Suara **Umbriel** (sama dengan narasi seri Cerita suka-suka), cadangan Zubenelgenubi / Achird.
3. Salin **Blok 1** ke kolom instruksi gaya, lalu **Blok 2** (dengan ekspresi) ke kolom teks.
4. Dengarkan dulu. Kalau terlalu lambat atau datar, ubah satu kata di Blok 1 lalu ulangi.
5. Unduh hasilnya dan simpan sebagai `proyek/naratif-edukatif/gamedev-coyote-time/vo.wav` (atau `.mp3`).
   Setelah itu bilang ke Claude: "VO coyote time sudah ada". Claude mengubahnya ke `vo.mp3` lalu mentranskripsi.

## Blok 1 — Instruksi gaya
```
Bacakan dalam Bahasa Indonesia santai, seperti kreator yang menjelaskan ke teman.
Kalimat pertama bernada santai menantang, kalimat kedua bernada heran. Tempo sedang agak cepat.
Beri jeda pendek di setiap baris baru, jeda sedikit lebih panjang sebelum "Namanya coyote time" dan sebelum "Ada studi Anthropic".
Ucapkan "coyote time" dan "Anthropic" dengan lafal bahasa Inggris. Baca "AI" sebagai "e-ai".
Akhiri dengan nada ramah yang mengajak.
```

## Blok 2 — Teks dengan ekspresi (salin ini)
Tag di dalam `< >` mengatur ekspresi dan jeda, **tidak ikut dibacakan**. Pakai model yang mendukung tag (Gemini 3.1 Flash TTS).
```
<amusement> AI sekarang bisa bikin game dalam hitungan menit. <short pause>
<interest> Terus, buat apa aku belajar hal sekecil ini? <long pause>
<determination> Namanya coyote time. <short pause>
<amusement> Kaki sudah lewat tepi, tapi kamu masih bisa lompat sekejap. <long pause>
<annoyance> Tanpa ini, lompatan terasa curang. <short pause>
<interest> Pemain tak tahu namanya, tapi langsung merasakannya. <long pause>
<fast> AI memang bisa menulis kodenya. <short pause>
<slow> Tapi AI tidak memegang stiknya. <short pause>
<determination> Yang merasa ada yang aneh, tetap kamu. <long pause>
<interest> Ada studi Anthropic soal ini. <short pause>
<fast> Yang cuma menyuruh AI, paling sedikit paham kodenya. <short pause>
<determination> Yang terus bertanya "kenapa", tetap paham. <long pause>
<frustration> Memang, belajar lebih lambat daripada sekadar menyuruh. <short pause>
<determination> Tapi karena tahu namanya, aku bisa minta dengan tepat. <short pause>
<amusement> Tambahkan coyote time. <long pause>
<interest> Trik kecil apa lagi yang bikin game terasa enak?
```

## Blok 3 — Teks polos (cadangan)
Kalau tag ikut terbaca atau hasilnya aneh, pakai teks ini; ekspresinya diatur lewat Blok 1 saja.
```
AI sekarang bisa bikin game dalam hitungan menit.
Terus, buat apa aku belajar hal sekecil ini?
Namanya coyote time.
Kaki sudah lewat tepi, tapi kamu masih bisa lompat sekejap.
Tanpa ini, lompatan terasa curang.
Pemain tak tahu namanya, tapi langsung merasakannya.
AI memang bisa menulis kodenya.
Tapi AI tidak memegang stiknya.
Yang merasa ada yang aneh, tetap kamu.
Ada studi Anthropic soal ini.
Yang cuma menyuruh AI, paling sedikit paham kodenya.
Yang terus bertanya "kenapa", tetap paham.
Memang, belajar lebih lambat daripada sekadar menyuruh.
Tapi karena tahu namanya, aku bisa minta dengan tepat.
Tambahkan coyote time.
Trik kecil apa lagi yang bikin game terasa enak?
```

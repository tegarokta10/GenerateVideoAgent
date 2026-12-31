# Template VO v4 — gamedev-coyote-time (Google AI Studio)

> v4 (25 Des): rekam ulang SELURUH VO. Hook B dipakai. Simpan hasilnya sebagai `proyek/naratif-edukatif/gamedev-coyote-time/vo.wav` (rekaman lama tetap ada di `aset/karakter/Coyote.wav`).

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
Kalimat pertama bernada penasaran seperti bertanya ke teman, kalimat kedua bernada heran sambil tersenyum. Tempo sedang agak cepat.
Beri jeda pendek di setiap baris baru, jeda sedikit lebih panjang sebelum "Namanya coyote time" dan sebelum "Ada studi Anthropic". Jeda antarkalimat pendek saja (target total di bawah 50 detik).
Ucapkan "coyote time" dan "Anthropic" dengan lafal bahasa Inggris. Baca "AI" sebagai "e-ai".
Akhiri dengan nada ramah yang mengajak.
```

## Blok 2 — Teks dengan ekspresi (salin ini)
Tag di dalam `< >` mengatur ekspresi dan jeda, **tidak ikut dibacakan**. Model: Gemini 3.1 Flash TTS.
⚠️ Jangan pakai tag `<annoyance>` dan `<slow>`: di rekaman sebelumnya keduanya ikut terbaca ("Annoying", "Slow").
```
<interest> Kamu pernah lompat padahal kaki sudah lewat tepi? <short pause>
<amusement> Anehnya, tetap berhasil. <long pause>
<determination> Namanya coyote time. <short pause>
<interest> Lepas dari tepi, game masih memberi jeda sekejap untuk lompat. <short pause>
<determination> Tanpa ini, lompatan terasa curang. <short pause>
<interest> Pemain tak tahu namanya, tapi langsung merasakannya. <long pause>
<fast> AI bisa menulis kodenya, tapi AI tidak memegang stiknya. <short pause>
<determination> Yang merasa ada yang aneh, tetap kamu. <long pause>
<interest> Ada studi Anthropic soal ini. <short pause>
<fast> Yang cuma menyuruh AI, paling sedikit paham kodenya. <short pause>
<determination> Yang terus bertanya "kenapa", tetap paham. <short pause>
<frustration> Memang, belajar lebih lambat daripada sekadar menyuruh. <short pause>
<determination> Tapi karena tahu namanya, aku bisa minta dengan tepat. <short pause>
<amusement> Tambahkan coyote time. <short pause>
<interest> Trik kecil apa lagi yang bikin game terasa enak?
```

## Blok 3 — Teks polos (cadangan)
Kalau tag ikut terbaca atau hasilnya aneh, pakai teks ini; ekspresinya diatur lewat Blok 1 saja.
```
Kamu pernah lompat padahal kaki sudah lewat tepi?
Anehnya, tetap berhasil.
Namanya coyote time.
Lepas dari tepi, game masih memberi jeda sekejap untuk lompat.
Tanpa ini, lompatan terasa curang.
Pemain tak tahu namanya, tapi langsung merasakannya.
AI bisa menulis kodenya, tapi AI tidak memegang stiknya.
Yang merasa ada yang aneh, tetap kamu.
Ada studi Anthropic soal ini.
Yang cuma menyuruh AI, paling sedikit paham kodenya.
Yang terus bertanya "kenapa", tetap paham.
Memang, belajar lebih lambat daripada sekadar menyuruh.
Tapi karena tahu namanya, aku bisa minta dengan tepat.
Tambahkan coyote time.
Trik kecil apa lagi yang bikin game terasa enak?
```

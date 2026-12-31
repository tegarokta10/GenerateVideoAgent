# Template VO — gamedev-delta-time (Google AI Studio)

## Cara pakai
1. Buka Google AI Studio → **Generate speech**, mode **Single-speaker**, model **Gemini 3.1 Flash TTS**.
2. Suara **Umbriel**, sama dengan video coyote time.
3. Salin **Blok 1** ke kolom instruksi gaya, lalu **Blok 2** (dengan ekspresi) ke kolom teks.
4. Unduh hasilnya dan simpan sebagai `proyek/naratif-edukatif/gamedev-delta-time/vo.wav` (atau `.mp3`). Setelah itu kabari Claude.

## Blok 1 — Instruksi gaya
```
Bacakan dalam Bahasa Indonesia santai, seperti kreator yang menjelaskan ke teman.
Kalimat pertama bernada menantang, kalimat kedua bernada heran. Tempo sedang agak cepat.
Beri jeda pendek di setiap baris baru, dan jeda sedikit lebih panjang sebelum "Jawabannya: delta time".
Ucapkan "delta time", "patch", dan "Dark Souls Two" dengan lafal bahasa Inggris.
Ucapkan "FPS" sebagai "ef pe es" dan "120" sebagai "seratus dua puluh".
Akhiri dengan nada ramah yang mengajak.
```

## Blok 2 — Teks dengan ekspresi (salin ini)
Tag di dalam `< >` mengatur ekspresi dan jeda, **tidak ikut dibacakan**. Pakai model yang mendukung tag (Gemini 3.1 Flash TTS).
```
<determination> PC temanmu dua kali lebih kencang. <short pause>
<interest> Kenapa karakternya tidak lari dua kali lebih cepat? <long pause>
<amusement> Jawabannya: delta time. <long pause>
<interest> Game menggambar ulang layar berkali-kali tiap detik. <short pause>
<fast> Tiap gambar disebut frame. <short pause>
<determination> Jumlahnya per detik: FPS. <long pause>
<interest> Misalnya, tiap frame karakter maju lima langkah. <short pause>
<amusement> Di 120 FPS, ia maju dua kali lebih jauh. <long pause>
<slow> Ini pernah terjadi sungguhan. <short pause>
<annoyance> Di Dark Souls 2 versi 60 FPS, senjata lebih cepat rusak. <short pause>
<frustration> Kerusakannya ikut FPS. <short pause>
<amusement> Akhirnya diperbaiki lewat patch. <long pause>
<determination> Solusinya: gerakan dikali waktu antar-frame. <short pause>
<fast> Frame cepat, langkah kecil. <short pause>
<slow> Frame lambat, langkah besar. <short pause>
<determination> Hasilnya, satu detik tetap sama jauh. <long pause>
<frustration> Tapi delta time tidak menambah FPS. <short pause>
<annoyance> Di PC lemah, game tetap patah-patah. <long pause>
<interest> Kamu main di berapa FPS?
```

## Blok 3 — Teks polos (cadangan)
Kalau tag ikut terbaca atau hasilnya aneh, pakai teks ini; ekspresinya diatur lewat Blok 1 saja.
```
PC temanmu dua kali lebih kencang.
Kenapa karakternya tidak lari dua kali lebih cepat?
Jawabannya: delta time.
Game menggambar ulang layar berkali-kali tiap detik.
Tiap gambar disebut frame.
Jumlahnya per detik: FPS.
Misalnya, tiap frame karakter maju lima langkah.
Di 120 FPS, ia maju dua kali lebih jauh.
Ini pernah terjadi sungguhan.
Di Dark Souls 2 versi 60 FPS, senjata lebih cepat rusak.
Kerusakannya ikut FPS.
Akhirnya diperbaiki lewat patch.
Solusinya: gerakan dikali waktu antar-frame.
Frame cepat, langkah kecil.
Frame lambat, langkah besar.
Hasilnya, satu detik tetap sama jauh.
Tapi delta time tidak menambah FPS.
Di PC lemah, game tetap patah-patah.
Kamu main di berapa FPS?
```

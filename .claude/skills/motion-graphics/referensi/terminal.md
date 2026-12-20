# Adegan terminal

Untuk narasi tentang perintah, instalasi, agen AI, atau otomatisasi. Boleh memakai `<WindowMock>` sebagai bingkai.

## Bentuk
```txt
~ $ npm run studio
┌ menyiapkan proyek...
◇ naskah dibaca ✓
◇ suara dicocokkan ✓
✓ siap
```
- Dimulai `~ $ ` atau nama folder + `$`. Perintah diketik huruf demi huruf, ±1 frame per huruf.
- `┌` membuka bagian, `◇` baris progres, `✓` di akhir baris yang selesai.
- Kursor `▊` berkedip di baris aktif (hitung dari `frame`, mis. `Math.floor(frame / 15) % 2`).
- Font monospace, hanya di dalam terminal. Baris muncul berjeda 6–12 frame; centang menyusul setelah barisnya.
- Warna dari `karakteristik.md`; satu warna aksen saja.

## Hindari
- Daftar kotak centang, emoji, kartu, atau pil status di dalam terminal.
- Log padat yang tidak terbaca sebagai hiasan. Cukup 3–6 baris, ≥ 44 px di layar.
- Hasil karangan ("semua tes lolos") yang tidak disebut di narasi.

## Gerak
- Masuk dengan perspektif: `perspective(1600px) rotateX(20deg) rotateY(-6deg)` menuju hampir datar, lalu diam.
- Perintah → status → hasil. Hasil boleh keluar dari terminal menjadi objek lain di dunia yang sama.
- Akhiri dengan diam 20–30 frame.

---
name: lirik-kartu-cerita
description: Gaya video lirik 1080x1920 yang bercerita lewat kartu antarmuka 3D, satu pemandu cahaya yang terbang dari adegan ke adegan, dan pergantian suasana terang-gelap mengikuti emosi lagu. Pakai saat pengguna ingin lyric video, video musik, atau motion lirik yang emosional dan punya alur cerita.
---

# Lirik Kartu Cerita (skill pendukung)

Gaya video lirik: **setiap baris lirik menjadi satu benda yang bisa "dipakai"** (alarm, meteran, pesan, pemutar musik),
dan **satu cahaya kecil** menuntun mata dari awal sampai akhir. Cocok untuk lagu pelan sampai sedang yang emosional.
Untuk lagu cepat/rap, gaya tipografi poster lebih pas.

Dipakai bersama alur 7 langkah dan skill `motion-graphics`. Kalau bentrok: `AGENTS.md` → `karakteristik.md` → skill ini.
Warna dan font selalu dari `karakteristik.md`; yang ditiru dari gaya ini adalah **cara bercerita dan bergeraknya**, bukan isi atau warnanya.

## Ciri gaya (dari pengamatan video referensi, 78 dtk, 12 adegan)
| Unsur | Yang terlihat |
|---|---|
| Tempo adegan | 1 baris lirik = 1 adegan, 3–12 dtk (rata-rata ±6,5 dtk) |
| Dunia | Latar polos, hampir kosong; satu kartu besar di tengah |
| Kartu | Sudut bulat, bayangan lantai lembut, miring dalam ruang 3D, kemiringan terus berubah pelan |
| Isi kartu | Muncul bertahap: wadah → angka besar → label → kotak isi → tombol |
| Pemandu | Satu makhluk cahaya dengan ekor partikel; selalu ada, hinggap di hal yang harus dilihat |
| Suasana | Latar berganti total saat emosi berganti (putih ↔ hitam ↔ merah) |
| Teks | Kalimat dua bobot: kata biasa tipis/abu, kata kunci tebal/berwarna; diketik dengan kursor atau naik per kata |
| Kerangka | Judul kecil di kiri atas, waktu di kanan atas, baris lirik utuh di bawah; tidak ikut kamera |
| Penutup | Kartu-kartu lama kembali sebagai kenangan kecil di tepi, kalimat terakhir di tengah |

## Metafora: lirik → benda
Cari benda yang **bisa berubah keadaan**, lalu biarkan perubahannya menceritakan baris itu.
| Makna lirik | Benda | Perubahan |
|---|---|---|
| Janji, waktu | Alarm, jam balik, kalender | Angka berganti, halaman jatuh |
| Tumbuh, usaha | Meteran, cincin kemajuan | Naik sampai batas atau melewatinya |
| Kenangan | Panggilan video, album, pemutar musik | Terbuka, berputar, dijalankan mundur |
| Terluka | Kartu pesan | Retak lalu terbelah |
| Dua perasaan | Dua piringan, gelombang dua warna | Saling mengalir |
Angka di kartu hanya ilustrasi cerita; jangan tampak seperti data nyata.

## Pemandu cahaya
- Orisinal dan punya **arti dalam cerita** (seseorang, harapan, ingatan), bukan hiasan.
- Posisi dari titik kunci yang dilalui kurva halus + goyangan kecil dari `sin(frame)`; ekor = posisi beberapa frame sebelumnya.
- Tiba di objek 4–8 frame **sebelum** objek itu berubah, sehingga terasa menjadi pemicunya.
- Di antara dua adegan, pemandu tetap terlihat saat dunia berganti. Inilah perekat seluruh video.

## Gerak
- Kartu: `perspective(1400px)` + `rotateX/rotateY/rotateZ` kecil (±4–14°), bergeser pelan sepanjang adegan.
- Kamera: mendekat saat kata kunci, mundur saat kartu lengkap, miring atau melesat untuk pindah.
- Masuk: wadah dulu, isi menyusul berjeda 4–8 frame.

### Transisi (jangan pakai yang sama dua kali berturut-turut)
1. **Larut fokus:** adegan lama buram, adegan baru tajam di tempat yang sama.
2. **Melesat:** kamera menyapu ke samping, kartu keluar, pemandu tertinggal di ruang kosong.
3. **Tembus:** zoom masuk ke objek sampai memenuhi layar.
4. **Balik suasana:** potong keras ke latar lain tepat di kata kunci.
5. **Pecah:** kartu retak, kepingannya terbang keluar.

## Langkah kerja (menyesuaikan alur 7 langkah)
1. **Audio dulu.** Salin lagu ke `proyek/<kategori>/<nama>/vo.mp3`, transkripsi dengan bahasa lagunya (`python scripts/transkripsi.py ... en`).
   Vokal yang ditarik panjang sering salah; koreksi bersama pengguna. Whisper bisa mengarang kalimat di bagian instrumental
   ("Thank you", "Thanks for watching"): hapus. Minta pengguna mencocokkan dengan lirik resmi.
2. **Ukur lagunya:** bagian instrumental, puncak, hening. Klimaks visual ditaruh di puncak, bukan ditebak.
3. **Cari pola di lagu** (kalimat berulang, jeda) dan jadikan tulang cerita.
4. **Naskah** memakai tabel: waktu lagu | frame | kata kunci | cerita | benda & gerak | pemandu | transisi.
   Durasi dan struktur hook/kendala/ajakan dari `01-naskah` tidak berlaku; strukturnya mengikuti lagu.
5. Lanjut ke `karakteristik.md`, rencana adegan, lalu produksi. Berhenti untuk persetujuan di tiap tahap.

## Teks
- Lirik berjalan di bawah: kata per kata dari `vo-transkrip.json`, maks 2 baris × ±32 karakter, **≥ 44 px**
  (teks bawah di referensi terlalu kecil untuk HP; jangan ditiru).
- Di kartu cukup 1–4 kata kunci. Label kartu boleh bercerita, tetapi bukan mengulang lirik utuh.
- Jangan menyalin lirik utuh ke `naskah.md`; rujuk waktunya di transkrip.

## Hindari
- Semua adegan berupa kartu di tengah. Paling sedikit sepertiga adegan keluar dari bentuk kartu: kartu bocor, pecah, menjadi ruang, atau hilang.
- Menggambarkan lirik terlalu harfiah tanpa menambah cerita.
- Meniru judul, tokoh, atau kalimat dari video referensi. Emoji sebagai ikon; gambar ikon sendiri.
- Lagu berhak cipta: ingatkan pengguna soal risiko klaim, cantumkan kredit, dan jangan unggah lagunya ke repo.

## Daftar cek
- [ ] Tanpa suara pun alur ceritanya terbaca.
- [ ] Pemandu punya arti dan terlihat di setiap pergantian adegan.
- [ ] Klimaks tepat di puncak lagu; bagian hening benar-benar sepi.
- [ ] Latar berganti hanya saat emosi berganti.
- [ ] Waktu kata kunci dari transkrip, selisih ≤ 3 frame.

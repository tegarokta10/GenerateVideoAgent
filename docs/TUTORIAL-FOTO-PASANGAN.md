# Bikin gambar kartun pasangan ala postingan Instagram

Hasilnya gambar 1080x1350 (4:5) untuk feed: dua dunia yang dipisah bar Instagram, lalu satu tangan menembus bar itu
untuk memberikan bunga. Bar-nya memuat akun dan judul lagu pilihanmu.

```text
+---------------------------+
|  kamar: orang A + kucing  |   sekitar 1/3 atas
|           [bunga]         |
+------------ | ------------+
|  ikon  akun  lagu  tangan |   pita hitam
+------------ / ------------+
|  orang B       lengan     |   sekitar 1/2 bawah
|  menengadah, laut, pohon  |
+---------------------------+
```

Susunannya terinspirasi ilustrasi [@salmazhrf](https://www.instagram.com/p/DhIEdi0NXA2/). Pinjam idenya saja, jangan
menjiplak gambarnya, dan cantumkan "terinspirasi dari @salmazhrf" saat memposting.

## Cara paling singkat: satu pesan

Buka proyek ini di agen AI apa pun yang bisa membaca file dan menjalankan perintah (Antigravity, Codex, Claude Code, dan lainnya), lalu kirim:

```text
Baca docs/TUTORIAL-FOTO-PASANGAN.md dan ikuti bagian "Untuk agen".
Foto saya ada di foto-saya/.
Orang di atas (penerima bunga): [ciri-ciri]
Orang di bawah (pemberi bunga): [ciri-ciri, umur, gaya rambut]
Akun: [namakamu]
Lagu: [ABBA · Super Trouper]
Foto profil: [foto-saya/avatar.png]
Jangan unggah foto saya ke layanan mana pun tanpa izin.
```

Agen tidak punya pembuat gambar? Minta agen menuliskan prompt-nya, tempel sendiri ke aplikasi pembuat gambar pilihanmu,
lalu simpan hasilnya sebagai `foto-saya/polos.png`. Langkah berikutnya tetap bisa dikerjakan agen.

## Yang perlu disiapkan

- Folder `foto-saya/` di folder utama repo. Isinya tidak ikut ke GitHub.
- Ciri tiap orang: gaya rambut atau hijab, kacamata, warna kulit, umur, baju.
- Izin dari orang yang digambar. Kedua orang harus dewasa.
- Gambar profil, sebaiknya avatar atau kartun, bukan foto asli.

---

## Untuk agen

### Aturan

1. **Privasi.** Tulis ciri orang dari foto sebagai teks. Jangan mengunggah foto atau menulis nama asli di prompt tanpa izin jelas.
   Jangan commit isi `foto-saya/` atau gambar hasilnya.
2. **Hasilnya ilustrasi**, bukan foto realistis.
3. **Satu perubahan, satu langkah.** Kalau sebagian gambar sudah disukai pengguna, jangan membuat ulang dari nol. Edit gambar terakhir.
4. Lihat sendiri setiap hasil, perbesar tangan dan wajah, baru tunjukkan ke pengguna.
5. Teks di bar dipasang dengan skrip, bukan oleh pembuat gambar, supaya ejaannya tepat.

### Langkah 1. Baca acuan

Pakai skill `skills/image-prompt-reverse/SKILL.md` (berbahasa Mandarin; sumber
[LunarXuan/image-prompt-reverse](https://github.com/LunarXuan/image-prompt-reverse), lisensi GPL-3.0). Mode yang dipakai: **pinjam komposisi**.
Jangkar visualnya:

- pita hitam kosong selebar gambar;
- satu lengan dari adegan bawah menembus pita;
- orang A bersandar di tepi atas pita, satu kaki kucing menggantung di pita;
- orang B di kiri bawah, menengadah ke arah orang A.

### Langkah 2. Buat gambar tanpa teks

Rasio 4:5. Ganti bagian dalam kurung siku, lalu kirim ke pembuat gambar:

```text
Portrait 4:5 digital illustration split into two stacked scenes by a solid flat near-black horizontal band across the full width,
from 33% to 52% of the image height. The band is completely empty: no text, no icons.

Upper scene: a candy-pink room with a white grid board, small pinned art prints, a pink desk lamp, a wooden shelf with books,
a potted plant with yellow flowers, a pale teal poster and a sunny window. [PERSON A: adult, hair or hijab, glasses, clothes]
rests folded arms on the top edge of the band, head tilted, smiling with closed happy eyes, rosy cheeks.
On the left an orange tabby cat sits with one paw hanging over the band.

Lower scene: [PERSON B: adult, age, skin tone, hairstyle, clothes] at lower left, chest up, three-quarter profile,
looking up at person A with a gentle smile. Behind: turquoise sea, light-blue sky with fluffy clouds, a leaning tree trunk at the left,
green leaves hanging just under the band.

Key element: person B raises one arm diagonally. The short sleeve ends below the band. The forearm is sturdy, with a soft elbow bend and
natural proportions, visible length about 1.2 times the height of the head. The hand is over the black band and grips the stems of a
pink tulip bouquet: thumb in front, four fingers wrapped around the stems, stem ends showing below the fist.
The blossoms rise in front of person A's folded arms and do not cover the face.

Style: clean polished digital painting, thin soft dark-brown outlines, smooth rounded shapes, two-step soft shading, warm blush,
thin pale rim light, bright saturated daylight colours. Exactly two people and one cat. Five fingers on each hand. No text anywhere.
```

Simpan sebagai `foto-saya/polos.png`. Prompt ini rangkuman dari beberapa putaran revisi dan belum pernah dijalankan utuh sekali jalan,
jadi siapkan satu atau dua kali perbaikan.

### Langkah 3. Periksa

| Cek | Kalau salah, minta |
|---|---|
| Lengan terlalu panjang atau kurus | "shorter, sturdier forearm, visible length about 1.2 times head height" |
| Genggaman kaku | "thumb in front, four fingers wrapped around the stems" |
| Rambut belum tepat | sebut bentuknya: "centre parting, both sides of the fringe curving inward like commas" |
| Terlihat lebih tua | sebut umur dan "clean-shaven, youthful soft face" |
| Kulit terlalu terang | "natural medium tan brown, not orange" |
| Bunga menutupi wajah | "blossoms in front of the folded arms, below the chin" |
| Pita berisi teks atau ikon | "the black band is completely empty" |

Saat mengedit, sertakan gambar terakhir sebagai acuan dan awali dengan:
`Keep everything else identical, only change ...`

### Langkah 4. Pasang bar

Perlu Python 3.10+ dan Pillow (`pip install pillow`). Dari folder utama repo:

```text
python scripts/pasang-bar-ig.py --gambar foto-saya/polos.png --keluaran foto-saya/jadi.png --akun namakamu --lagu "ABBA · Super Trouper" --profil foto-saya/avatar.png
```

| Opsi | Guna |
|---|---|
| `--potong 0.47,0.37,0.74` | Geser potongan profil ke wajah: pusat x, pusat y, lebar |
| `--angka 1.2K,48,91` | Angka suka, komentar, bagikan. Hanya hiasan; bisa diisi tanggal spesial |
| `--pita 0.334,0.519` | Batas pita kalau pencarian otomatis gagal |
| `--latar-profil "#FFB05C"` | Warna di belakang avatar transparan |

Mau dua versi lagu? Jalankan dua kali dengan `--lagu` dan `--keluaran` berbeda. Judul lagu yang panjang bisa menabrak lengan,
jadi lihat hasilnya.

### Langkah 5. Serahkan

Tunjukkan gambarnya, sebutkan letak filenya, dan ingatkan bahwa lagunya dipilih lewat fitur musik Instagram saat memposting.

## Kalau mentok

- **Jatah pembuat gambar habis.** Berhenti mencoba, beri tahu pengguna, lalu pakai pembuat gambar lain atau tunggu jatahnya pulih.
- **Hanya tangan yang jelek, sisanya bagus.** Ambil lengan dari percobaan lain yang tangannya alami, potong dengan OpenCV `grabCut`,
  samakan warna kulitnya dengan wajah, lalu tempel **di belakang** lengan baju. Bersihkan dulu lengan lama dengan menyalin
  langit dan daun di dekatnya. Cara ini dipakai untuk gambar contoh pertama.
- **Hasil unduhan kecil.** Beberapa layanan hanya memberi pratinjau. Ekspor ulang pada 1080x1350.

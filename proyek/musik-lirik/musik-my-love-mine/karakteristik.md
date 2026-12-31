# Karakteristik Video — "Senja Paralaks" (gaya baru, video musik "Kursi yang Disisakan")

> Gaya orisinal Tegar untuk video musik yang **tenang, hangat, dan menyentuh**. Ilustrasi seperti lukisan cat air/gouache digital
> yang disusun **berlapis-lapis** (parallax): tiap lapis bergerak dengan kecepatan berbeda saat kamera geser, dorong, atau mundur,
> sehingga gambar 2D terasa punya kedalaman. Cahayanya selalu **senja keemasan** lalu turun ke **malam biru yang lembut**.
> Lagu: Mitski – "My Love Mine All Mine" (potongan 51,2 dtk). Tanpa VO.

## Ukuran
- 1080x1920, 30 fps, 51,2 dtk (= potongan lagu), ekor instrumental untuk penutup

## Lirik
- Lirik berjalan kata per kata dari `lirik-lagu.json` (lokal), bahasa Inggris seperti dinyanyikan
- Maks 2 baris × ±30 karakter, **58 px**, tepi bawah Y ≤ 1500, rata tengah
- Kata yang sedang dinyanyikan: krem terang `#FFF4DE` dengan cahaya lembut; kata berikutnya 45% transparan; muncul naik pelan (bukan meloncat)
- Kata kunci lagu (**love**, **mine**, **heart**, **shine**) berwarna emas `#F2B45A` saat dinyanyikan
- Tanpa kotak/latar caption; bayangan lembut `rgba(40,20,10,0.55)` blur 12 px supaya terbaca di atas lukisan

## Warna (hex)
- **Senja (kini, babak 1–2):** langit `#F6B26B` → `#E88B5A` → `#B8607A`; matahari `#FFE3A3`; bayangan hangat `#5A3A3A`
- **Kenangan (babak 3):** lebih terang & jenuh, sedikit kekuningan: `#FFD58A`, `#FFC2A1`, rona pink `#F7A1A8`; tepi gambar memudar putih (seperti foto lama)
- **Malam (babak 4–5):** langit `#2B2F5C` → `#4A3E78`; bulan `#FFF1C9`; lampu teras `#FFC864`; bintang `#FFF6E0`
- **Pemandu:** kunang-kunang `#FFD36A` inti putih, cahaya lembut (bloom), ekor partikel emas
- **Kayu teras:** `#8A5A3B`, `#B07A52` · **Daun kamboja:** `#4E7A4A`, bunga `#FFF3E0` bermata kuning `#F7C948`
- **Teks penutup:** krem `#FFF4DE`

## Versi BULAN (27 Des) — Composition `musik-my-love-mine-bulan` & `-bulan-pendek`
- Cerita, adegan, tokoh, dan waktu **sama**; yang berganti hanya suasana: **malam purnama** (terinspirasi komposisi video referensi) dengan palet **lebih hangat** dari referensi.
- Kini: langit plum `#2E2142` → mauve `#7A4766` → cakrawala merah muda keemasan `#D98A6E`; bulan krem hangat `#FFE9C4` besar (kawah samar + halo); bintang selalu ada; lampu teras menyala sejak awal.
- Kenangan: tetap keemasan (kilas balik ke sore hari). Malam larut: plum lebih dalam `#1E1632` → `#4E3458` → `#9A5A66`.
- Di "shine": **sinar bulan memancar** (16 berkas). Tampak belakang: bulan besar di atas-tengah, kakek–nenek di bawahnya.

## Font
- Lirik: **Cormorant Garamond** italic 600 (anggun, seperti tulisan di surat lama)
- Teks penutup & ajakan: **Cormorant Garamond** 700, 64–72 px; ajakan dengan kapsul gelap transparan supaya terbaca
- Watermark: **TV.** + **TEGAR VIRDAN** Poppins 800/700 di kanan atas (lihat Gaya visual)

## Tokoh / Metafora (v2, 27 Des — dari `bedah-referensi.md`)
- **Gaya tokoh: vektor bersih**, bukan sapuan kuas. Proporsi **dewasa semi-realistis** (±6–7 kepala; kepala kecil, badan & kaki panjang).
  Warna dasar + **sisi bayangan halus** (gelap dari kiri, cahaya senja/bulan dari kanan) + **garis cahaya tipis krem** `rgba(255,236,210,0.6)` 2–3 px di tepi (bukan garis tinta gelap).
- **Wajah minimal tapi berekspresi:** mata titik (terbuka) / garis lengkung (tersenyum, terpejam saat mengenang), alis, hidung garis, senyum kecil, pipi merona tipis.
  Ekspresi dipakai hemat: **sedih** saat menoleh ke kursi kosong & saat nenek larut, **tersenyum terpejam** saat mengenang. Emosi utama tetap dari postur & benda.
- **Kakek** (orisinal): agak bungkuk, rambut putih menipis di ubun-ubun, kumis putih, kacamata bulat tipis, batik cokelat pudar bermotif halus, sarung, sandal. **Cincin kawin emas** di jari.
- **Nenek** (orisinal, hanya di kenangan): rambut abu disanggul, kebaya krem, **selendang rajut sage bertekstur rajutan**.
- **Versi muda** (montase): proporsi sama, rambut hitam, pakaian lebih cerah.
- **Duduk:** pangkuan & lutut menghadap penonton, betis ke lantai, bantal dudukan; sandaran tangan kursi digambar **di depan** tokoh.
- **Tampak belakang** dipakai untuk klimaks & malam turun (kepala, bahu, selendang di atas sandaran kursi).
- **Pemandu cahaya:** kunang-kunang keemasan = cinta nenek; selalu terlihat, hinggap di benda tepat sebelum benda itu "hidup".
- **Benda kenangan:** foto lama, cangkir teh kedua (mengepul), selendang rajut, radio tua, dua kursi rotan.
- Semua tokoh **bernapas/bergerak kecil** (dada naik turun, kedip pelan, kepala bergoyang halus).

## Gaya visual & parallax
- 4–6 lapis per adegan: **langit** (gradasi + awan) → **jauh** (gunung/pepohonan siluet) → **tengah** (pagar bambu, pohon kamboja, rumah) →
  **tokoh & teras** → **latar depan** (daun/kelopak buram, bingkai jendela).
- Kecepatan geser per lapis saat kamera bergerak: langit 0,05 · jauh 0,15 · tengah 0,4 · tokoh 1,0 · depan 1,6 (latar depan diburamkan 6–10 px).
- Kedalaman ruang: lapis jauh sedikit pucat & kebiruan (kabut udara).
- Tekstur: **butiran kertas** + **butiran film halus** di atas semua lapis. Latar: tepi bentuk **sedikit** tidak rata (kuas halus, v2 diperhalus); **tokoh tanpa efek kuas** (vektor bersih).
- Atmosfer bergerak: debu cahaya di sorot senja, kelopak kamboja jatuh pelan, uap teh, burung pulang di langit.
- Cahaya: sorot matahari miring (god rays tipis) di babak senja; lampu teras + bulan di babak malam; vignette lembut.
- **Tanda tangan Tegar (sama seperti video musik lirik sebelumnya, doom & World In The End):**
  - Watermark **TV.** (Poppins 800, 38 px, titik berwarna emas `#F2B45A`) + **TEGAR VIRDAN** (Poppins 700, 15 px, spasi huruf 0,14 em) di **kanan atas** (top 146, right 64), opasitas 0,72, krem `#FFF4DE` dengan bayangan lembut.
  - Tampil sepanjang video, hilang hanya saat kartu kredit penutup muncul.
  - **Kartu kredit penutup** (detik ±48,5–51,2): judul lagu · MITSKI · "lyric motion by" · **TV. Tegar Virdan** · @tegar.ov · "Fan-made. Not affiliated with any label."

## Gerak
- Tempo **tenang**: satu gerakan per 2–4 detik, tidak ada hentakan.
- Kamera: **dorong/tarik pelan** dan **geser samping halus** (ease in-out panjang 2–4 dtk); paling jauh 1 gerak per adegan.
- Transisi: larut fokus, geser lapis (lapis depan menyapu layar), cahaya mekar (kunang-kunang → putih hangat), tembus ke benda.
- Klimaks di puncak lagu (klip 25,6–30): kamera paling dekat, kelopak berjatuhan paling banyak, cahaya paling hangat.
- Ekor instrumental: kamera mundur paling jauh, gerak makin pelan sampai hampir diam.

## Larangan
- Tanpa logo/merek (radio, cangkir, foto generik)
- Tanpa menyalin lirik lengkap ke naskah/GitHub (lirik hanya di file lokal `lirik-lagu.json`)
- Tanpa adegan sedih berlebihan (menangis keras, pemakaman); kesedihan cukup lewat bangku kosong & cangkir kedua
- Tanpa wajah orang nyata; semua tokoh orisinal
- Tanpa teks/elemen penting di bawah Y 1500 atau di luar margin 80 px

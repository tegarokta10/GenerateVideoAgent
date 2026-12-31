# Karakteristik Video — gta-tidak-pernah-rilis

> Gaya pribadi **Tegar Virdan** (AI Tegar, `TIPE_B_2D` gelap, dari `TegarVideo/naratif-edukatif/VideoPooling/SKILL.md`),
> dipadukan dengan nuansa **loading screen era San Andreas** (ilustrasi tinta tebal + cel-shading, senja emas-ungu).
> Kartu statistik meminjam gagasan gaya **Dark Keynote** dari `gaya/dark-keynote.md`
> (diadaptasi dari Lemo-Opuscar by Lemomo, CC BY-NC 4.0).

## Ukuran
- Resolusi: 1080x1920 (vertikal)
- FPS: 30
- Durasi: durasi suara + ±0,4 dtk + kartu penutup 2,5 dtk (rekaman 109,55 dtk → total ±112,5 dtk)

## Caption
- Tepi bawah maksimal (Y): 1500 (`bottom: 420`)
- Maksimal baris: 2
- Karakter per baris: 28 (Poppins 800 54 px ≈ 907 px, muat di ruang 920 px)
- Posisi horizontal: tengah, margin kiri/kanan 80 px
- Gaya: putih `#FFFFFF`, Poppins 800, **54 px** (diperkecil dari 68 px atas permintaan Tegar), tanpa outline, bayangan lembut `0 4px 12px rgba(0,0,0,0.6)`
- Dipotong per kalimat; kalimat panjang dibagi rata; maks 2 baris. Tepi atas caption ±Y 1370
- Kata kunci menyala `accent` `#FFC83D` dan melompat kecil tepat saat diucapkan
- Caption dimatikan saat kartu penutup muncul

## Warna (hex)
- primary: #5221E6 (ungu Tegar: glow karakter, pill nama, cahaya tepi senja)
- secondary: #FF4F7B (badge hook `!`, kendala biaya, peringatan)
- accent: #FFC83D (kata kunci menyala, angka rekor, titik tanda tangan, cahaya senja)
- dark: #181823 (latar gelap, gradasi ke `dark2` #241A4A)
- light: #FFFFFF (teks pendukung #FBE4FF)
- info (tambahan video ini): #38BDF8 (garis blueprint, bar Konsol)
- Maksimal 3 warna utama per adegan. Merah `secondary` hanya muncul selama babak "kendala".

## Font
- Judul: Poppins (berat 800)
- Isi: Poppins (berat 500)
- Caption: Poppins (berat 800, 54 px)
- Angka, tahun, label data: JetBrains Mono (berat 700)

## Tokoh / Metafora
- Tokoh utama: **AI Tegar** versi San Andreas (chibi, rambut cokelat belah tengah, kulit sawo matang, kemeja putih + dasi navy)
  - `aset/karakter/tegar-gtasa-bicara.png` + `tegar-gtasa-diam.png`: pasangan gerak mulut, posisi sama.
    **Tumpuk area mulut saja** dari `diam` (goresan lain sedikit berbeda, hindari kedip).
  - `aset/karakter/tegar-gtasa-hook.png`: pose reaksi (hook & kendala), tanpa gerak mulut
  - `aset/karakter/tegar-gtasa-keren.png`: pose "pamer" (pesan teknologi & kartu penutup), tanpa gerak mulut
  - Semua PNG transparan 1254×1254. Bagian bawah badan terpotong rata: dipudarkan ke transparan.
  - **Tanpa pill nama "Tegar" di karakter** (keputusan Tegar, 15 Des 2026). Nama hanya muncul di kartu penutup.
- Gerak karakter (sama dengan episode Tegar lain): melayang `sin(frame/20)×8` px, miring `sin(frame/30)×1.5°`,
  masuk dari bawah `spring()` damping 200, loncat kecil 24 px tiap ganti adegan, glow ungu radial di belakang.
- Posisi: besar di tengah (tinggi 700) untuk hook & momen pamer; kecil di kiri (tinggi 600, `bodyX` 270) saat ada kartu;
  kecil di sisi (tinggi 480) di kartu penutup.
- Metafora visual: **perjalanan era game** `2D → 3D → HD → ERA AI` sebagai lompatan level;
  kota fiktif senja bergaya panel komik; radar peta bundar orisinal sebagai pintu masuk data.

## Gaya visual
- Tipe: Ilustrasi 2D bergaya loading screen era PS2 (tinta hitam tebal, cel-shading, airbrush)
  + kartu data gelap rapi (sudut bulat, garis tepi 1 px, grid tipis 48 px)
- Suasana: hangat-nostalgia tapi teknis; senja emas-ungu di atas latar gelap Tegar
- Tanda tangan Tegar:
  - Wordmark **TV.** kanan atas (Y 62–150, Poppins 800, ±76 px)
  - Badge hook `!` `#FF4F7B` kiri atas (Y 235–360, kiri 80 px, teks 50 px)
  - Label seri **`Seri GTA · ep. 1`** kecil di bawah badge
  - Titik tanda tangan `#FFC83D` berdenyut di sudut kartu/bingkai
  - Percikan bintang pada kata penegas
  - Tiga kata melayang untuk ritme (`2D → 3D → ERA AI`)
  - Kartu penutup: kalimat inti 84 px + **TV.** + teks **Tegar Virdan** di bawahnya (bukan pill)
- Transisi: 7 transisi dari naskah bagian 3 (8–14 frame), perubahan layar tiap ≤ 3 dtk
- **Jalur layar (tidak boleh saling menutupi):** 0–220 atas · 228–290 chip judul · 300–800 kartu · ±818 label sumber · 860–1310 karakter · 1370–1500 caption
- **Gambar/cuplikan referensi tampil bersih minimal 2 dtk** sebelum ditimpa elemen lain (kecuali konsep "cap" di atas bukti)
- Latar: gradasi `#181823` → `#241A4A` + bintang kecil berkedip + siluet kota senja orisinal

## Larangan
- Tanpa logo/brand/tokoh pihak lain: tanpa logo Rockstar/GTA, Sony/PlayStation, Xbox, Tencent, Nintendo, Take-Two
  (nama perusahaan boleh sebagai teks biasa), tanpa cuplikan/tangkapan layar game GTA, tanpa karakter GTA
- Tanpa senjata api atau kekerasan
- Tanpa logo/warna Asppendo
- Tanpa teks/elemen penting di bawah Y 1500, di atas Y 220 (kecuali wordmark/badge/label seri), atau X > 920
- Kartu/infografis tidak di bawah Y 1150
- Angka yang tampil di layar harus ada di tabel sumber fakta naskah
- Musik/SFX hanya yang lisensinya jelas (CC BY wajib dikreditkan)

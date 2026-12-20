# Sorotan artikel

Untuk berita, rilis, atau kutipan dokumen asli.

**Hanya pakai teks dan sumber yang nyata** dari pengguna. Jangan mengarang nama media, tanggal, atau kutipan.
Tanpa logo media; tulis nama sumbernya sebagai teks. Ikuti aturan privasi di `AGENTS.md`.

## Lapisan (dari bawah ke atas)
1. Latar adegan
2. Kertas dengan jarak tepi lega dan bayangan netral
3. Goresan stabilo (SVG)
4. Teks

Stabilo harus **di belakang huruf**, di atas kertas. Karena itu teks ditulis sebagai DOM, bukan gambar.
Kalau bahannya tangkapan layar, taruh stabilo di atasnya dengan `mixBlendMode: "multiply"` (untuk latar terang).

## Goresan
- Pakai `<path>` SVG bertepi sedikit tidak rata, bukan persegi sempurna. Bentuknya tetap di setiap frame.
- Muncul dari kiri ke kanan: animasikan `clipPath: inset(0 ${100 - persen}% 0 0)`.
- Sorot 1–3 frasa penting saja, satu per satu, mengikuti kata pemicunya.
- Warna transparan dari `karakteristik.md`; huruf tetap kontras.

## Gerak
- Boleh dibuka dengan blur singkat ke fokus (10–15 frame). Stabilo baru mulai setelah fokus.
- Dorongan kamera pelan dan perspektif tipis; kertas tidak boleh terpotong.
- Susunan seperti potongan artikel (label kecil, judul besar, 2–3 baris isi), bukan judul slide di tengah.
- Akhiri diam dengan semua frasa terbaca.

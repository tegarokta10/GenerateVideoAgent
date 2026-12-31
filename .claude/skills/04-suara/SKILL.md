---
name: 04-suara
description: Memandu pengguna membuat voice over lalu mentranskripsi dengan faster-whisper (cap waktu per kata). Pakai setelah naskah final.
---

# 04 — Suara

## A. Pengguna membuat voice over (agen tidak membuatnya)
Pandu pengguna memilih salah satu:
- **Google AI Studio** (text-to-speech), atau
- **ElevenLabs**

Pengguna menempelkan narasi dari `naskah.md`, membuat audio, lalu menyimpannya sebagai `proyek/<kategori>/<nama>/vo.mp3`.
**BERHENTI** sampai pengguna bilang file sudah ada.

Catatan: klaim tentang alat (mis. "gratis") harus dicek pengguna di akunnya sendiri sebelum tayang.

## B. Transkripsi (agen boleh menjalankan)
1. Pastikan faster-whisper terpasang: `python -c "import faster_whisper"`. Kalau gagal, minta pengguna menjalankan `pip install faster-whisper`.
2. Jalankan: `python scripts/transkripsi.py proyek/<kategori>/<nama>/vo.mp3`
   Hasil: `proyek/<kategori>/<nama>/vo-transkrip.json` berisi `{ "durasi": ..., "kata": [{ "kata", "mulai", "selesai" }] }`.

## C. Koreksi (WAJIB)
Whisper sering salah dengar nama dan istilah. Tampilkan daftar kata yang mencurigakan (nama, istilah teknis, kata asing)
dan **minta pengguna mengecek & mengoreksi**. Perbaiki di `vo-transkrip.json` (ubah field `kata`, jangan ubah waktu).
**BERHENTI** sampai pengguna bilang transkrip sudah benar.

## D. Cocokkan rekaman dengan naskah (WAJIB)
Rekaman sering berbeda dari `naskah.md` (kalimat diubah, dipendekkan, sudut pandang berganti, alat yang disebut lain).
1. Bandingkan transkrip dengan naskah; tampilkan tabel "naskah → rekaman" untuk setiap perbedaan.
2. **Rekaman yang menang.** Perbarui `naskah.md` (teks & durasi) agar sama dengan yang benar-benar diucapkan.
3. Visual tidak boleh menyatakan hal yang tidak diucapkan; tangkapan layar yang tidak disebut di narasi hanya boleh jadi ilustrasi.
   Kalau kalimatnya berubah, sesuaikan juga kolom visual di `naskah.md`; waktu gerak di langkah 5 selalu diambil dari transkrip, bukan dari naskah.
4. Kata yang ragu (nama, istilah, kata mirip seperti "bug/bagi") ditanyakan ke pengguna, jangan ditebak.
Lanjut ke `05-produksi` setelah pengguna setuju.

## Masalah umum
- Error `open() got an unexpected keyword argument 'metadata_errors'`: bug PyAV versi baru. `scripts/transkripsi.py` sudah mendekode audio lewat ffmpeg untuk menghindarinya; pastikan versi skrip terbaru dipakai.

---
name: 04-suara
description: Memandu pengguna membuat voice over lalu mentranskripsi dengan faster-whisper (cap waktu per kata). Pakai setelah naskah final.
---

# 04 — Suara

## A. Pengguna membuat voice over (agen tidak membuatnya)
Pandu pengguna memilih salah satu:
- **Google AI Studio** (text-to-speech), atau
- **ElevenLabs**

Pengguna menempelkan narasi dari `naskah.md`, membuat audio, lalu menyimpannya sebagai `proyek/<nama>/vo.mp3`.
**BERHENTI** sampai pengguna bilang file sudah ada.

## B. Transkripsi (agen boleh menjalankan)
1. Pastikan faster-whisper terpasang: `python -c "import faster_whisper"`. Kalau gagal, minta pengguna menjalankan `pip install faster-whisper`.
2. Jalankan: `python scripts/transkripsi.py proyek/<nama>/vo.mp3`
   Hasil: `proyek/<nama>/vo-transkrip.json` berisi `{ "durasi": ..., "kata": [{ "kata", "mulai", "selesai" }] }`.

## C. Koreksi (WAJIB)
Whisper sering salah dengar nama dan istilah. Tampilkan daftar kata yang mencurigakan (nama, istilah teknis, kata asing)
dan **minta pengguna mengecek & mengoreksi**. Perbaiki di `vo-transkrip.json` (ubah field `kata`, jangan ubah waktu).
**BERHENTI** sampai pengguna bilang transkrip sudah benar. Lanjut ke `05-produksi`.

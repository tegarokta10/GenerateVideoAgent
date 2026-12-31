# Template narasi "aku" — NPC Minta Cuti (Google AI Studio)

Naskah: `TegarVideo/cerita-suka-suka/NaskahNPCMintaCuti.md` (v2). Dialog tokoh dibuat terpisah lewat ElevenLabs (`suara-tokoh/dialog.json`).

## Pengaturan
- aistudio.google.com → **Generate speech**, mode **Single-speaker**, model **Gemini 3.1 Flash TTS**
- Suara **Umbriel** (sama dengan seri Cerita suka-suka)
- Simpan hasil sebagai `proyek/cerita-suka-suka/cerita-npc-minta-cuti/audio/narasi-utuh.wav` → Claude memotong per kalimat & menyusun dengan dialog.

⚠️ **Jangan pakai tag `<annoyance>` dan `<slow>`** (ikut terbaca). Tag aman: `<fast>`, `<amusement>`, `<interest>`, `<determination>`, `<frustration>`, `<short pause>`, `<long pause>`.

## Blok 1 — Instruksi gaya
```
Bahasa Indonesia santai, pemuda Surabaya curhat ke teman nongkrong. Nada deadpan: datar dan kalem,
lucunya dari kalimat, bukan dari nada. Tempo sedang. Ucapkan "object pooling" dalam bahasa Inggris, "XP" sebagai "eks-pe".
Beri jeda pendek sebelum "lagi cuti" dan sebelum "Lha aku cutine kapan?" supaya jadi punchline.
```

## Blok 2 — Teks dengan ekspresi (salin ini)
```
Aku buka game buatanku. <short pause> Isinya cuma: <short pause> lagi cuti. <long pause>
Itu monster dari gameku. <short pause> Musuh yang tiap hari kutembak. <long pause>
<interest> Namanya object pooling. <short pause> Pelurunya dipakai ulang. <long pause>
Aku tawarkan XP dobel. <long pause>
Skin baru. <long pause>
Bonus akhir tahun? <long pause>
<frustration> Ya wis. <short pause> Aku jadi monsternya sendiri. <long pause>
Jalanku kaku. <long pause>
Terus ada satu peluru lembur. <long pause>
<fast> Busnya macet. <short pause> Nyangkut kabel charger. <long pause>
Lalu muncul notifikasi: <short pause> NPC kembali tahun depan. <long pause>
<amusement> Lha aku cutine kapan?
```

## Blok 3 — Teks polos (cadangan)
```
Aku buka game buatanku. Isinya cuma: lagi cuti.
Itu monster dari gameku. Musuh yang tiap hari kutembak.
Namanya object pooling. Pelurunya dipakai ulang.
Aku tawarkan XP dobel.
Skin baru.
Bonus akhir tahun?
Ya wis. Aku jadi monsternya sendiri.
Jalanku kaku.
Terus ada satu peluru lembur.
Busnya macet. Nyangkut kabel charger.
Lalu muncul notifikasi: NPC kembali tahun depan.
Lha aku cutine kapan?
```

---
name: 05-produksi
description: Membuat rencana adegan lalu menulis komposisi Remotion yang membaca karakteristik.md dan transkrip. Agen TIDAK merender di langkah ini.
---

# 05 — Produksi

**JANGAN RENDER.** Tidak ada `remotion render`, `remotion still`, `npm run render`, atau ffmpeg ekspor.

## A. Rencana adegan
1. Salin `templates/rencana-adegan-TEMPLATE.md` ke `proyek/<nama>/rencana-adegan.md`.
2. Isi tabel: detik | kata pemicu | animasi | teks layar. Ambil waktu dari `vo-transkrip.json`.
3. **BERHENTI dan tunggu persetujuan pengguna.**

## B. Tulis kode
Setelah disetujui:
1. Buat `remotion/src/videos/<nama>/<Nama>.tsx` (lihat `remotion/src/videos/contoh/Contoh.tsx` sebagai pola).
2. Baca `karakteristik.md`: warna, font, batas Y caption → jadikan konstanta di file video itu (atau `Gaya` lokal). Jangan ubah `remotion/src/brand.ts` bawaan kecuali pengguna minta.
3. Impor transkrip: `import transkrip from "../../../../proyek/<nama>/vo-transkrip.json"`, ubah ke kata untuk `<Caption>`.
4. Audio: `<Audio src={staticFile("<nama>/vo.mp3")} />`. (File disalin ke `remotion/public/<nama>/` oleh `npm run siapkan -- <nama>`; itu dijalankan pengguna.)
5. Pakai komponen siap pakai: `<Caption>`, `<ProgressBar>`, `<LabelPill>`, `<WindowMock>`.
6. Daftarkan di `remotion/src/Root.tsx`: tambah `<Composition id="<nama>" ... durationInFrames={Math.ceil(durasi * 30)} fps={30} width={1080} height={1920} />`.
7. Jangan memakai logo/tokoh/brand pihak lain.

Selesai: beri tahu pengguna file apa yang dibuat, lalu lanjut ke `06-review-render`.

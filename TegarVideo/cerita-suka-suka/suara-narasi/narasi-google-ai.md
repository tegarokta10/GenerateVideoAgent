# Narasi "aku" untuk Google AI Studio (Generate speech)

## Pengaturan
- **aistudio.google.com → Generate speech**, mode **Single-speaker**
- Model: **Gemini 3.1 Flash TTS** (yang mendukung tag ekspresi)
- Suara: **Umbriel** (santai) · cadangan **Zubenelgenubi** / **Achird**. Pakai satu suara untuk semua.

## Instruksi gaya (kotak *Style instructions*)
```
Bahasa Indonesia santai, pemuda Surabaya curhat ke teman nongkrong. Nada deadpan: datar dan kalem,
lucunya dari kalimat. Tempo agak cepat. Ucapkan "GTA" sebagai "ji-ti-e" dan "STK" sebagai "es-te-ka".
```

## SEKALI JADI: salin semua ini ke kotak teks
Simpan hasilnya sebagai `narasi-utuh.wav` di folder ini; agen yang memotong per kalimat.

```
<fast> Lagi main GTA, CJ keluar dari TV. <long pause>
<annoyance> Dia langsung minum kopiku. <long pause>
<frustration> TV-ku muntah lagi. <long pause>
<fast> Niko keluar. HP-nya bunyi terus. <long pause>
<fast> Michael, Franklin, Trevor keluar bareng. <short pause> <amusement> Satu jalan, dua bengong. <long pause>
<interest> Di STK nggak ada polisi skena. <short pause> Bintang Trevor langsung hilang. <long pause>
<amusement> Lucia dan Jason datang telat. <short pause> Label harganya masih nempel. <long pause>
<determination> Hasil rapat: <short pause> sabar, sambil ngopi. <long pause>
<annoyance> Mereka bayar pakai uang game. <long pause>
<fast> Semua kabur balik ke TV. <short pause> Yang bayar? <long pause> <frustration> Aku. <long pause>
<slow> Katanya Sedulur Tunggal Kopi. <short pause> <frustration> Kok bayarnya aku tok?
```

## SATU PER SATU (kalau ingin pilih per kalimat)
Salin satu baris, generate, simpan dengan nama file di kolom kiri.

| File | Salin ini |
|---|---|
| `N01.wav` | `<fast> Lagi main GTA, CJ keluar dari TV.` |
| `N02.wav` | `<annoyance> Dia langsung minum kopiku.` |
| `N04.wav` | `<frustration> TV-ku muntah lagi.` |
| `N05.wav` | `<fast> Niko keluar. HP-nya bunyi terus.` |
| `N07.wav` | `<fast> Michael, Franklin, Trevor keluar bareng. <short pause> <amusement> Satu jalan, dua bengong.` |
| `N11.wav` | `<interest> Di STK nggak ada polisi skena. <short pause> Bintang Trevor langsung hilang.` |
| `N13.wav` | `<amusement> Lucia dan Jason datang telat. <short pause> Label harganya masih nempel.` |
| `N17.wav` | `<determination> Hasil rapat: <short pause> sabar, sambil ngopi.` |
| `N19.wav` | `<annoyance> Mereka bayar pakai uang game.` |
| `N21.wav` | `<fast> Semua kabur balik ke TV. <short pause> Yang bayar? <long pause> <frustration> Aku.` |
| `N22.wav` | `<slow> Katanya Sedulur Tunggal Kopi. <short pause> <frustration> Kok bayarnya aku tok?` |

## Arti tag
| Tag | Efek |
|---|---|
| `<fast>` / `<slow>` | lebih cepat / lebih pelan |
| `<short pause>` / `<long pause>` | jeda pendek / panjang |
| `<annoyance>` | kesal |
| `<frustration>` | frustrasi, pasrah |
| `<amusement>` | geli, menyindir |
| `<interest>` | tertarik |
| `<determination>` | tegas, serius |

**Penting:** di panduan resmi Google, tag ditulis dengan **kurung siku** `[fast]`, bukan `<fast>`.
Kalau tag `< >` ikut terbaca atau tidak berpengaruh, ganti semua `<` jadi `[` dan `>` jadi `]`
(di VS Code: Ctrl+H, ganti `<` → `[` lalu `>` → `]`).

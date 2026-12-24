// Semua waktu memakai frame video (30 fps). Frame video = waktu lagu x 30.
import energiJson from "../../../../proyek/doom-end-of-the-world/energi-audio.json";
import transkrip from "../../../../proyek/doom-end-of-the-world/vo-transkrip.json";

export const FPS = 30;
/** Panjang video penuh (25 adegan). */
export const TOTAL = 5025;

/** Awal tiap adegan (indeks 0 = adegan 1), ditutup akhir video. Sama dengan rencana-adegan.md. */
export const BATAS = [
  0, 204, 423, 642, 834, 1050, 1257, 1485, 1668, // Babak 1
  1878, 2088, 2298, 2502, // Babak 2
  2712, 2922, 3150, 3348, 3546, 3786, // Babak 3
  3993, 4188, 4296, 4377, 4488, 4752, // Babak 4
  TOTAL,
];
/** Adegan yang kodenya sudah jadi. Naikkan setiap babak selesai: 9 → 13 → 19 → 25. */
export const ADEGAN_SIAP = 25;
export const FRAME_SIAP = BATAS[ADEGAN_SIAP];

/** Frame saat cahaya padam: istri, anak, wajahnya, dirinya sendiri. */
export const PADAM = [815, 1650, 3330, 4180];
/** Puncak lagu: waktu berjalan mundur dan semua cahaya kembali. */
export const PUNCAK = 3546;
/** Setelah puncak, cahaya padam lagi di adegan foto. Dirinya sendiri yang terakhir. */
export const PADAM_FOTO = [3840, 3896, 3952, 4180];
/** Lagu hampir hening: layar hitam tanpa kerangka dan lirik. */
export const HENING = [4296, 4377];
/** Saat cahaya ke-i padam, dilihat dari frame f. */
export const padamDi = (i: number, f: number, awal = PADAM) => (f >= PUNCAK ? PADAM_FOTO : awal)[i];

/** Versi 70 detik: mulai di frame ini pada lagu. Istri dan anak padam saat rekaman lab putus. */
export const MULAI_PENDEK = 2922;
/** Sedikit lebih panjang dari versi penuh, supaya ajakan di akhir sempat terbaca. */
export const SELESAI_PENDEK = 5097;
export const PADAM_PENDEK = [2984, 2996, 3330, 4180];

export type Kata = { teks: string; mulai: number; selesai: number };
export const KATA: Kata[] = transkrip.kata.map((k) => ({
  teks: k.kata,
  mulai: Math.round(k.mulai * FPS),
  selesai: Math.round(k.selesai * FPS),
}));
/** Frame awal kata ke-i di transkrip. */
export const fk = (i: number) => KATA[i].mulai;

/** Kata pertama dari tiap baris lirik. */
const AWAL_BARIS = [0, 7, 14, 23, 29, 36, 42, 51, 58, 67, 74, 81, 89, 96, 104, 113, 119, 128, 133];
export const BARIS: Kata[][] = AWAL_BARIS.map((a, i) => KATA.slice(a, AWAL_BARIS[i + 1] ?? KATA.length));

/** Ketukan lagu: ±68,7 per menit, ketukan pertama di 0,32 dtk. */
export const KETUK = (60 / 68.7) * FPS;
const AWAL_KETUK = 0.32 * FPS;
/** 1 tepat di ketukan, lalu meluruh ke 0 sebelum ketukan berikutnya. */
export const denyut = (f: number) => {
  const p = (((f - AWAL_KETUK) % KETUK) + KETUK) % KETUK;
  return Math.exp(-p / 7);
};

const ENERGI = energiJson.energi;
/** Kerasnya lagu pada frame itu, 0..1. */
export const energi = (f: number) => ENERGI[Math.max(0, Math.min(ENERGI.length - 1, Math.round(f)))] ?? 0;

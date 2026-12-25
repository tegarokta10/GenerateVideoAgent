// Gaya dibaca dari proyek/gamedev-coyote-time/karakteristik.md (marker-paper versi Tegar).
// Waktu dari proyek/gamedev-coyote-time/vo-transkrip.json & rencana-adegan.md.
import { loadFont as muatKalam } from "@remotion/google-fonts/Kalam";
import transkrip from "../../../../proyek/gamedev-coyote-time/vo-transkrip.json";

export const NAMA = "gamedev-coyote-time";
export const TRANSKRIP = transkrip;
export const DURASI = Math.round(transkrip.durasi * 30); // 1490 frame

export const W = {
  tinta: "#1B1C20",
  ungu: "#5221E6",
  merah: "#E23B2E",
  kertas: "#FAF9F5",
  kertasBawah: "#F1EEE6",
  bayang: "rgba(27,28,32,0.18)",
};

export const FONT = muatKalam("normal", { weights: ["400", "700"], subsets: ["latin"] }).fontFamily;

/** Lembar: [mulai, selesai] dalam frame. Lembar dikelupas mulai `selesai` (±14 frame). */
export const LEMBAR: [number, number][] = [
  [0, 219],
  [219, 414],
  [414, 594],
  [594, 828],
  [828, 1119],
  [1119, 1236],
  [1236, 1490],
];
export const LAMA_KELUPAS = 14;

// Kata pemicu (frame) dari vo-transkrip.json.
export const K = {
  ai: 26,
  game: 89,
  menit: 113,
  zoom: 132,
  sekecil: 198,
  namanya: 234,
  time: 265,
  klipMulai: 303,
  tepi: 339,
  lompat: 385,
  sekejap: 400,
  tanpa: 424,
  curang: 475,
  pemain: 502,
  merasakannya: 566,
  ai2: 607,
  kodenya: 655,
  ai3: 695,
  stiknya: 727,
  aneh: 780,
  kamu: 806,
  studi: 851,
  menyuruh: 930,
  kodenya2: 992,
  bertanya: 1042,
  kenapa: 1052,
  paham: 1097,
  lambat: 1175,
  menyuruh2: 1213,
  tahu: 1263,
  tambahkan: 1351,
  time2: 1375,
  trik: 1406,
};

// Kata di caption yang diwarnai (huruf kecil tanpa tanda baca).
export const KATA_UNGU = ["ai", "game", "kodenya", "menyuruh"];
export const KATA_MERAH = ["coyote", "time", "curang", "kamu", "anthropic", "paham", "kenapa", "tepat", "lambat", "enak"];

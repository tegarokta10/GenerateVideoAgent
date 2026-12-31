// Gaya video rapat-gta-7, dibaca dari proyek/cerita-suka-suka/rapat-gta-7/karakteristik.md (jangan tulis warna mati di komponen lain).
import { loadFont } from "@remotion/google-fonts/Poppins";
import transkripJson from "../../../../../proyek/cerita-suka-suka/rapat-gta-7/vo-transkrip.json";
import type { Transkrip } from "../../../lib/transkrip";

const { fontFamily } = loadFont("normal", { weights: ["600", "800"], subsets: ["latin"] });

export const GAYA = {
  primary: "#FF5A36",
  secondary: "#5221E6",
  accent: "#FFD23F",
  dark: "#1E1B2E",
  light: "#FFF8EC",
  font: fontFamily,
  // caption (karakteristik: tepi bawah Y 1500, atas ±1370, 2 baris, ±26 karakter, 60 px, garis tepi 8 px)
  captionBawah: 1500,
  captionUkuran: 60,
  captionPerBaris: 26,
  captionGaris: 8,
  // dunia 3D
  langit: "#8FD3FF",
  daun: "#4CAF50",
  aspal: "#4A4A55",
  kayu: "#B5763A",
  stkKuning: "#F7C52B",
  stkHitam: "#1C1C1C",
  stkMerah: "#D7262E",
  labelSeri: "Cerita Suka-Suka · ep. 1",
};

export const TRANSKRIP = transkripJson as Transkrip;
export const FPS = 30;
/** durasi VO + 0,4 dtk ekor */
export const DURASI_DETIK = TRANSKRIP.durasi + 0.4;
export const DURASI_FRAME = Math.ceil(DURASI_DETIK * FPS);
/** detik -> frame */
export const F = (detik: number) => Math.round(detik * FPS);

/** kata lucu/penting yang menyala kuning di caption (huruf kecil, tanpa tanda baca) */
export const KATA_KUNCI = ["gta", "cj", "kopiku", "maneh", "bowling", "bengong", "giliranku", "darurat", "stk", "pitu",
  "skena", "hilang", "adem", "nempel", "belas", "tahun", "ngopi", "game", "duwik", "aku", "sedulur", "tok"];

/** segmen dialog tokoh (detik, dari susunan vo.mp3) untuk gerak mulut */
export const DIALOG: Record<string, [number, number][]> = {
  cj: [[6.79, 9.96], [26.38, 29.24], [29.54, 32.49], [43.09, 44.66]],
  niko: [[14.44, 18.7], [43.09, 44.66]],
  trevor: [[24.94, 26.08], [37.43, 39.7], [43.09, 44.66]],
  jason: [[44.96, 48.73]],
  lucia: [[49.03, 50.94], [43.09, 44.66]],
  warkop: [[55.64, 56.88], [60.2, 62.01]],
};

/** Kalimat serempak "Seri pitu kapan?" diperlambat (0,8×) setelah adegan ditulis: di VO baru bagian
 *  43,09–44,96 (lama 1,87 dtk) jadi 43,09–45,34 (2,25 dtk) dan semua sesudahnya bergeser +0,38 dtk.
 *  Linimasa adegan tetap memakai waktu LAMA; dua fungsi ini menerjemahkan waktu VO <-> waktu adegan. */
const PETA = { a: 43.09, lama: 1.87, baru: 2.25 };
export const waktuAdegan = (tVo: number) =>
  tVo <= PETA.a ? tVo : tVo <= PETA.a + PETA.baru ? PETA.a + ((tVo - PETA.a) * PETA.lama) / PETA.baru : tVo - (PETA.baru - PETA.lama);
export const waktuVo = (tAdegan: number) =>
  tAdegan <= PETA.a ? tAdegan : tAdegan <= PETA.a + PETA.lama ? PETA.a + ((tAdegan - PETA.a) * PETA.baru) / PETA.lama : tAdegan + (PETA.baru - PETA.lama);

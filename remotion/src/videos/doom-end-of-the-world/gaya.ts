// Gaya dibaca dari proyek/lyric-world-in-the-end/karakteristik.md
import { loadFont as muatJudul } from "@remotion/google-fonts/BigShoulders";
import { loadFont as muatSerif } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as muatMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as muatIsi } from "@remotion/google-fonts/PlusJakartaSans";
import { Easing, interpolate } from "remotion";

const judul = muatJudul("normal", { weights: ["800"], subsets: ["latin"] });

export const FONT = {
  judul: judul.fontFamily,
  isi: muatIsi("normal", { weights: ["500", "700"], subsets: ["latin"] }).fontFamily,
  serif: muatSerif("italic", { weights: ["400"], subsets: ["latin"] }).fontFamily,
  mono: muatMono("normal", { weights: ["500"], subsets: ["latin"] }).fontFamily,
};
/** Selesai saat font judul siap (dipakai untuk membaca bentuk huruf menjadi titik abu). */
export const JUDUL_SIAP = judul.waitUntilDone();

export const W = {
  primer: "#1FA35C",
  sekunder: "#0B2A1C",
  aksen: "#A6FF6B",
  gelap: "#030D08",
  terang: "#E6F0E3",
  /** HANYA untuk keluarga. */
  keluarga: "#FFB454",
  pagi: "#B9CDB8",
};

/** Warna hex + transparansi. */
export const alfa = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
};

export const HALUS = Easing.inOut(Easing.cubic);
export const TIBA = Easing.out(Easing.cubic);
export const PERGI = Easing.in(Easing.cubic);

/** interpolate yang selalu dijepit di ujung. */
export const L = (f: number, dari: number[], ke: number[], easing: (t: number) => number = (t) => t) =>
  interpolate(f, dari, ke, { easing, extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** Campur dua angka. */
export const campur = (a: number, b: number, w: number) => a + (b - a) * w;

export type Titik = { x: number; y: number };
export const campurTitik = (a: Titik, b: Titik, w: number): Titik => ({
  x: campur(a.x, b.x, w),
  y: campur(a.y, b.y, w),
});

/** Lebar maju tiap huruf kapital font judul (kali ukuran font), diukur dari berkas fontnya. */
const LEBAR_HURUF: Record<string, number> = {
  "A": 0.493, "B": 0.487, "C": 0.499, "D": 0.502, "E": 0.428, "F": 0.421, "G": 0.503, "H": 0.507, "I": 0.241, "J": 0.467, "K": 0.503, "L": 0.398, "M": 0.809, "N": 0.597, "O": 0.509, "P": 0.486, "Q": 0.509, "R": 0.489, "S": 0.489, "T": 0.42, "U": 0.507, "V": 0.502, "W": 0.829, "X": 0.464, "Y": 0.449, "Z": 0.415, " ": 0.218, "'": 0.207, "·": 0.185,
};
export const lebarTeks = (teks: string, ukuran: number) =>
  [...teks].reduce((n, h) => n + (LEBAR_HURUF[h] ?? 0.45) * ukuran, 0);
/** Posisi tengah tiap huruf, untuk menggerakkan huruf satu per satu. */
export const hurufTerpisah = (teks: string, x: number, ukuran: number) => {
  let kiri = x - lebarTeks(teks, ukuran) / 2;
  return [...teks].map((huruf) => {
    const lebar = lebarTeks(huruf, ukuran);
    const tengah = kiri + lebar / 2;
    kiri += lebar;
    return { huruf, x: tengah, lebar };
  });
};

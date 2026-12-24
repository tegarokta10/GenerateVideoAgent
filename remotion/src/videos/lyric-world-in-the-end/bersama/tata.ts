// Posisi yang dipakai bersama oleh adegan dan cahaya pemandu, supaya cahaya selalu hinggap di tempat yang tepat.
import { HALUS, L, TIBA, campur, type Titik } from "../gaya";
import { random } from "remotion";
import { KETUK } from "../waktu";
import { JENDELA } from "./Rumah";

const rad = (d: number) => (d * Math.PI) / 180;

// ---------- Adegan 1: gerhana ----------
export const MATAHARI = { x: 540, y: 620, r: 330 };
export const RUMAH_1 = { x: 540, y: 1268, skala: 0.86 };
export const jendelaLayar = (i: number): Titik => ({
  x: RUMAH_1.x + JENDELA[i].x * RUMAH_1.skala,
  y: RUMAH_1.y + JENDELA[i].y * RUMAH_1.skala,
});

// ---------- Adegan 2 → 3: kamera melesat turun ----------
export const turun = (f: number) => L(f, [403, 437], [0, 1], HALUS);

// ---------- Adegan 3: laut ----------
export const KARTU_LAUT = { x: 540, y: 740, lebar: 760, tinggi: 900 };
/** Saat air menembus kartu ("rush"), dan saat ombak besar lewat ("shore"). */
export const BOCOR = 511;
export const OMBAK = 541;
export const tinggiAir = (f: number) =>
  L(f, [423, 486, BOCOR, BOCOR + 2, OMBAK + 2, 562, 634], [1120, 790, 425, 415, 1000, 900, -120], HALUS);
export const permukaan = (x: number, f: number, fase = 0) => {
  const a = L(f, [423, BOCOR, OMBAK, 600], [9, 12, 30, 34]);
  const tengah = L(f, [OMBAK, OMBAK + 65], [1350, -350]);
  const besar = 150 * L(f, [OMBAK, OMBAK + 14, OMBAK + 54, OMBAK + 68], [0, 1, 1, 0]);
  return (
    tinggiAir(f) +
    a * Math.sin(x / 170 + f * 0.1 + fase) +
    a * 0.45 * Math.sin(x / 66 - f * 0.15 + fase * 2) -
    besar * Math.exp(-(((x - tengah) / 190) ** 2))
  );
};

// ---------- Adegan 5: panggilan ----------
export const HORIZON = 1240;
export const kartuTelepon = (f: number) => ({
  y: L(f, [834, 864], [760, 650], TIBA) + L(f, [880, 1000], [0, -130], HALUS),
  skala: L(f, [864, 1000], [1, 0.66], HALUS),
});

// ---------- Adegan 6: kabel burung ----------
export const NYANYI = 1180;
export const geserBurung = (f: number) => L(f, [1036, 1268], [70, -170]);
export const yKabel = (n: number, x: number, f: number) => {
  const t = f - NYANYI;
  const getar = t > 0 ? 17 * Math.exp(-t / 24) * Math.sin(x / 85 + n * 1.7) * Math.cos(t * 0.95) : 0;
  return 640 + 95 * n + 24 * (1 - ((x - 540) / 900) ** 2) - (x - 540) * 0.06 + getar;
};
/** Kamera menengadah dari kabel ke langit. */
export const tengadah = (f: number) => L(f, [1226, 1268], [0, 1], HALUS);

// ---------- Adegan 7: rasi keluarga ----------
export const KAKI = 1200;
/** siapa: 0 Ayah, 1 Ibu, 2 Adik, 3 Si Bungsu, -1 dia. */
export const RASI = [
  { siapa: 0, x: 150, tinggi: 470 },
  { siapa: 3, x: 330, tinggi: 250 },
  { siapa: -1, x: 520, tinggi: 440 },
  { siapa: 2, x: 715, tinggi: 330 },
  { siapa: 1, x: 910, tinggi: 420 },
];
export const apung = (f: number) => L(f, [1257, 1450], [46, 0]);
export const kepalaRasi = (siapa: number, f: number): Titik => {
  const o = RASI.find((r) => r.siapa === siapa)!;
  return { x: o.x, y: KAKI - o.tinggi + apung(f) };
};
/** Kamera jatuh dari langit ke bumi. */
export const jatuh = (f: number) => L(f, [1450, 1492], [0, 1], HALUS);

// ---------- Adegan 9: radar ----------
export const RADAR = { x: 540, y: 780, r: 400 };
export const skalaRadar = (f: number) => L(f, [1658, 1694], [0.06, 1], TIBA);
export const putarRadar = (f: number) => L(f, [1658, 1878], [-11, 9]);
const LAJU = 360 / (3 * KETUK);
/** Sudut jarum (0 = atas, searah jarum jam). Melambat sesudah "love". */
export const sudutJarum = (f: number) =>
  LAJU * (Math.min(f, 1800) - 1668) + LAJU * 28 * (1 - Math.exp(-Math.max(0, f - 1800) / 28));
export const ujungJarum = (f: number): Titik => {
  const a = rad(sudutJarum(f) + putarRadar(f));
  const r = RADAR.r * skalaRadar(f);
  return { x: RADAR.x + r * Math.sin(a), y: RADAR.y - r * Math.cos(a) };
};

// ---------- Adegan 10–11: pagi berkabut ----------
/** 1 saat latar terang; teks kerangka, abu, dan inti cahaya ikut menyesuaikan. */
export const pagi = (f: number) => L(f, [1852, 1877, 2276, 2294], [0, 1, 1, 0]);

// ---------- Adegan 14: kota detak jantung ----------
/** Posisi layar ujung garis; garisnya sendiri berjalan di bawah kamera. */
export const EKG_X = 760;
const JARAK = 260;
const ALAS = 860;
export const ekgJalan = (f: number) => 120 + ((f - 2712) / KETUK) * JARAK;
/** Tinggi garis pada titik dunia x: denyut dulu, lalu siluet gedung yang akhirnya roboh. */
export const ekgTitik = (x: number, f: number) => {
  const n = Math.floor(x / JARAK);
  const u = x / JARAK - n;
  if (n < 3 || n > 7) {
    const bukit = (p: number, l: number, t: number) => t * Math.max(0, 1 - Math.abs(u - p) / l);
    const tinggi = bukit(0.3, 0.07, 34) - bukit(0.43, 0.03, 44) + bukit(0.5, 0.05, 300) - bukit(0.57, 0.035, 90) + bukit(0.74, 0.09, 52);
    return ALAS - (n > 7 ? 0.35 : 1) * tinggi;
  }
  const b = Math.floor(u * 3);
  const tepi = u * 3 - b;
  const tinggi = tepi < 0.06 || tepi > 0.94 ? 40 : 150 + 330 * random(`ekg-${n}-${b}`);
  const awal = 2858 + (n - 3) * 7 + b * 3;
  return ALAS - tinggi * L(f, [awal, awal + 28], [1, 0.04], (t) => t * t);
};

// ---------- Adegan 15: tetes air mata ----------
export const tetes = (f: number) => ({
  y: L(f, [2998, 3052, 3080, 3094, 3106], [486, 500, 850, 862, 1225], HALUS),
  r: L(f, [2998, 3050, 3080, 3094, 3106], [2, 34, 235, 235, 34], HALUS),
});

/** Campuran dua nilai menurut bobot, dengan bobot dijepit. */
export const geser = (a: number, b: number, w: number) => campur(a, b, Math.max(0, Math.min(1, w)));

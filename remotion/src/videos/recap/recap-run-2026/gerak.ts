// Matematika murni: data -> posisi, kamera, dan angka pada detik t. Tanpa React supaya mudah diuji.
import type { Profil, Waktu } from "./gaya";

export type Lari = {
  bulan: number;
  jarak: number;
  waktu: number;
  tanjakan: number;
  rute: [number, number][] | null;
  sorotan: boolean;
};
export type DataLari = { tahun: number; lari: Lari[]; profil?: Profil };
export type V3 = [number, number, number];

export const jepit = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const campur = (a: number, b: number, p: number) => a + (b - a) * p;
export const halus = (p: number) => {
  const x = jepit(p);
  return x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
};
export const keluar = (p: number) => 1 - (1 - jepit(p)) ** 3;
export const seg = (t: number, a: number, b: number) => jepit((t - a) / (b - a));
const RAD = Math.PI / 180;

// --- Dunia: 1 unit = 1 piksel di z=0; (0,0,0) = tengah layar; y ke atas, z ke penonton ---
export const JARAK_KAMERA = 2200;
export const R_BOLA = 305;
/** pusat bola & poros kamera (layar Y 825) */
export const POROS: V3 = [0, 135, 0];

// --- Kamera ---
export type Kamera = { angguk: number; toleh: number; zoom: number };
export const kameraPada = (t: number, w: Waktu): Kamera => {
  // [detik, angguk, toleh, zoom]. angguk negatif = kalender rebah menjauh; positif = melihat dari atas.
  const k: [number, number, number, number][] = [
    [0, -36, -9, 0.97],
    [w.hookSelesai, -12, -9, 0.97],
    [campur(w.hookSelesai, w.kalenderSelesai, 0.75), -8, 8, 0.97],
    [w.kalenderSelesai, 0, 0, 1],
    [w.lepas, 0, 0, 1],
    [w.lepas + 0.9, -10, 34, 0.93],
    [w.bolaUtuh + 0.7, 13, 0, 1],
    [w.sorotan + 0.8, 9, -6, 1.04],
    [w.sorotanPulang, 9, -6, 1.04],
    [w.denyut + 0.5, 13, 6, 1],
    [w.total, 16, 14, 0.97],
  ];
  let i = 0;
  while (i < k.length - 2 && t >= k[i + 1][0]) i++;
  const p = halus(seg(t, k[i][0], k[i + 1][0]));
  return {
    angguk: campur(k[i][1], k[i + 1][1], p) * RAD,
    toleh: campur(k[i][2], k[i + 1][2], p) * RAD,
    zoom: campur(k[i][3], k[i + 1][3], p) * (1 + 0.03 * denyutPada(t, w)),
  };
};

/** titik dunia -> titik dilihat kamera, relatif terhadap poros */
export const lihat = (p: V3, c: Kamera): V3 => {
  const x = p[0] - POROS[0];
  const y = p[1] - POROS[1];
  const z = p[2] - POROS[2];
  const x1 = x * Math.cos(c.toleh) + z * Math.sin(c.toleh);
  const z1 = -x * Math.sin(c.toleh) + z * Math.cos(c.toleh);
  return [
    x1 * c.zoom,
    (y * Math.cos(c.angguk) - z1 * Math.sin(c.angguk)) * c.zoom,
    (y * Math.sin(c.angguk) + z1 * Math.cos(c.angguk)) * c.zoom,
  ];
};
/** hasil lihat() -> piksel layar */
export const keLayar = (q: V3): [number, number] => {
  const s = JARAK_KAMERA / (JARAK_KAMERA - (q[2] + POROS[2]));
  return [540 + (q[0] + POROS[0]) * s, 960 - (q[1] + POROS[1]) * s];
};

/** 0..1: menyala cepat 0,2 dtk lalu turun 1,5 dtk */
export const denyutPada = (t: number, w: Waktu) =>
  t < w.denyut ? 0 : keluar((t - w.denyut) / 0.2) * (1 - halus((t - w.denyut - 0.2) / 1.5));

// --- Waktu tiap lari ---
export const DURASI_GAMBAR = 1.15;
/** rute pertama sudah menyala di frame 0 */
const MAJU = 0.3;
export const mulaiLari = (i: number, n: number, w: Waktu) => {
  const u = n > 1 ? i / (n - 1) : 0;
  return -MAJU + (w.kalenderSelesai - DURASI_GAMBAR + MAJU) * (0.75 * u + 0.25 * u ** 3);
};
export const progresLari = (t: number, i: number, n: number, w: Waktu) => {
  const a = mulaiLari(i, n, w);
  return halus(seg(t, a, a + DURASI_GAMBAR)) * 0.5 + seg(t, a, a + DURASI_GAMBAR) * 0.5;
};

export const angkaPada = (d: DataLari, t: number, w: Waktu) => {
  const n = d.lari.length;
  const h = { jarak: 0, waktu: 0, tanjakan: 0, jumlah: 0 };
  d.lari.forEach((l, i) => {
    const p = progresLari(t, i, n, w);
    h.jarak += l.jarak * p;
    h.waktu += l.waktu * p;
    h.tanjakan += l.tanjakan * p;
    h.jumlah += p >= 1 ? 1 : 0;
  });
  return h;
};

// --- Kalender: 3 x 4 kotak, layar X 72-1008, Y 350-1150 ---
export const KOTAK = { w: 298, h: 188 };
export const pusatKotak = (bulan: number): V3 => {
  const k = (bulan - 1) % 3;
  const b = Math.floor((bulan - 1) / 3);
  return [(k - 1) * 319, 210 + (1.5 - b) * 204, 0];
};

export type Jalur = {
  kalender: V3[];
  /** titik pada bola radius 1, sebelum diputar */
  bola: V3[];
  bentuk: [number, number][];
  indeks: number;
  urut: number;
  bulan: number;
  sorotan: boolean;
};

export const susunJalur = (d: DataLari): Jalur[] => {
  const ada = d.lari.map((l, i) => ({ l, i })).filter((x) => x.l.rute);
  const n = ada.length;
  // makin sedikit rute, makin besar tiap rute di bola
  const lebar = jepit(2.35 / Math.sqrt(n), 0.3, 0.8);
  return ada.map(({ l, i }, urut) => {
    const rute = l.rute as [number, number][];
    const sebulan = ada.filter((x) => x.l.bulan === l.bulan);
    const ke = sebulan.findIndex((x) => x.i === i);
    const kolom = Math.ceil(Math.sqrt(sebulan.length * 1.9));
    const baris = Math.ceil(sebulan.length / kolom);
    const [aw, ah] = [KOTAK.w - 36, KOTAK.h - 62];
    const c = pusatKotak(l.bulan);
    const diBaris = Math.floor(ke / kolom) === baris - 1 ? sebulan.length - (baris - 1) * kolom : kolom;
    const px = c[0] + (((ke % kolom) + 0.5) / diBaris - 0.5) * aw;
    const py = c[1] - 14 - ((Math.floor(ke / kolom) + 0.5) / baris - 0.5) * ah;
    const skala = Math.min(aw / kolom, ah / baris) / 2;
    // arah merata di bola (spiral Fibonacci)
    const y = 1 - (2 * (urut + 0.5)) / n;
    const s = Math.sqrt(1 - y * y);
    const a = urut * Math.PI * (3 - Math.sqrt(5));
    const arah: V3 = [s * Math.sin(a), y, s * Math.cos(a)];
    const e1: V3 = [Math.cos(a), 0, -Math.sin(a)];
    const e2: V3 = [
      arah[1] * e1[2] - arah[2] * e1[1],
      arah[2] * e1[0] - arah[0] * e1[2],
      arah[0] * e1[1] - arah[1] * e1[0],
    ];
    return {
      indeks: i,
      urut,
      bulan: l.bulan,
      sorotan: l.sorotan,
      bentuk: rute,
      kalender: rute.map(([u, v]): V3 => [px + u * skala, py + v * skala, 0]),
      bola: rute.map(([u, v]): V3 => {
        const r = Math.hypot(u, v) || 1e-6;
        const th = r * lebar;
        const k = Math.sin(th) / r;
        return [0, 1, 2].map((j) => arah[j] * Math.cos(th) + (e1[j] * u + e2[j] * v) * k) as V3;
      }),
    };
  });
};

// --- Putaran bola: tanah di puncak bergerak ke belakang pelari ---
export const ARAH_PELARI = 40 * RAD;
const SUMBU: V3 = [-Math.sin(ARAH_PELARI), 0, Math.cos(ARAH_PELARI)];
const LAJU = 20 * RAD;
export const sudutBola = (t: number, w: Waktu) => Math.max(0, t - w.lepas) * LAJU;
export const putar = (p: V3, a: number): V3 => {
  const [c, s] = [Math.cos(a), Math.sin(a)];
  const k = SUMBU;
  const d = (k[0] * p[0] + k[1] * p[1] + k[2] * p[2]) * (1 - c);
  return [
    p[0] * c + (k[1] * p[2] - k[2] * p[1]) * s + k[0] * d,
    p[1] * c + (k[2] * p[0] - k[0] * p[2]) * s + k[1] * d,
    p[2] * c + (k[0] * p[1] - k[1] * p[0]) * s + k[2] * d,
  ];
};

export const terbangPada = (t: number, urut: number, n: number, w: Waktu) => {
  const a = w.lepas + (n > 1 ? urut / (n - 1) : 0) * 0.6;
  return halus(seg(t, a, a + (w.bolaUtuh - w.lepas - 0.6)));
};

/** 0 = menempel di bola, 1 = besar di depan */
export const sorotPada = (t: number, w: Waktu) =>
  halus(seg(t, w.sorotan, w.sorotan + 0.6)) * (1 - halus(seg(t, w.sorotanPulang, w.denyut)));
export const gambarSorot = (t: number, w: Waktu) => halus(seg(t, w.sorotan + 0.5, w.sorotan + 1.6));

const SOROT_R = 235;
const SOROT_Z = 340;

export type TitikTampil = { x: number; y: number; terang: number };
/** posisi layar semua titik satu rute; terang 0..1 (sisi belakang bola redup) */
export const titikRute = (j: Jalur, n: number, t: number, w: Waktu, c: Kamera, angkat: number): TitikTampil[] => {
  const p = terbangPada(t, j.urut, n, w);
  const a = sudutBola(t, w);
  const sorot = j.sorotan ? sorotPada(t, w) : 0;
  const lengkung = Math.sin(Math.PI * p) * 170;
  return j.bentuk.map((b, i) => {
    let d: V3 = [j.kalender[i][0], j.kalender[i][1], angkat];
    let terang = 1;
    if (p > 0) {
      const g = putar(j.bola[i], a);
      d = [
        campur(d[0], POROS[0] + g[0] * R_BOLA, p),
        campur(d[1], POROS[1] + g[1] * R_BOLA, p),
        campur(d[2], POROS[2] + g[2] * R_BOLA, p) + lengkung,
      ];
    }
    let q = lihat(d, c);
    if (p > 0) {
      const depan = jepit((q[2] / (R_BOLA * c.zoom) + 0.25) / 0.5);
      terang = campur(1, campur(0.14, 1, depan), p);
    }
    if (sorot > 0) {
      q = [campur(q[0], b[0] * SOROT_R, sorot), campur(q[1], b[1] * SOROT_R, sorot), campur(q[2], SOROT_Z, sorot)];
      terang = campur(terang, 1, sorot);
    }
    const [x, y] = keLayar(q);
    return { x, y, terang };
  });
};

import React from "react";
import { Easing } from "remotion";
import { HALUS, L, W, campurTitik, type Titik } from "../gaya";
import { KETUK, PADAM, PUNCAK, padamDi } from "../waktu";
import { butir } from "./Abu";
import { Kanvas } from "./Teks";
import {
  pagi,
  EKG_X,
  geserBurung,
  jendelaLayar,
  kartuTelepon,
  kepalaRasi,
  permukaan,
  ujungJarum,
  yKabel,
} from "./tata";

const LEMBUT = Easing.inOut(Easing.sin);

/** Jalur pemandu di layar: [frame, x, y]. Dua kunci bernilai sama = hinggap. */
const JALUR: [number, number, number][] = [
  [130, 540, 1000], [158, 540, 960], [204, 540, 900], // 1: berkumpul, masuk ke gerhana
  [240, 660, 800], [268, 740, 646], [330, 740, 646], [368, 700, 752], [400, 700, 752], // 2: di matahari kartu
  [420, 690, 1240], [442, 560, 1150], // 2 → 3: jatuh
  [641, 780, 420], [642, 900, 400], [656, 905, 384], [792, 905, 384], // 4: di sudut kartu siaran
  [836, 700, 560], [866, 560, 900], // 5
  [985, 690, 900], [1030, 650, 1010], [1052, 430, 820], // 5 → 6
  [1226, 330, 520], [1262, 420, 470], [1300, 540, 640], // 6 → 7
  [1345, 540, 900], [1440, 540, 900], [1486, 600, 520], // 7: di antara rasi
  [1520, 900, 400], [1566, 985, 660], [1612, 780, 1010], [1648, 560, 790], [1670, 540, 770], // 8: mengitari bumi
  [1850, 560, 470], [1878, 600, 700], // 9
  [1916, 676, 846], [2040, 676, 846], [2088, 560, 900], // 10: di bahunya
  [2114, 700, 880], [2136, 830, 850], [2168, 250, 850], // 11: singgah di kursi kosong
  [2206, 900, 700], [2254, 720, 900], [2296, 540, 560], // 11: ke ponsel
  [2316, 200, 290], [2400, 400, 290], [2460, 420, 420], [2478, 510, 980], [2504, 540, 900], // 12: foto profil
  [2532, 556, 818], [2676, 556, 818], [2711, 540, 940], // 13: di dadanya
  [2930, 620, 420], [2996, 540, 470], [3050, 540, 500], [3080, 540, 850], [3094, 540, 862], [3106, 540, 1210], // 14-15: di dalam air mata
  [3146, 540, 900], [3166, 600, 700], [3322, 540, 740], [3346, 540, 820], // 16: terkurung lipatan
  [3376, 540, 780], [3445, 600, 760], [3505, 735, 800], [3530, 690, 940], // 17: tertahan di celah pintu
  [3570, 540, 760], [3636, 540, 520], [3700, 720, 600], [3764, 380, 600], // 18: menari
  [3806, 540, 620], [3870, 420, 560], [3950, 470, 620], [3992, 480, 720], // 19
  [4026, 540, 1010], [4188, 540, 1010], // 20: di dadanya
];
const JF = JALUR.map((j) => j[0]);
const JX = JALUR.map((j) => j[1]);
const JY = JALUR.map((j) => j[2]);

/** Bagian ketika pemandu menempel pada benda yang bergerak: [mulai, tiba, lepas, selesai]. */
const TEMPEL: { w: [number, number, number, number]; di: (f: number) => Titik }[] = [
  {
    w: [432, 450, 622, 641],
    di: (f) => {
      const x = L(f, [432, 641], [520, 800]);
      return { x, y: Math.max(400, Math.min(1180, permukaan(x, f) - 26)) };
    },
  },
  {
    w: [846, 866, 955, 988],
    di: (f) => {
      const k = kartuTelepon(f);
      const a = f * 0.075;
      return { x: 540 + 104 * k.skala * Math.cos(a), y: k.y + 270 * k.skala + 74 * k.skala * Math.sin(a) };
    },
  },
  {
    w: [1056, 1086, 1212, 1236],
    di: (f) => ({ x: 275 + geserBurung(f), y: yKabel(0, 275, f) - 24 }),
  },
  { w: [1664, 1706, 1826, 1856], di: ujungJarum },
  { w: [2714, 2736, 2896, 2924], di: (f) => ({ x: EKG_X + 20, y: 800 - 190 * Math.sin(((f - 2712) / KETUK) * Math.PI) ** 2 }) },
];

export const pemandu = (f: number): Titik => {
  let p: Titik = { x: L(f, JF, JX, LEMBUT), y: L(f, JF, JY, LEMBUT) };
  for (const t of TEMPEL) {
    if (f > t.w[0] && f < t.w[3]) p = campurTitik(p, t.di(f), L(f, t.w, [0, 1, 1, 0], HALUS));
  }
  return {
    x: p.x + 8 * Math.sin(f / 17) + 4 * Math.sin(f / 7.3),
    y: p.y + 8 * Math.sin(f / 13 + 1) + 4 * Math.sin(f / 6.1),
  };
};

/** Sisa hidup percikan ke-i: 1 menyala, 0 padam. Urutan: istri, anak, wajahnya, dirinya. */
export const hidup = (i: number, f: number, padam = PADAM) => {
  const p = padamDi(i, f, padam);
  if (f >= PUNCAK && f < PUNCAK + 14) return L(f, [PUNCAK, PUNCAK + 14], [i === 3 ? 1 : 0, 1]);
  if (f <= p - 10) return 1;
  if (f >= p + 28) return 0;
  return L(f, [p - 10, p + 28], [1, 0]) * (0.7 + 0.3 * Math.sin((f - p) * 1.3));
};

const percik = (i: number, f: number, padam = PADAM): Titik => {
  const g = pemandu(f);
  const a = f * 0.085 + (i * Math.PI) / 2;
  // Di puncak lagu keempatnya menari lebar.
  const r = 25 + 5 * Math.sin(f / 11 + i) + 150 * L(f, [3556, 3610, 3750, 3800], [0, 1, 1, 0], HALUS);
  let p: Titik = { x: g.x + r * Math.cos(a), y: g.y + r * 0.8 * Math.sin(a) };

  // Adegan 1: terbang melingkar dari jendelanya sendiri.
  const jendela = L(f, [80 + i * 7, 138 + i * 4], [1, 0], HALUS);
  if (jendela > 0) {
    const busur = Math.sin(Math.PI * jendela);
    const j = campurTitik(p, jendelaLayar(i), jendela);
    const s = i % 2 ? 1 : -1;
    p = { x: j.x + s * 190 * busur, y: j.y + 60 * Math.sin(2 * Math.PI * jendela) * s };
  }
  // Adegan 7: menjadi kepala sosoknya di rasi. Istrinya sudah padam, tempatnya kosong.
  if (i === 1 && f > 1330 && f < 1466) {
    p = campurTitik(p, kepalaRasi(i, f), L(f, [1330 + i * 4, 1362 + i * 4, 1436, 1464], [0, 1, 1, 0], HALUS));
  }
  // Menjauh dari kelompok sebelum padam.
  const lepas = L(f, [padamDi(i, f, padam) - 22, padamDi(i, f, padam) + 30], [0, 1]);
  return { x: p.x + 190 * lepas, y: p.y + 60 * Math.sin(Math.PI * lepas * 0.8) + 170 * lepas * lepas };
};

/** Potongan keras: ekor cahaya tidak boleh melompati frame ini. */
const POTONGAN = [642, PUNCAK];

export const Cahaya: React.FC<{ f: number; padam?: number[] }> = ({ f, padam = PADAM }) => {
  const muncul = L(f, [70, 92], [0, 1]);
  if (muncul <= 0) return null;
  const batas = POTONGAN.filter((c) => c <= f).pop() ?? 0;
  return (
    <Kanvas>
      <defs>
        <radialGradient id="cahaya-keluarga">
          <stop offset="0%" stopColor={W.keluarga} stopOpacity={0.75} />
          <stop offset="35%" stopColor={W.keluarga} stopOpacity={0.24} />
          <stop offset="100%" stopColor={W.keluarga} stopOpacity={0} />
        </radialGradient>
      </defs>
      {PADAM.map((_, i) => {
        const n = hidup(i, f, padam) * muncul;
        if (n <= 0.01) return null;
        const p = percik(i, f, padam);
        let ekor = "";
        for (let k = 1; k <= 13; k++) {
          const ff = f - k * 1.5;
          if (ff < batas) break;
          const e = percik(i, ff, padam);
          ekor += butir(e.x, e.y + k * 0.8, 9 * (1 - k / 15));
        }
        return (
          <g key={i} opacity={n}>
            <path d={ekor} fill={W.keluarga} opacity={0.5} />
            <circle cx={p.x} cy={p.y} r={62 + 6 * Math.sin(f / 5 + i)} fill="url(#cahaya-keluarga)" />
            <circle cx={p.x} cy={p.y} r={8.5} fill={pagi(f) > 0.5 ? "#F08A12" : "#FFF1D6"} />
          </g>
        );
      })}
    </Kanvas>
  );
};

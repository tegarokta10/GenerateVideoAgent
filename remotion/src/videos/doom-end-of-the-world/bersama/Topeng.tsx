// Topeng rancangan sendiri: lempeng geometris bersegi, tanpa mulut. Tidak meniru desain film atau komik.
import React from "react";
import { random } from "remotion";
import { W, type Titik } from "../gaya";

type Pelat = { nama: string; p: [number, number][]; warna: string };
const cermin = (p: [number, number][]): [number, number][] => p.map(([x, y]) => [-x, y]);

const DAHI: [number, number][] = [[0, -205], [-104, -176], [-146, -62], [-24, -26], [0, -72]];
const PIPI: [number, number][] = [[-146, -44], [-110, -2], [-32, 18], [-16, 46], [-58, 152], [-120, 78]];
const MATA: [number, number][] = [[-120, -34], [-28, -10], [-32, 5], [-106, -13]];

/** Urutan = urutan mengunci di adegan 21. Titik (0,0) kira-kira di antara kedua mata. */
export const PELAT: Pelat[] = [
  { nama: "dagu", p: [[-13, 56], [0, 82], [13, 56], [54, 158], [0, 206], [-54, 158]], warna: "#4E6A5B" },
  { nama: "pipi-kiri", p: PIPI, warna: "#6B8A79" },
  { nama: "pipi-kanan", p: cermin(PIPI), warna: "#3F594B" },
  { nama: "dahi-kiri", p: DAHI, warna: "#86A593" },
  { nama: "dahi-kanan", p: cermin(DAHI), warna: "#557263" },
  { nama: "tengah", p: [[0, -66], [19, -30], [13, 46], [0, 72], [-13, 46], [-19, -30]], warna: "#A9C4B3" },
];
const jalur = (p: [number, number][]) => `M${p.map((t) => t.join(" ")).join("L")}Z`;

/** Dua celah mata yang menyala. */
export const CelahMata: React.FC<{ nyala: number }> = ({ nyala }) => (
  <g opacity={nyala}>
    {[MATA, cermin(MATA)].map((m, i) => (
      <g key={i}>
        <path d={jalur(m)} fill={W.aksen} stroke={W.primer} strokeWidth={14} strokeLinejoin="round" opacity={0.35} />
        <path d={jalur(m)} fill={W.aksen} />
      </g>
    ))}
  </g>
);

/** pasang(i) = seberapa jauh lempeng ke-i sudah terpasang 0..1. */
export const Topeng: React.FC<{ mata?: number; pasang?: (i: number) => number; opacity?: number }> = ({ mata = 0, pasang = () => 1, opacity = 1 }) => (
  <g opacity={opacity}>
    {PELAT.map((l, i) => {
      const t = pasang(i);
      if (t <= 0) return null;
      const cx = l.p.reduce((n, q) => n + q[0], 0) / l.p.length;
      const cy = l.p.reduce((n, q) => n + q[1], 0) / l.p.length;
      const j = (1 - t) * 3.2;
      const dx = (cx || 60) * j;
      const dy = cy * j + (1 - t) * 60;
      return (
        <g key={l.nama} transform={`translate(${dx.toFixed(1)} ${dy.toFixed(1)}) rotate(${((1 - t) * (i % 2 ? 70 : -70)).toFixed(1)} ${cx} ${cy})`} opacity={Math.min(1, t * 2)}>
          <path d={jalur(l.p)} fill={l.warna} stroke="#0B2018" strokeWidth={4} strokeLinejoin="round" />
          <path d={jalur(l.p)} fill="none" stroke="#DDEBDF" strokeWidth={1.5} opacity={0.35} transform={`translate(${cx * 0.04} ${cy * 0.04}) scale(.96)`} />
        </g>
      );
    })}
    <CelahMata nyala={mata} />
  </g>
);

/** Tudung hijau di belakang topeng. */
export const Tudung: React.FC = () => (
  <g>
    <path d="M0 -300C-196 -288 -250 -96 -222 118L-330 420H330L222 118C250 -96 196 -288 0 -300Z" fill="#14603A" stroke="#1FA35C" strokeWidth={4} />
    <path d="M0 -300C-120 -250 -178 -90 -168 110L-230 420H-330L-222 118C-250 -96 -196 -288 0 -300Z" fill="#0F4A2C" />
    <path d="M0 -236C-140 -226 -184 -90 -168 100L-120 250H120L168 100C184 -90 140 -226 0 -236Z" fill="#020A06" />
  </g>
);

const diDalam = (x: number, y: number, p: [number, number][]) => {
  let d = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, yi] = p[i];
    const [xj, yj] = p[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) d = !d;
  }
  return d;
};
/** Titik-titik yang membentuk topeng, untuk abu yang membeku menjadi besi. */
export const titikTopeng = (x0: number, y0: number, s: number): Titik[] => {
  const hasil: Titik[] = [];
  for (let i = 0; i < 1500; i++) {
    const x = -150 + 300 * random(`topeng-x${i}`);
    const y = -206 + 414 * random(`topeng-y${i}`);
    if (PELAT.some((l) => diDalam(x, y, l.p))) hasil.push({ x: x0 + x * s, y: y0 + y * s });
  }
  return hasil;
};

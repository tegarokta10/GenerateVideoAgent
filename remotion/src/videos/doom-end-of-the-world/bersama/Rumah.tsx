import React from "react";
import { W, alfa } from "../gaya";

/** Ukuran asli gambar rumah. Titik dasar = tengah bawah. */
export const RUMAH = { lebar: 320, tinggi: 290 };
/** Tengah tiap jendela relatif ke titik dasar: istri, anak, wajahnya, dirinya. */
export const JENDELA = [
  { x: -78, y: -148 },
  { x: 78, y: -148 },
  { x: -78, y: -62 },
  { x: 78, y: -62 },
];

/** Benteng kecil dengan empat jendela. `nyala` = terang tiap jendela 0..1. Dipakai di dalam <svg>. */
export const Rumah: React.FC<{
  x: number;
  y: number;
  skala?: number;
  nyala: number[];
  badan?: string;
  garis?: string;
  opacity?: number;
}> = ({ x, y, skala = 1, nyala, badan = W.sekunder, garis = alfa(W.primer, 0.55), opacity = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${skala})`} opacity={opacity}>
    {/* benteng tua: menara tengah dan dua menara samping */}
    <path d="M-48 0V-236L0 -330L48 -236V0Z" fill={badan} stroke={garis} strokeWidth={3} strokeLinejoin="round" />
    {[-78, 78].map((m) => (
      <path key={m} d={`M${m - 48} 0V-196H${m - 58}V-214L${m} -284L${m + 58} -214V-196H${m + 48}V0Z`} fill={badan} stroke={garis} strokeWidth={3} strokeLinejoin="round" />
    ))}
    <path d="M-24 0V-70H24V0Z" fill={W.gelap} stroke={garis} strokeWidth={3} />
    {JENDELA.map((j, i) => {
      const n = Math.max(0, Math.min(1, nyala[i] ?? 0));
      return (
        <g key={i} transform={`translate(${j.x} ${j.y})`}>
          {n > 0.02 ? <circle r={62} fill={W.keluarga} opacity={0.13 * n} /> : null}
          <rect x={-27} y={-27} width={54} height={54} fill={W.gelap} stroke={garis} strokeWidth={3} />
          <rect x={-25} y={-25} width={50} height={50} fill={W.keluarga} opacity={n} />
          <path d="M0 -27V27M-27 0H27" stroke={badan} strokeWidth={5} />
        </g>
      );
    })}
  </g>
);

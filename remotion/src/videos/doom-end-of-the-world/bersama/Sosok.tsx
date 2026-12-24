import React from "react";
import { W } from "../gaya";

/** Badan berdiri. Lengan yang diangkat (lambai) tidak digambar lagi di samping badan, jadi tangannya selalu dua. */
const badanBerdiri = (angkat: number) => {
  const kiri = angkat === -1 ? "C-4 -83 -10.5 -83 -11.5 -77L-10 -67" : "C-4 -83 -12 -83 -13.5 -77L-15.5 -49L-12 -48L-10 -67";
  const kanan = angkat === 1 ? "L10 -67L11.5 -77C10.5 -83 4 -83 3 -87Z" : "L10 -67L12 -48L15.5 -49L13.5 -77C12 -83 4 -83 3 -87Z";
  return `M-3 -87${kiri}L-9.5 -46L-8.5 0H-1.5L0 -42L1.5 0H8.5L9.5 -46${kanan}`;
};

/** Siluet tanpa wajah. x/y = tengah bawah. duduk = setengah badan, berdiri = badan penuh. */
export const Sosok: React.FC<{
  x: number;
  y: number;
  tinggi: number;
  pose: "duduk" | "berdiri";
  warna?: string;
  garis?: string;
  /** Kepala menunduk (derajat). */
  tunduk?: number;
  opacity?: number;
  /** Lengan yang diangkat: sisi -1 kiri, 1 kanan; ujung = siku lalu tangan, relatif ke bahu (satuan 1/100 tinggi). */
  lambai?: { sisi: -1 | 1; sudut?: number; ujung?: string };
}> = ({ x, y, tinggi, pose, warna = W.gelap, garis = "none", tunduk = 0, opacity = 1, lambai }) => (
  <g
    transform={`translate(${x} ${y}) scale(${tinggi / 100})`}
    opacity={opacity}
    fill={warna}
    stroke={garis}
    strokeWidth={0.6}
    strokeLinejoin="round"
  >
    {pose === "duduk" ? (
      <>
        <path d="M-8 -74C-9 -66 -29 -65 -33 -54C-38 -40 -37 -16 -31 0H31C37 -16 38 -40 33 -54C29 -65 9 -66 8 -74Z" />
        <g transform={`rotate(${tunduk} 0 -72)`}>
          <path d="M-13 -84C-14 -97 -7 -101 1 -100C10 -100 14 -94 13 -84C12 -75 6 -69 0 -69C-6 -69 -12 -75 -13 -84Z" />
        </g>
      </>
    ) : (
      <>
        <path d={badanBerdiri(lambai?.sisi ?? 0)} />
        {lambai ? (
          <path
            d={`M0 0${lambai.ujung ?? `L${lambai.sisi * 10} -8L${lambai.sisi * 9} -27`}`}
            transform={`translate(${lambai.sisi * 10} -78) rotate(${(lambai.sudut ?? 0).toFixed(1)})`}
            fill="none"
            stroke={warna}
            strokeWidth={4}
            strokeLinecap="round"
          />
        ) : null}
        <g transform={`rotate(${tunduk} 0 -86)`}>
          <path d="M-5.6 -92.5C-6 -98 -3 -100.2 .4 -100C4 -100 6 -97.5 5.6 -92.5C5.2 -88.5 2.6 -85.5 0 -85.5C-2.6 -85.5 -5.2 -88.5 -5.6 -92.5Z" />
        </g>
      </>
    )}
  </g>
);

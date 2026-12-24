import React from "react";
import { FONT, W } from "../gaya";

/** Lapisan SVG selebar layar; koordinatnya sama dengan koordinat dunia 1080x1920. */
export const Kanvas: React.FC<{ style?: React.CSSProperties; children: React.ReactNode }> = ({ style, children }) => (
  <svg
    width={1080}
    height={1920}
    viewBox="0 0 1080 1920"
    style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...style }}
  >
    {children}
  </svg>
);

export type Huruf = {
  teks: string;
  /** Tengah mendatar. */
  x: number;
  /** Garis dasar huruf. Tinggi huruf kapital = 0,8 x ukuran. */
  y: number;
  ukuran: number;
};

/** Kata kunci besar dengan font judul. Dipakai di dalam <Kanvas>. */
export const TeksBesar: React.FC<Huruf & { warna?: string; opacity?: number; transform?: string }> = ({
  teks,
  x,
  y,
  ukuran,
  warna = W.terang,
  opacity = 1,
  transform,
}) => (
  <text
    x={x}
    y={y}
    textAnchor="middle"
    fontFamily={FONT.judul}
    fontWeight={800}
    fontSize={ukuran}
    fill={warna}
    opacity={opacity}
    transform={transform}
  >
    {teks}
  </text>
);

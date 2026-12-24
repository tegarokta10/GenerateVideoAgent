import React from "react";
import { FONT, L, W } from "../gaya";
import { HENING } from "../waktu";
import { pagi } from "./tata";

/** Watermark TV. + TEGAR VIRDAN, kanan atas. Hilang hanya saat layar hening dan ketika kredit penutup muncul. */
export const Watermark: React.FC<{ f: number }> = ({ f }) => {
  if (f >= HENING[0] && f < HENING[1]) return null;
  const terang = pagi(f) > 0.5;
  return (
    <div
      style={{
        position: "absolute",
        top: 146,
        right: 64,
        textAlign: "right",
        whiteSpace: "nowrap",
        opacity: 0.72 * L(f, [4932, 4946], [1, 0]),
        color: terang ? W.sekunder : W.terang,
        textShadow: terang ? undefined : "0 1px 8px rgba(0,0,0,0.55)",
      }}
    >
      <div style={{ fontFamily: FONT.judul, fontWeight: 800, fontSize: 38, lineHeight: 1 }}>
        TV<span style={{ color: terang ? W.primer : W.aksen }}>.</span>
      </div>
      <div style={{ fontFamily: FONT.isi, fontWeight: 700, fontSize: 15, lineHeight: 1, letterSpacing: "0.14em", marginRight: "-0.14em" }}>TEGAR VIRDAN</div>
    </div>
  );
};

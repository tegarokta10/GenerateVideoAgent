import React from "react";
import { FONT, L, TIBA, W, alfa } from "../gaya";
import { FPS, PADAM, HENING, KETUK, PUNCAK, TOTAL, padamDi } from "../waktu";
import { Rumah } from "./Rumah";
import { Kanvas } from "./Teks";
import { pagi } from "./tata";

/** Terang jendela ke-i: menyala, berkedip sebentar, lalu padam. */
export const nyalaJendela = (f: number) =>
  PADAM.map((_, i) => {
    // Adegan 24: cahaya pulang ke kursinya (urutan Ibu, Ayah, Adik, Si Bungsu).
    if (f >= HENING[1]) return 0.85 * L(f, [4574 + [1, 0, 2, 3][i] * KETUK, 4594 + [1, 0, 2, 3][i] * KETUK], [0, 1]);
    const p = padamDi(i, f);
    if (f >= PUNCAK && f < PUNCAK + 14) return L(f, [PUNCAK, PUNCAK + 14], [i === 3 ? 1 : 0, 1]);
    if (f < p - 8) return 1;
    if (f > p + 24) return 0;
    const kedip = 0.55 + 0.45 * Math.sin((f - p) * 1.1);
    return L(f, [p - 8, p + 24], [1, 0]) * kedip;
  });

/** Judul, rumah kecil (sisa cahaya), waktu, dan garis kemajuan. Tidak ikut kamera. */
export const Kerangka: React.FC<{ f: number }> = ({ f }) => {
  const detik = Math.floor(f / FPS);
  const tinta = pagi(f) > 0.5 ? W.sekunder : W.terang;
  if (f >= HENING[0] && f < HENING[1]) return null;
  const tampil = L(f, [120, 150, 4716, 4756], [0, 1, 1, 0]) * (f < HENING[0] ? 1 : L(f, [4384, 4420], [0, 1]));
  // Rumah kecil membesar sesaat ketika satu jendela padam.
  const tekan = PADAM.reduce((n, p) => Math.max(n, L(f, [p - 10, p, p + 40], [0, 1, 0], TIBA)), 0);
  const teks: React.CSSProperties = {
    position: "absolute",
    top: 78,
    fontFamily: FONT.mono,
    fontSize: 25,
    letterSpacing: 2,
    color: alfa(tinta, 0.78),
  };
  return (
    <div style={{ opacity: tampil }}>
      <div style={{ ...teks, left: 64 }}>THE END OF THE WORLD</div>
      <div style={{ ...teks, right: 64 }}>{`${Math.floor(detik / 60)}:${String(detik % 60).padStart(2, "0")}`}</div>
      <Kanvas>
        <Rumah x={540} y={118} skala={0.2 + 0.09 * tekan} nyala={nyalaJendela(f)} garis={alfa(tinta, 0.6)} />
        <rect x={64} y={134} width={952} height={2} fill={alfa(tinta, 0.16)} />
        <rect x={64} y={134} width={(952 * f) / TOTAL} height={2} fill={alfa(tinta, 0.7)} />
      </Kanvas>
    </div>
  );
};

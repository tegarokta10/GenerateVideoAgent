// Caption gaya seri Cerita Suka-Suka (dari rapat-gta-7): 2-4 kata per potongan, putih bergaris tepi gelap, kata lucu kuning & melompat,
// tepi bawah Y 1500, maks 2 baris. Ucapan tokoh (dialog) memakai tanda kutip seperti di transkrip.
import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import type { Kata } from "../../../lib/transkrip";
import { FPS, GAYA, KATA_KUNCI } from "./gaya";

const bersih = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

/** potong per 2-4 kata; berhenti di tanda baca, jangan lebih dari ±26 karakter per baris x 2 */
const potong = (kata: Kata[]) => {
  const hasil: Kata[][] = [];
  let cur: Kata[] = [];
  const panjang = (k: Kata[]) => k.reduce((n, x) => n + x.kata.length + 1, 0);
  kata.forEach((k, i) => {
    cur.push(k);
    const akhirKalimat = /[.!?,:…]["”]?$/.test(k.kata);
    const jeda = i + 1 < kata.length && kata[i + 1].mulai - k.selesai > 0.35;
    // ganti pembicara (kata berakhir/diawali tanda kutip) atau jeda panjang = potongan baru, supaya dialog & narasi tidak bercampur
    const gantiSuara = /["”]$/.test(k.kata) || (i + 1 < kata.length && /^["“]/.test(kata[i + 1].kata));
    const jedaPanjang = i + 1 < kata.length && kata[i + 1].mulai - k.selesai > 0.6;
    if (cur.length >= 4 || gantiSuara || jedaPanjang || (cur.length >= 2 && (akhirKalimat || jeda)) || panjang(cur) > 22) {
      hasil.push(cur); cur = [];
    }
  });
  if (cur.length) hasil.push(cur);
  return hasil;
};

export const CaptionKartun: React.FC<{ kata: Kata[] }> = ({ kata }) => {
  const f = useCurrentFrame(), t = f / FPS;
  const potongan = useMemo(() => potong(kata), [kata]);
  const idx = potongan.findIndex((p, i) => t >= (i === 0 ? 0 : p[0].mulai - 0.05) && t < (potongan[i + 1]?.[0].mulai ?? p[p.length - 1].selesai + 0.6) - 0.05);
  if (idx < 0) return null;
  const p = potongan[idx];
  const masuk = idx === 0 ? 1 : Math.min(1, (t - (p[0].mulai - 0.05)) * 8); // potongan pertama langsung tampil (sambungan loop)
  return (
    <div style={{ position: "absolute", left: 80, right: 80, bottom: 1920 - GAYA.captionBawah, display: "flex", flexWrap: "wrap", justifyContent: "center",
      gap: "0 18px", fontFamily: GAYA.font, fontWeight: 800, fontSize: GAYA.captionUkuran, lineHeight: 1.15, textAlign: "center",
      transform: `scale(${0.85 + 0.15 * masuk})`, opacity: masuk, transformOrigin: "50% 100%" }}>
      {p.map((k, i) => {
        const kunci = KATA_KUNCI.includes(bersih(k.kata));
        const aktif = t >= k.mulai;
        const lompat = kunci && aktif ? Math.max(0, Math.sin(Math.min(1, (t - k.mulai) * 5) * Math.PI)) * 14 : 0;
        return (
          <span key={i} style={{ color: kunci && aktif ? GAYA.accent : "#ffffff", WebkitTextStroke: `${GAYA.captionGaris * 2}px ${GAYA.dark}`, paintOrder: "stroke",
            textShadow: `4px 5px 0 ${GAYA.dark}`, display: "inline-block", transform: `translateY(${-lompat}px)` }}>
            {k.kata}
          </span>
        );
      })}
    </div>
  );
};

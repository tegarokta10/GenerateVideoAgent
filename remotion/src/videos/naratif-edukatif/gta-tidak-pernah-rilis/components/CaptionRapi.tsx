import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { Kata } from "../../../../lib/transkrip";
import { FONT, GAYA } from "../gaya";

/**
 * Caption rapi khusus video ini:
 * - dipotong per KALIMAT (tidak pernah menyambung dua kalimat dalam satu tampilan),
 * - tiap tampilan maks 2 baris × 28 karakter (Poppins 800 54 px ≈ 907 px, muat di ruang 920 px),
 *   kalimat panjang dibagi rata, titik potong baris dipilih agar kedua baris seimbang,
 * - Poppins 800, 54 px, tepi bawah Y 1500, kata kunci accent, kata yang sedang diucap sedikit membesar.
 */
type Halaman = { baris: Kata[][]; mulai: number; selesai: number };

const bersih = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const panjang = (ks: Kata[]) => ks.reduce((n, k, i) => n + k.kata.length + (i ? 1 : 0), 0);

const bagiBaris = (ks: Kata[], maks: number): Kata[][] => {
  if (panjang(ks) <= maks) return [ks];
  let terbaik = 1;
  let skor = Infinity;
  for (let i = 1; i < ks.length; i++) {
    const a = panjang(ks.slice(0, i));
    const b = panjang(ks.slice(i));
    const s = Math.max(a, b);
    if (s < skor) {
      skor = s;
      terbaik = i;
    }
  }
  return [ks.slice(0, terbaik), ks.slice(terbaik)];
};

const buatHalaman = (kata: Kata[], perBaris: number): Halaman[] => {
  // 1) kalimat
  const kalimat: Kata[][] = [];
  let kini: Kata[] = [];
  for (const k of kata) {
    kini.push(k);
    if (/[.?!]$/.test(k.kata)) {
      kalimat.push(kini);
      kini = [];
    }
  }
  if (kini.length) kalimat.push(kini);

  // 2) tiap kalimat → dibagi RATA ke n tampilan (n sekecil mungkin) sampai tiap tampilan muat 2 baris
  const muat = (ks: Kata[]) => bagiBaris(ks, perBaris).every((b) => panjang(b) <= perBaris);
  const hasil: Halaman[] = [];
  for (const kal of kalimat) {
    let potongan: Kata[][] = [kal];
    for (let n = 1; n <= kal.length; n++) {
      const target = panjang(kal) / n;
      const pot: Kata[][] = [];
      let p: Kata[] = [];
      let acc = 0;
      for (const k of kal) {
        if (p.length && pot.length < n - 1 && acc + k.kata.length / 2 > target * (pot.length + 1)) {
          pot.push(p);
          p = [];
        }
        p.push(k);
        acc += k.kata.length + 1;
      }
      pot.push(p);
      potongan = pot;
      if (pot.every(muat)) break;
    }
    for (const ks of potongan) {
      hasil.push({ baris: bagiBaris(ks, perBaris), mulai: ks[0].mulai, selesai: ks[ks.length - 1].selesai });
    }
  }
  return hasil;
};

export const CaptionRapi: React.FC<{ kata: Kata[]; kataKunci: string[]; batasBawah?: number; ukuran?: number }> = ({
  kata,
  kataKunci,
  batasBawah = GAYA.captionBatasBawah,
  ukuran = 54,
}) => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const t = frame / fps;
  const halaman = useMemo(() => buatHalaman(kata, 28), [kata]);
  const kunci = useMemo(() => new Set(kataKunci), [kataKunci]);

  const i = halaman.findIndex((h, idx) => {
    const akhir = Math.min(h.selesai + 0.4, halaman[idx + 1]?.mulai ?? Infinity);
    return t >= h.mulai - 0.05 && t < akhir;
  });
  if (i < 0) return null;
  const h = halaman[i];
  const masuk = Math.min(1, (t - (h.mulai - 0.05)) / 0.12);

  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        right: 80, // ruang teks 920 px
        bottom: height - batasBawah,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: FONT.poppins,
        fontWeight: 800,
        fontSize: ukuran,
        lineHeight: 1.2,
        textAlign: "center",
        color: GAYA.white,
        textShadow: "0 4px 12px rgba(0,0,0,0.6)",
        opacity: masuk,
        transform: `translateY(${(1 - masuk) * 10}px)`,
      }}
    >
      {h.baris.map((b, bi) => (
        <div key={bi} style={{ whiteSpace: "nowrap" }}>
          {b.map((k, ki) => {
            const aktif = t >= k.mulai && t < k.selesai;
            return (
              <span
                key={ki}
                style={{
                  display: "inline-block",
                  marginRight: ki < b.length - 1 ? "0.26em" : 0,
                  color: kunci.has(bersih(k.kata)) ? GAYA.accent : GAYA.white,
                  transform: `translateY(${aktif ? -4 : 0}px) scale(${aktif ? 1.06 : 1})`,
                }}
              >
                {k.kata}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

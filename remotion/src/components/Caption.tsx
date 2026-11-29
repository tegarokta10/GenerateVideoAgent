import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "../brand";
import type { Kata } from "../lib/transkrip";

type Props = {
  kata: Kata[];
  /** Kata kunci yang disorot (huruf kecil, tanpa tanda baca). */
  kataKunci?: string[];
  /** Tepi bawah caption (Y, piksel). Default dari karakteristik: 1500. */
  batasBawah?: number;
  /** Karakter per baris (±32). */
  karakterPerBaris?: number;
  /** Maksimal baris (2). */
  maksBaris?: number;
  warnaTeks?: string;
  warnaSorot?: string;
  warnaAktif?: string;
  fontSize?: number;
  fontFamily?: string;
};

const bersih = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

/** Kelompokkan kata menjadi halaman: tiap halaman maks `maksBaris` baris. */
const buatHalaman = (kata: Kata[], perBaris: number, maksBaris: number): Kata[][][] => {
  const halaman: Kata[][][] = [];
  let baris: Kata[][] = [[]];
  let panjang = 0;
  for (const k of kata) {
    const tambah = k.kata.length + (panjang ? 1 : 0);
    if (panjang + tambah > perBaris && baris[baris.length - 1].length) {
      if (baris.length >= maksBaris) {
        halaman.push(baris);
        baris = [[]];
      } else {
        baris.push([]);
      }
      panjang = 0;
    }
    baris[baris.length - 1].push(k);
    panjang += k.kata.length + (panjang ? 1 : 0);
  }
  if (baris[0].length) halaman.push(baris);
  return halaman;
};

export const Caption: React.FC<Props> = ({
  kata,
  kataKunci = [],
  batasBawah = brand.captionBatasBawah,
  karakterPerBaris = 32,
  maksBaris = 2,
  warnaTeks = brand.light,
  warnaSorot = brand.accent,
  warnaAktif = brand.secondary,
  fontSize = 64,
  fontFamily = brand.fontCaption,
}) => {
  const frame = useCurrentFrame();
  const { fps, height } = useVideoConfig();
  const t = frame / fps;

  const halaman = useMemo(
    () => buatHalaman(kata, karakterPerBaris, maksBaris),
    [kata, karakterPerBaris, maksBaris],
  );

  // Halaman aktif: halaman terakhir yang kata pertamanya sudah mulai.
  let aktif = -1;
  halaman.forEach((h, i) => {
    if (h[0][0].mulai <= t) aktif = i;
  });
  if (aktif < 0) return null;
  const h = halaman[aktif];
  const akhir = h[h.length - 1][h[h.length - 1].length - 1].selesai;
  if (t > akhir + 0.6) return null;

  const kunci = new Set(kataKunci.map(bersih));

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        bottom: height - batasBawah,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily,
        fontWeight: 700,
        fontSize,
        lineHeight: 1.25,
        textAlign: "center",
        textShadow: "0 4px 16px rgba(0,0,0,0.55)",
      }}
    >
      {h.map((baris, bi) => (
        <div key={bi}>
          {baris.map((k, ki) => {
            const sedangDiucap = t >= k.mulai && t < k.selesai;
            const warna = sedangDiucap
              ? warnaAktif
              : kunci.has(bersih(k.kata))
                ? warnaSorot
                : warnaTeks;
            return (
              <span
                key={ki}
                style={{
                  color: warna,
                  display: "inline-block",
                  marginRight: "0.28em",
                  transform: sedangDiucap ? "scale(1.08)" : "scale(1)",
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

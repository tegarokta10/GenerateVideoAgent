import React from "react";
import { FONT, L, TIBA, W, alfa } from "../gaya";
import { BARIS, HENING, type Kata } from "../waktu";

const MAKS = 32;

/** Pecah satu baris lirik menjadi maksimal 2 baris yang seimbang. */
const pecah = (kata: Kata[]): Kata[][] => {
  const panjang = (k: Kata[]) => k.map((x) => x.teks).join(" ").length;
  if (panjang(kata) <= MAKS) return [kata];
  let terbaik = 1;
  for (let i = 1; i < kata.length; i++) {
    const beda = (n: number) => Math.abs(panjang(kata.slice(0, n)) - panjang(kata.slice(n)));
    if (beda(i) < beda(terbaik)) terbaik = i;
  }
  return [kata.slice(0, terbaik), kata.slice(terbaik)];
};

const HALAMAN = BARIS.map((kata, i) => {
  const selesai = kata[kata.length - 1].selesai;
  const berikut = BARIS[i + 1]?.[0].mulai ?? Infinity;
  return {
    baris: pecah(kata),
    masuk: kata[0].mulai > HENING[0] ? HENING[1] : kata[0].mulai - 10,
    // Baris sebelum hening ikut hilang saat layar menjadi hitam.
    keluar: Math.min(selesai + 26, berikut - 10, kata[0].mulai < HENING[0] ? HENING[0] : Infinity),
  };
});

/** Lirik kata per kata. Tepi bawah di Y 1500 (karakteristik.md). */
export const LirikBerjalan: React.FC<{ f: number }> = ({ f }) => {
  const h = HALAMAN.find((x) => f >= x.masuk && f < x.keluar);
  if (!h) return null;
  const tampil = L(f, [h.masuk, h.masuk + 9], [0, 1], TIBA) * L(f, [h.keluar - 8, h.keluar], [1, 0]);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 1920 - 1500,
        display: "flex",
        justifyContent: "center",
        opacity: tampil,
        transform: `translateY(${(1 - tampil) * 14}px)`,
      }}
    >
      <div
        style={{
          padding: "14px 34px 18px",
          borderRadius: 30,
          background: alfa(W.gelap, 0.62),
          fontFamily: FONT.isi,
          fontWeight: 700,
          fontSize: 48,
          lineHeight: 1.28,
          textAlign: "center",
          whiteSpace: "nowrap",
        }}
      >
        {h.baris.map((baris, bi) => (
          <div key={bi}>
            {baris.map((k, ki) => {
              const akhir = Math.max(k.selesai, k.mulai + 4); // kata sangat pendek seperti "the"
              const sedang = L(f, [k.mulai - 3, k.mulai + 2, akhir, akhir + 8], [0, 1, 1, 0]);
              const dasar = f < k.mulai ? 0.34 : 0.68;
              return (
                <span
                  key={ki}
                  style={{
                    display: "inline-block",
                    marginLeft: ki ? "0.26em" : 0,
                    color: alfa(W.terang, dasar + (1 - dasar) * sedang),
                    transform: `translateY(${-4 * sedang}px)`,
                  }}
                >
                  {k.teks}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

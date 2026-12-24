// Khusus versi 70 detik: pembuka rekaman lab yang langsung menuju air mata.
import React from "react";
import { Easing } from "remotion";
import { L } from "../gaya";
import { MULAI_PENDEK, SELESAI_PENDEK } from "../waktu";
import { Pesan } from "./Babak2";
import { AirMata } from "./Babak3A";
import { Penutup } from "./Babak4";

type P = { f: number };
const PENUH: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1080, height: 1920 };

const PUTUS = 2984;
const PECAH = 2994;
const LEMBUT = Easing.inOut(Easing.sin);

/** Rekaman diputar sekali dengan laju tetap sampai putus, lalu layarnya pecah. Kartunya bergerak dalam satu ayunan tanpa sambungan. */
export const PembukaLab: React.FC<P> = ({ f }) => {
  const putar = L(f, [MULAI_PENDEK, PUTUS], [0.02, 1]);
  const g = f < PECAH ? 2400 : 2466 + (f - PECAH) * 1.25; // waktu retak dan pecah di adegan 12
  const rx = L(f, [MULAI_PENDEK, 3030], [5, 0], LEMBUT);
  const ry = L(f, [MULAI_PENDEK, 3030], [-7, 6], LEMBUT);
  const s = L(f, [MULAI_PENDEK, 3030], [1, 1.07], LEMBUT);
  return <Pesan f={g} tanpaTeks putar={putar} kemiringan={`scale(${s.toFixed(4)}) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg)`} />;
};

export const PenutupPendek: React.FC<P> = ({ f }) => <Penutup f={f} ajakan akhir={SELESAI_PENDEK} />;

export const AirMataPendek: React.FC<P> = ({ f }) => (
  <div style={{ ...PENUH, opacity: L(f, [2998, 3022], [0, 1]) }}>
    <AirMata f={f} />
  </div>
);

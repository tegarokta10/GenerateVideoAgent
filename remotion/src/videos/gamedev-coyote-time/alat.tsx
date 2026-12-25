// Komponen dasar gaya marker-paper: goresan yang digambar bertahap, tulisan yang ditulis bertahap,
// lembar kertas yang dikelupas, Tegar doodle, dan caption di potongan kertas sobek.
import React, { useMemo } from "react";
import { Easing, interpolate, random, useCurrentFrame } from "remotion";
import type { Kata } from "../../lib/transkrip";
import { FONT, KATA_MERAH, KATA_UNGU, LAMA_KELUPAS, W } from "./gaya";

export const klem = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const mulus = Easing.inOut(Easing.cubic);

/** 0→1 dari frame `mulai` selama `lama` frame. */
export const maju = (f: number, mulai: number, lama: number) =>
  interpolate(f, [mulai, mulai + lama], [0, 1], { ...klem, easing: Easing.out(Easing.quad) });

/** Getar spidol: bergeser sedikit tiap 3 frame. */
export const getar = (f: number, kunci: string, besar = 0.8) => {
  const t = Math.floor(f / 3);
  return {
    x: (random(`${kunci}x${t}`) - 0.5) * besar,
    y: (random(`${kunci}y${t}`) - 0.5) * besar,
  };
};

// ---------- Goresan SVG ----------
type GoresanProps = {
  d: string;
  mulai: number;
  lama?: number;
  warna?: string;
  tebal?: number;
  isi?: string;
};
/** Satu path yang digambar dari awal ke akhir (stroke-dashoffset). */
export const Goresan: React.FC<GoresanProps> = ({ d, mulai, lama = 12, warna = W.tinta, tebal = 7, isi = "none" }) => {
  const f = useCurrentFrame();
  const p = maju(f, mulai, lama);
  if (p <= 0) return null;
  const isiAlfa = isi === "none" ? 0 : maju(f, mulai + lama, 6);
  return (
    <path
      d={d}
      pathLength={1}
      fill={isi}
      fillOpacity={isiAlfa}
      stroke={warna}
      strokeWidth={tebal}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="1 1"
      strokeDashoffset={1 - p}
    />
  );
};

/** Kanvas SVG seukuran area lembar (1080 x 1920) dengan getar spidol. */
export const Kanvas: React.FC<{ children: React.ReactNode; kunci: string }> = ({ children, kunci }) => {
  const f = useCurrentFrame();
  const g = getar(f, kunci);
  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", left: 0, top: 0, transform: `translate(${g.x}px, ${g.y}px)` }}
    >
      {children}
    </svg>
  );
};

// ---------- Tulisan bertahap ----------
type TulisProps = {
  teks: string;
  mulai: number;
  x: number;
  y: number;
  ukuran?: number;
  warna?: string;
  tebal?: 400 | 700;
  hurufPerFrame?: number;
  rata?: "left" | "center" | "right";
  lebar?: number;
};
/** Teks yang ditulis huruf demi huruf (bukan fade). */
export const Tulis: React.FC<TulisProps> = ({
  teks,
  mulai,
  x,
  y,
  ukuran = 56,
  warna = W.tinta,
  tebal = 700,
  hurufPerFrame = 1.5,
  rata = "left",
  lebar,
}) => {
  const f = useCurrentFrame();
  if (f < mulai) return null;
  const n = Math.min(teks.length, Math.floor((f - mulai) * hurufPerFrame) + 1);
  const geserX = rata === "center" ? "-50%" : rata === "right" ? "-100%" : "0";
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: lebar,
        transform: `translateX(${lebar ? 0 : geserX})`,
        textAlign: rata,
        fontFamily: FONT,
        fontWeight: tebal,
        fontSize: ukuran,
        lineHeight: 1.15,
        color: warna,
        whiteSpace: lebar ? "normal" : "nowrap",
      }}
    >
      {teks.slice(0, n)}
    </div>
  );
};

// ---------- Lembar kertas yang dikelupas ----------
type LembarProps = {
  mulai: number;
  selesai: number;
  urutan: number;
  cara?: "kelupas" | "dorong";
  children: React.ReactNode;
};
export const Lembar: React.FC<LembarProps> = ({ mulai, selesai, urutan, cara = "kelupas", children }) => {
  const f = useCurrentFrame();
  if (f < mulai - LAMA_KELUPAS || f > selesai + LAMA_KELUPAS) return null;
  const keluar = interpolate(f, [selesai, selesai + LAMA_KELUPAS], [0, 1], { ...klem, easing: Easing.in(Easing.cubic) });
  const transform =
    cara === "dorong"
      ? `translateX(${-1100 * keluar}px)`
      : `translate(${-900 * keluar}px, ${-700 * keluar}px) rotate(${-24 * keluar}deg)`;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: W.kertas,
        zIndex: 100 - urutan,
        transform,
        transformOrigin: "100% 100%",
        boxShadow: keluar > 0 ? `0 30px 60px ${W.bayang}` : "none",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
};

// ---------- Tegar doodle ----------
type Pose = "diam" | "lari" | "lompat" | "jatuh" | "kesal" | "pegang";
/** Tegar versi spidol: kepala bulat, rambut belah tengah, dasi ungu (satu-satunya isian warna). */
export const TegarDoodle: React.FC<{
  x: number;
  y: number;
  skala?: number;
  pose?: Pose;
  mulai?: number;
  arah?: 1 | -1;
}> = ({ x, y, skala = 1, pose = "diam", mulai = 0, arah = 1 }) => {
  const f = useCurrentFrame();
  if (f < mulai) return null;
  const t = f - mulai;
  const langkah = pose === "lari" ? Math.sin(t * 0.6) * 18 : 0;
  const lenganAtas = pose === "lompat" || pose === "jatuh" ? -40 : pose === "kesal" ? -20 : 0;
  const s = 7;
  return (
    <g transform={`translate(${x} ${y}) scale(${skala * arah} ${skala})`} fill="none" stroke={W.tinta} strokeWidth={s} strokeLinecap="round" strokeLinejoin="round">
      {/* kepala */}
      <circle cx={0} cy={-150} r={48} fill={W.kertas} />
      {/* rambut belah tengah */}
      <path d="M -48 -160 Q -40 -205 0 -200 Q 40 -205 48 -160 M 0 -200 L 0 -178 M -30 -192 L -26 -176 M 30 -192 L 26 -176" />
      {/* mata & mulut */}
      {pose === "kesal" ? (
        <path d="M -24 -160 L -10 -152 M 24 -160 L 10 -152 M -14 -124 Q 0 -134 14 -124" />
      ) : (
        <path d="M -16 -152 L -16 -146 M 16 -152 L 16 -146 M -14 -126 Q 0 -114 14 -126" />
      )}
      {/* badan (kemeja) */}
      <path d="M -30 -98 L -34 -10 L 34 -10 L 30 -98 Z" fill={W.kertas} />
      {/* dasi ungu */}
      <path d="M 0 -98 L -8 -84 L 0 -40 L 8 -84 Z" fill={W.ungu} stroke={W.ungu} strokeWidth={4} />
      {/* lengan */}
      <path d={`M -30 -88 L -60 ${-40 + lenganAtas} M 30 -88 L 60 ${-40 + lenganAtas}`} />
      {/* kaki */}
      <path d={`M -14 -10 L ${-18 - langkah} 60 M 14 -10 L ${18 + langkah} 60`} />
      {pose === "pegang" ? <rect x={42} y={-62} width={46} height={26} rx={10} fill={W.tinta} /> : null}
    </g>
  );
};

// ---------- Caption di potongan kertas sobek ----------
const bersih = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

const buatHalaman = (kata: Kata[], perBaris: number, maksBaris: number): Kata[][][] => {
  const halaman: Kata[][][] = [];
  let baris: Kata[][] = [[]];
  let panjang = 0;
  for (const k of kata) {
    const kini = baris[baris.length - 1];
    // Kalimat baru selalu mulai di halaman baru.
    if (kini.length > 0 && /[.?!]$/.test(kini[kini.length - 1].kata)) {
      halaman.push(baris);
      baris = [[]];
      panjang = 0;
    }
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

export const CaptionKertas: React.FC<{ kata: Kata[] }> = ({ kata }) => {
  const f = useCurrentFrame();
  const t = f / 30;
  const halaman = useMemo(() => buatHalaman(kata, 30, 2), [kata]);
  let aktif = -1;
  halaman.forEach((h, i) => {
    if (h[0][0].mulai - 0.05 <= t) aktif = i;
  });
  if (aktif < 0) return null;
  const h = halaman[aktif];
  const akhir = h[h.length - 1][h[h.length - 1].length - 1].selesai;
  if (t > akhir + 0.5) return null;
  const merah = new Set(KATA_MERAH);
  const ungu = new Set(KATA_UNGU);
  return (
    <div style={{ position: "absolute", left: 70, width: 860, bottom: 1920 - 1480, zIndex: 500 }}>
      {/* potongan kertas sobek */}
      <svg width={860} height={230} viewBox="0 0 860 230" style={{ position: "absolute", left: 0, bottom: -18 }}>
        <path
          d="M 6 22 L 60 10 L 120 24 L 190 8 L 260 20 L 330 6 L 410 22 L 480 9 L 560 21 L 630 7 L 700 20 L 780 8 L 854 18 L 850 210 L 790 222 L 720 208 L 640 224 L 560 210 L 480 223 L 400 209 L 320 222 L 240 208 L 160 221 L 80 209 L 8 220 Z"
          fill="#FFFFFF"
          stroke="rgba(27,28,32,0.12)"
          strokeWidth={2}
          style={{ filter: "drop-shadow(0 8px 12px rgba(27,28,32,0.18))" }}
        />
      </svg>
      <div
        style={{
          position: "relative",
          minHeight: 190,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 60,
          lineHeight: 1.18,
          textAlign: "center",
          padding: "0 30px",
        }}
      >
        {h.map((baris, bi) => (
          <div key={bi}>
            {baris.map((k, ki) => {
              const b = bersih(k.kata);
              const diucap = t >= k.mulai && t < k.selesai + 0.05;
              const warna = merah.has(b) ? W.merah : ungu.has(b) ? W.ungu : W.tinta;
              return (
                <span
                  key={ki}
                  style={{
                    color: warna,
                    display: "inline-block",
                    marginRight: "0.26em",
                    transform: diucap ? "translateY(-4px)" : "none",
                    textDecoration: diucap ? "underline" : "none",
                    textDecorationThickness: 4,
                    textUnderlineOffset: 8,
                  }}
                >
                  {k.kata}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

/** Wordmark TV. di kanan atas (titik ungu). */
export const Wordmark: React.FC = () => (
  <div style={{ position: "absolute", right: 150, top: 54, zIndex: 400, fontFamily: FONT, fontWeight: 700, fontSize: 46, color: W.tinta }}>
    TV<span style={{ color: W.ungu }}>.</span>
  </div>
);

/** Kartu kertas tertempel selotip. */
export const KartuSelotip: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  masuk: number;
  miring?: number;
  children: React.ReactNode;
}> = ({ x, y, w, h, masuk, miring = -1.2, children }) => {
  const f = useCurrentFrame();
  if (f < masuk) return null;
  const p = interpolate(f, [masuk, masuk + 8], [0, 1], { ...klem, easing: Easing.out(Easing.back(1.6)) });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        transform: `rotate(${miring}deg) scale(${0.85 + 0.15 * p})`,
        opacity: Math.min(1, p * 1.5),
        background: "#FFFFFF",
        padding: 12,
        boxShadow: "0 14px 30px rgba(27,28,32,0.18)",
        boxSizing: "border-box",
      }}
    >
      <div style={{ position: "absolute", left: "50%", top: -22, width: 150, height: 40, transform: "translateX(-50%) rotate(2deg)", background: "rgba(255,230,150,0.75)" }} />
      <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative" }}>{children}</div>
    </div>
  );
};

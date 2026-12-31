// Komponen dasar gaya marker-paper: goresan yang digambar bertahap, tulisan yang ditulis bertahap,
// lembar kertas yang dikelupas, Tegar doodle, dan caption di potongan kertas sobek.
import React, { useMemo } from "react";
import { Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame } from "remotion";
import type { Kata } from "../../../lib/transkrip";
import { FONT, FONT_TEGAR, KATA_BINTANG, KATA_MERAH, KATA_UNGU, LAMA_KELUPAS, NAMA, SERI, TRANSKRIP, W } from "./gaya";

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
  const bintang = new Set(KATA_BINTANG);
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
              const kunci = merah.has(b) || ungu.has(b) || bintang.has(b);
              // Kata kunci melompat kecil saat diucapkan (ciri khas Tegar)
              const fk = Math.round((t - k.mulai) * 30);
              const lompat = kunci && fk >= 0 ? Math.sin(Math.min(1, fk / 10) * Math.PI) * 12 : 0;
              const stabilo = bintang.has(b) && t >= k.mulai ? Math.min(1, (t - k.mulai) * 6) : 0;
              return (
                <span
                  key={ki}
                  style={{
                    color: warna,
                    display: "inline-block",
                    position: "relative",
                    marginRight: "0.26em",
                    transform: `translateY(${-lompat}px)`,
                    backgroundImage: stabilo ? `linear-gradient(transparent 55%, ${W.kuning} 55%)` : "none",
                    backgroundSize: `${stabilo * 100}% 100%`,
                    backgroundRepeat: "no-repeat",
                    textDecoration: diucap && !kunci ? "underline" : "none",
                    textDecorationThickness: 4,
                    textUnderlineOffset: 8,
                  }}
                >
                  {k.kata}
                  {bintang.has(b) && fk >= 0 && fk < 24 ? <Bintang x={-6} y={-30} mulai={0} f={fk} /> : null}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

/** Wordmark TV. di kanan atas: Poppins 800 ±76 px, Y 62–150, tidak melewati X 920 (ciri khas Tegar). */
export const Wordmark: React.FC<{ sampai: number }> = ({ sampai }) => {
  const f = useCurrentFrame();
  if (f >= sampai) return null;
  return (
    <div style={{ position: "absolute", right: 160, top: 62, zIndex: 400, fontFamily: FONT_TEGAR, fontWeight: 800, fontSize: 76, lineHeight: 1, color: W.tinta }}>
      TV<span style={{ color: W.ungu }}>.</span>
    </div>
  );
};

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
      {/* titik tanda tangan kuning berdenyut di sudut (ciri khas Tegar) */}
      <div style={{ position: "absolute", right: -10, top: -10, width: 22, height: 22, borderRadius: 11, background: W.kuning, border: `3px solid ${W.tinta}`, transform: `scale(${1 + 0.18 * Math.sin(f / 6)})` }} />
    </div>
  );
};

// ---------- Percikan bintang (ciri khas Tegar) ----------
export const Bintang: React.FC<{ x: number; y: number; mulai: number; f: number; ukuran?: number }> = ({ x, y, mulai, f, ukuran = 30 }) => {
  const t = f - mulai;
  if (t < 0 || t > 24) return null;
  const p = Math.sin((t / 24) * Math.PI);
  const titik = [
    [0, 0, 1],
    [ukuran * 0.9, ukuran * 0.5, 0.6],
    [-ukuran * 0.5, ukuran * 0.8, 0.5],
  ];
  return (
    <svg width={ukuran * 3} height={ukuran * 3} viewBox={`${-ukuran} ${-ukuran} ${ukuran * 3} ${ukuran * 3}`} style={{ position: "absolute", left: x, top: y, pointerEvents: "none", overflow: "visible" }}>
      {titik.map(([cx, cy, s], i) => (
        <path
          key={i}
          transform={`translate(${cx} ${cy}) scale(${p * s}) rotate(${t * 4})`}
          d={`M 0 ${-ukuran / 2} L ${ukuran / 8} ${-ukuran / 8} L ${ukuran / 2} 0 L ${ukuran / 8} ${ukuran / 8} L 0 ${ukuran / 2} L ${-ukuran / 8} ${ukuran / 8} L ${-ukuran / 2} 0 L ${-ukuran / 8} ${-ukuran / 8} Z`}
          fill={W.kuning}
          stroke={W.tinta}
          strokeWidth={2.5}
        />
      ))}
    </svg>
  );
};

/** Bintang yang muncul sendiri pada frame `mulai` (untuk dipakai di luar caption). */
export const BintangDi: React.FC<{ x: number; y: number; mulai: number; ukuran?: number }> = ({ x, y, mulai, ukuran }) => {
  const f = useCurrentFrame();
  return <Bintang x={x} y={y} mulai={mulai} f={f} ukuran={ukuran} />;
};

// ---------- Badge hook + label seri (ciri khas Tegar) ----------
export const BadgeHook: React.FC<{ teks: string; selesai: number }> = ({ teks, selesai }) => {
  const f = useCurrentFrame();
  if (f > selesai) return null;
  const masuk = spring({ frame: f, fps: 30, config: { damping: 14 } });
  const goyang = f < 30 ? Math.sin(f * 0.8) * 14 * (1 - f / 30) : 0;
  return (
    <div style={{ position: "absolute", left: 80, top: 235, zIndex: 300, transform: `scale(${0.7 + 0.3 * masuk})`, transformOrigin: "0 50%", opacity: masuk }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, background: W.pink, color: "#FFFFFF", borderRadius: 26, padding: "14px 30px 14px 18px", fontFamily: FONT_TEGAR, fontWeight: 800, fontSize: 50, boxShadow: "0 10px 24px rgba(255,79,123,0.35)" }}>
        <svg width={64} height={64} viewBox="0 0 64 64" style={{ transform: `rotate(${goyang}deg)` }}>
          <circle cx={32} cy={32} r={28} fill="#FFFFFF" />
          <path d="M 32 14 L 32 38" stroke={W.pink} strokeWidth={8} strokeLinecap="round" />
          <circle cx={32} cy={49} r={5} fill={W.pink} />
        </svg>
        {teks}
      </div>
      <div style={{ marginTop: 14, marginLeft: 6, fontFamily: FONT_TEGAR, fontWeight: 600, fontSize: 28, color: W.tinta, opacity: 0.75 }}>{SERI}</div>
    </div>
  );
};

// ---------- AI Tegar (narator) dengan lip-sync ----------
// Set "GTA" dari video gta-tidak-pernah-rilis: gambar diam & bicara POSENYA SAMA, hanya mulut yang berubah,
// jadi lip-sync per kata tidak membuat tangan muncul-hilang.
const KATA_BICARA = TRANSKRIP.kata;
const mulutBuka = (t: number) =>
  KATA_BICARA.some((k) => {
    if (t < k.mulai || t > k.selesai) return false;
    const lama = (k.selesai - k.mulai) * 30;
    const di = (t - k.mulai) * 30;
    if (lama > 5 && di > lama - 2) return false; // tutup 2 frame terakhir kata
    if (lama > 14 && Math.floor(di) % 11 >= 8) return false; // kata panjang: buka-tutup
    return true;
  });

type PoseNarator = "bicara" | "hook" | "keren";
export const Narator: React.FC<{ x: number; bawah: number; tinggi: number; mulai: number; selesai: number; nama?: string; pose?: PoseNarator }> = ({
  x,
  bawah,
  tinggi,
  mulai,
  selesai,
  nama = "Tegar",
  pose = "bicara",
}) => {
  const f = useCurrentFrame();
  if (f < mulai || f > selesai) return null;
  const buka = pose === "bicara" && mulutBuka(f / 30);
  const masuk = spring({ frame: f - mulai, fps: 30, config: { damping: 200 } });
  const keluar = interpolate(f, [selesai - 8, selesai], [0, 1], klem);
  const lebar = (tinggi * 801) / 900;
  const melayang = Math.sin(f / 20) * 8;
  const miring = Math.sin(f / 30) * 1.5;
  const gambar = pose === "bicara" ? (buka ? "gta-bicara" : "gta-diam") : `gta-${pose}`;
  return (
    <div
      style={{
        position: "absolute",
        left: x - lebar / 2,
        top: bawah - tinggi + (1 - masuk) * 700 + keluar * 700 + melayang,
        width: lebar,
        height: tinggi,
        zIndex: 350,
        transform: `rotate(${miring}deg)`,
      }}
    >
      <div style={{ position: "absolute", left: "10%", top: "15%", width: "80%", height: "75%", borderRadius: "50%", background: `radial-gradient(circle, rgba(82,33,230,${0.3 + 0.12 * Math.sin(f / 15)}) 0%, rgba(82,33,230,0) 70%)` }} />
      <Img src={staticFile(`${NAMA}/aset/karakter/${gambar}.png`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      <div style={{ position: "absolute", left: "50%", bottom: -6, transform: "translateX(-50%)", background: W.ungu, color: "#FFFFFF", fontFamily: FONT_TEGAR, fontWeight: 800, fontSize: Math.max(30, tinggi * 0.11), padding: "6px 24px", borderRadius: 999, whiteSpace: "nowrap" }}>
        {nama}
      </div>
    </div>
  );
};

// ---------- Tegar pixel (tokoh di dalam level game) ----------
// Dari video bullet-pooling (tegar-pixel-diam/bicara, 277x352). Dipakai di dalam <svg>; (x, y) = posisi kaki.
type PosePixel = "diam" | "lari" | "lompat" | "jatuh" | "kesal";
export const TegarPixel: React.FC<{ x: number; y: number; tinggi?: number; pose?: PosePixel; mulai?: number }> = ({
  x,
  y,
  tinggi = 120,
  pose = "diam",
  mulai = 0,
}) => {
  const f = useCurrentFrame();
  if (f < mulai) return null;
  const lebar = (tinggi * 277) / 352;
  const loncat = pose === "lari" ? Math.abs(Math.sin((f - mulai) * 0.7)) * 8 : 0;
  const putar = pose === "lompat" ? -10 : pose === "jatuh" ? 25 + (f % 20) * 3 : 0;
  const gambar = pose === "kesal" || pose === "jatuh" ? "pixel-bicara" : "pixel-diam";
  return (
    <g transform={`translate(${x} ${y - loncat}) rotate(${putar})`}>
      <ellipse cx={0} cy={2} rx={lebar * 0.35} ry={6} fill="rgba(27,28,32,0.18)" />
      <image href={staticFile(`${NAMA}/aset/karakter/${gambar}.png`)} x={-lebar / 2} y={-tinggi} width={lebar} height={tinggi} style={{ imageRendering: "pixelated" }} />
    </g>
  );
};

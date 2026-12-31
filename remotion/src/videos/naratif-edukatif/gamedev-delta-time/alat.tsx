// Komponen gaya blueprint + ciri khas Tegar untuk gamedev-delta-time.
import React, { useMemo } from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import type { Kata } from "../../../lib/transkrip";
import { FONT, FONT_TEGAR, FONT_UKUR, KATA_BINTANG, KATA_UNGU, NAMA, SERI, TRANSKRIP, W } from "./gaya";

export const klem = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const mulus = Easing.inOut(Easing.cubic);
export const maju = (f: number, mulai: number, lama: number) =>
  interpolate(f, [mulai, mulai + lama], [0, 1], { ...klem, easing: Easing.out(Easing.quad) });

// ---------- Garis yang digambar bertahap ----------
export const Garis: React.FC<{ d: string; mulai: number; lama?: number; warna?: string; tebal?: number; putus?: boolean }> = ({
  d,
  mulai,
  lama = 12,
  warna = W.garis,
  tebal = 4,
  putus = false,
}) => {
  const f = useCurrentFrame();
  const p = maju(f, mulai, lama);
  if (p <= 0) return null;
  return (
    <path
      d={d}
      pathLength={1}
      fill="none"
      stroke={warna}
      strokeWidth={tebal}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={putus ? "0.012 0.012" : "1 1"}
      strokeDashoffset={putus ? 0 : 1 - p}
      opacity={putus ? p : 1}
    />
  );
};

/** Teks yang ditulis dari kiri ke kanan. */
export const Tulis: React.FC<{
  teks: string;
  mulai: number;
  x: number;
  y: number;
  ukuran?: number;
  warna?: string;
  rata?: "left" | "center";
  ukur?: boolean;
  hurufPerFrame?: number;
}> = ({ teks, mulai, x, y, ukuran = 48, warna = W.garis, rata = "left", ukur = false, hurufPerFrame = 1.6 }) => {
  const f = useCurrentFrame();
  if (f < mulai) return null;
  const n = Math.min(teks.length, Math.floor((f - mulai) * hurufPerFrame) + 1);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: rata === "center" ? "translateX(-50%)" : "none",
        fontFamily: ukur ? FONT_UKUR : FONT,
        fontSize: ukuran,
        lineHeight: 1.15,
        color: warna,
        whiteSpace: "nowrap",
        letterSpacing: ukur ? 1 : 0,
      }}
    >
      {teks.slice(0, n)}
    </div>
  );
};

/** Kotak judul gambar kecil di pojok kanan bawah tiap stasiun. */
export const KotakJudul: React.FC<{ no: number; judul: string; mulai: number; y: number }> = ({ no, judul, mulai, y }) => {
  const f = useCurrentFrame();
  const a = maju(f, mulai, 10);
  if (a <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 470,
        top: y,
        width: 450,
        border: `2px solid ${W.garis}`,
        outline: `1px solid ${W.garis}`,
        outlineOffset: 4,
        padding: "8px 14px",
        fontFamily: FONT_UKUR,
        fontSize: 20,
        color: W.garis,
        opacity: a * 0.85,
      }}
    >
      GBR. {String(no).padStart(2, "0")} — {judul} · SKALA 1:1 · TV.
    </div>
  );
};

// ---------- Percikan bintang ----------
export const Bintang: React.FC<{ x: number; y: number; mulai: number; ukuran?: number }> = ({ x, y, mulai, ukuran = 30 }) => {
  const f = useCurrentFrame();
  const t = f - mulai;
  if (t < 0 || t > 24) return null;
  const p = Math.sin((t / 24) * Math.PI);
  const titik = [
    [0, 0, 1],
    [ukuran * 0.9, ukuran * 0.5, 0.6],
    [-ukuran * 0.5, ukuran * 0.8, 0.5],
  ];
  const u = ukuran;
  return (
    <svg width={u * 3} height={u * 3} viewBox={`${-u} ${-u} ${u * 3} ${u * 3}`} style={{ position: "absolute", left: x, top: y, overflow: "visible" }}>
      {titik.map(([cx, cy, s], i) => (
        <path
          key={i}
          transform={`translate(${cx} ${cy}) scale(${p * s}) rotate(${t * 4})`}
          d={`M 0 ${-u / 2} L ${u / 8} ${-u / 8} L ${u / 2} 0 L ${u / 8} ${u / 8} L 0 ${u / 2} L ${-u / 8} ${u / 8} L ${-u / 2} 0 L ${-u / 8} ${-u / 8} Z`}
          fill={W.kuning}
          stroke={W.meja}
          strokeWidth={2.5}
        />
      ))}
    </svg>
  );
};

// ---------- Badge hook + label seri ----------
export const BadgeHook: React.FC<{ teks: string; selesai: number }> = ({ teks, selesai }) => {
  const f = useCurrentFrame();
  if (f > selesai) return null;
  const masuk = spring({ frame: f, fps: 30, config: { damping: 14 } });
  const goyang = f < 30 ? Math.sin(f * 0.8) * 14 * (1 - f / 30) : 0;
  return (
    <div style={{ position: "absolute", left: 80, top: 235, zIndex: 300, transform: `scale(${0.7 + 0.3 * masuk})`, transformOrigin: "0 50%", opacity: masuk }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, background: W.pink, color: "#FFFFFF", borderRadius: 26, padding: "14px 30px 14px 18px", fontFamily: FONT_TEGAR, fontWeight: 800, fontSize: 48, boxShadow: "0 10px 24px rgba(0,0,0,0.3)" }}>
        <svg width={60} height={60} viewBox="0 0 64 64" style={{ transform: `rotate(${goyang}deg)` }}>
          <circle cx={32} cy={32} r={28} fill="#FFFFFF" />
          <path d="M 32 14 L 32 38" stroke={W.pink} strokeWidth={8} strokeLinecap="round" />
          <circle cx={32} cy={49} r={5} fill={W.pink} />
        </svg>
        {teks}
      </div>
      <div style={{ marginTop: 14, marginLeft: 6, fontFamily: FONT_TEGAR, fontWeight: 600, fontSize: 28, color: W.garis, opacity: 0.85 }}>{SERI}</div>
    </div>
  );
};

/** Wordmark TV. (Poppins 800, Y 62–150, tidak melewati X 920). */
export const Wordmark: React.FC<{ sampai: number }> = ({ sampai }) => {
  const f = useCurrentFrame();
  if (f >= sampai) return null;
  return (
    <div style={{ position: "absolute", right: 160, top: 62, zIndex: 400, fontFamily: FONT_TEGAR, fontWeight: 800, fontSize: 76, lineHeight: 1, color: W.garis }}>
      TV<span style={{ color: W.ungu }}>.</span>
    </div>
  );
};

// ---------- AI Tegar (set GTA, lip-sync per kata) ----------
const mulutBuka = (t: number) =>
  TRANSKRIP.kata.some((k) => {
    if (t < k.mulai || t > k.selesai) return false;
    const lama = (k.selesai - k.mulai) * 30;
    const di = (t - k.mulai) * 30;
    if (lama > 5 && di > lama - 2) return false;
    if (lama > 14 && Math.floor(di) % 11 >= 8) return false;
    return true;
  });

export const Narator: React.FC<{ x: number; bawah: number; tinggi: number; mulai: number; selesai: number; pose?: "bicara" | "hook" | "keren" }> = ({
  x,
  bawah,
  tinggi,
  mulai,
  selesai,
  pose = "bicara",
}) => {
  const f = useCurrentFrame();
  if (f < mulai || f > selesai) return null;
  const buka = pose === "bicara" && mulutBuka(f / 30);
  const masuk = spring({ frame: f - mulai, fps: 30, config: { damping: 200 } });
  const keluar = interpolate(f, [selesai - 8, selesai], [0, 1], klem);
  const lebar = (tinggi * 801) / 900;
  const gambar = pose === "bicara" ? (buka ? "gta-bicara" : "gta-diam") : `gta-${pose}`;
  return (
    <div
      style={{
        position: "absolute",
        left: x - lebar / 2,
        top: bawah - tinggi + (1 - masuk) * 700 + keluar * 700 + Math.sin(f / 20) * 8,
        width: lebar,
        height: tinggi,
        zIndex: 350,
        transform: `rotate(${Math.sin(f / 30) * 1.5}deg)`,
      }}
    >
      <div style={{ position: "absolute", left: "10%", top: "15%", width: "80%", height: "75%", borderRadius: "50%", background: `radial-gradient(circle, rgba(185,166,255,${0.35 + 0.12 * Math.sin(f / 15)}) 0%, rgba(185,166,255,0) 70%)` }} />
      <Img src={staticFile(`${NAMA}/aset/karakter/${gambar}.png`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      <div style={{ position: "absolute", left: "50%", bottom: -6, transform: "translateX(-50%)", background: W.unguTegar, color: "#FFFFFF", fontFamily: FONT_TEGAR, fontWeight: 800, fontSize: Math.max(30, tinggi * 0.11), padding: "6px 24px", borderRadius: 999, whiteSpace: "nowrap" }}>
        Tegar
      </div>
    </div>
  );
};

// ---------- Tegar pixel (dipakai di dalam <svg>; x,y = kaki) ----------
export const TegarPixel: React.FC<{ x: number; y: number; tinggi?: number; lari?: boolean; mulai?: number }> = ({ x, y, tinggi = 120, lari = false, mulai = 0 }) => {
  const f = useCurrentFrame();
  if (f < mulai) return null;
  const lebar = (tinggi * 277) / 352;
  const loncat = lari ? Math.abs(Math.sin((f - mulai) * 0.7)) * 8 : 0;
  return (
    <g transform={`translate(${x} ${y - loncat})`}>
      <ellipse cx={0} cy={2} rx={lebar * 0.35} ry={6} fill="rgba(13,17,22,0.35)" />
      <image href={staticFile(`${NAMA}/aset/karakter/pixel-diam.png`)} x={-lebar / 2} y={-tinggi} width={lebar} height={tinggi} style={{ imageRendering: "pixelated" }} />
    </g>
  );
};

// ---------- Caption: kotak "CATATAN" bergaris ganda ----------
const bersih = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const buatHalaman = (kata: Kata[], perBaris: number, maksBaris: number): Kata[][][] => {
  const halaman: Kata[][][] = [];
  let baris: Kata[][] = [[]];
  let panjang = 0;
  for (const k of kata) {
    const kini = baris[baris.length - 1];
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

export const CaptionCatatan: React.FC<{ kata: Kata[] }> = ({ kata }) => {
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
  const ungu = new Set(KATA_UNGU);
  const bintang = new Set(KATA_BINTANG);
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        width: 860,
        bottom: 1920 - 1480,
        minHeight: 196,
        zIndex: 500,
        border: `3px solid ${W.garis}`,
        outline: `1.5px solid ${W.garis}`,
        outlineOffset: 6,
        background: "rgba(13,17,22,0.45)",
        boxSizing: "border-box",
        padding: "34px 24px 18px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: FONT,
        fontSize: 58,
        lineHeight: 1.18,
        color: W.garis,
        textAlign: "center",
      }}
    >
      <div style={{ position: "absolute", left: 16, top: 8, fontFamily: FONT_UKUR, fontSize: 18, letterSpacing: 3, opacity: 0.8 }}>CATATAN</div>
      {h.map((baris, bi) => (
        <div key={bi}>
          {baris.map((k, ki) => {
            const b = bersih(k.kata);
            const kunci = ungu.has(b) || bintang.has(b);
            const fk = Math.round((t - k.mulai) * 30);
            const lompat = kunci && fk >= 0 ? Math.sin(Math.min(1, fk / 10) * Math.PI) * 12 : 0;
            const garisBawah = kunci && t >= k.mulai ? Math.min(1, (t - k.mulai) * 6) : 0;
            return (
              <span
                key={ki}
                style={{
                  color: ungu.has(b) ? W.ungu : W.garis,
                  display: "inline-block",
                  position: "relative",
                  marginRight: "0.26em",
                  transform: `translateY(${-lompat}px)`,
                  backgroundImage: garisBawah ? `linear-gradient(transparent 82%, ${W.ungu} 82%)` : "none",
                  backgroundSize: `${garisBawah * 100}% 100%`,
                  backgroundRepeat: "no-repeat",
                }}
              >
                {k.kata}
                {bintang.has(b) && fk >= 0 && fk < 24 ? <Bintang x={-6} y={-34} mulai={f - fk} /> : null}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

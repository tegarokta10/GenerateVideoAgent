import React, { useContext } from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ASET, FONT, GAYA, VersiCtx, adaFile, antara, f, pegas, rnd, tampil } from "../gaya";

/**
 * Jalur layar (tidak saling tumpang tindih):
 *  0–220 atas (progress, TV.) · 228–290 CHIP JUDUL · 300–800 KARTU · ±818 label sumber ·
 *  860–1310 KARAKTER · 1370–1500 CAPTION (54 px, 2 baris).
 */
export const ZONA = { kiri: 90, atas: 300, lebar: 900, tinggi: 500 } as const;
export const Y_LABEL_SUMBER = ZONA.atas + ZONA.tinggi + 18;
/** Chip judul di ATAS kartu (tidak menutupi gambar). */
export const Y_CHIP_JUDUL = ZONA.atas - 72;

/** Render anak hanya di rentang [dari, sampai] (detik absolut) dengan fade. */
export const Babak: React.FC<{ dari: number; sampai: number; fade?: number; children: React.ReactNode }> = ({
  dari,
  sampai,
  fade = 0.2,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  if (t < dari - 0.01 || t > sampai + 0.01) return null;
  return <AbsoluteFill style={{ opacity: tampil(t, dari, sampai, fade) }}>{children}</AbsoluteFill>;
};

export const useDetik = (): { t: number; frame: number } => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return { t: frame / fps, frame };
};

/** Chip ungu/emas untuk kata kunci materi. */
export const Chip: React.FC<{
  teks: string;
  x: number;
  y: number;
  dari: number;
  warna?: string;
  warnaTeks?: string;
  ukuran?: number;
  mono?: boolean;
  tengah?: boolean;
}> = ({ teks, x, y, dari, warna = GAYA.primary, warnaTeks = GAYA.white, ukuran = 40, mono = false, tengah = false }) => {
  const { t, frame } = useDetik();
  if (t < dari) return null;
  const s = pegas(frame, dari, 14);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `${tengah ? "translateX(-50%) " : ""}scale(${0.6 + 0.4 * s})`,
        transformOrigin: tengah ? "center" : "left center",
        opacity: Math.min(1, s * 1.5),
        background: warna,
        color: warnaTeks,
        fontFamily: mono ? FONT.mono : FONT.poppins,
        fontWeight: mono ? 700 : 800,
        fontSize: ukuran,
        padding: `${ukuran * 0.22}px ${ukuran * 0.6}px`,
        borderRadius: 999,
        border: `3px solid ${GAYA.tinta}`,
        boxShadow: `5px 5px 0 ${GAYA.tinta}`,
        whiteSpace: "nowrap",
      }}
    >
      {teks}
    </div>
  );
};

/** Stiker emas besar (angka rekor), menghantam masuk + getar opsional. */
export const Stiker: React.FC<{
  baris1: string;
  baris2?: string;
  catatan?: string;
  x: number;
  y: number;
  dari: number;
  miring?: number;
  getar?: boolean;
  warna?: string;
}> = ({ baris1, baris2, catatan, x, y, dari, miring = -6, getar = false, warna = GAYA.accent }) => {
  const { t, frame } = useDetik();
  if (t < dari) return null;
  const s = pegas(frame, dari, 11);
  const k = frame - Math.round(dari * 30);
  const g = getar && k < 8 ? Math.sin(k * 2.5) * 6 : 0;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) translateX(${g}px) rotate(${miring}deg) scale(${2.2 - 1.2 * s})`,
        opacity: Math.min(1, s * 2),
        background: warna,
        color: GAYA.tinta,
        border: `6px solid ${GAYA.tinta}`,
        boxShadow: `10px 10px 0 ${GAYA.tinta}`,
        borderRadius: 24,
        padding: "18px 40px",
        textAlign: "center",
        whiteSpace: "nowrap",
      }}
    >
      <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 76, lineHeight: 1.05 }}>{baris1}</div>
      {baris2 && <div style={{ fontFamily: FONT.poppins, fontWeight: 800, fontSize: 40 }}>{baris2}</div>}
      {catatan && (
        <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 24, opacity: 0.75, marginTop: 4 }}>{catatan}</div>
      )}
    </div>
  );
};

/** Percikan bintang emas pada kata penegas. */
export const Percikan: React.FC<{ x: number; y: number; dari: number; jumlah?: number; jari?: number }> = ({
  x,
  y,
  dari,
  jumlah = 10,
  jari = 170,
}) => {
  const { t } = useDetik();
  const p = antara(t, dari, dari + 0.7);
  if (t < dari || p >= 1) return null;
  return (
    <>
      {Array.from({ length: jumlah }, (_, i) => {
        const sudut = (i / jumlah) * Math.PI * 2 + rnd(i + dari) * 0.5;
        const r = jari * p * (0.7 + 0.5 * rnd(i * 3 + dari));
        const u = 26 * (1 - p) + 6;
        return (
          <svg
            key={i}
            width={u}
            height={u}
            viewBox="0 0 20 20"
            style={{ position: "absolute", left: x + Math.cos(sudut) * r - u / 2, top: y + Math.sin(sudut) * r - u / 2 }}
          >
            <path d="M10 0 L12.5 7.5 L20 10 L12.5 12.5 L10 20 L7.5 12.5 L0 10 L7.5 7.5Z" fill={GAYA.accent} />
          </svg>
        );
      })}
    </>
  );
};

/** Angka yang menghitung naik (JetBrains Mono). */
export const AngkaNaik: React.FC<{
  ke: number;
  desimal?: number;
  awalan?: string;
  akhiran?: string;
  dari: number;
  lama?: number;
  ukuran?: number;
  warna?: string;
}> = ({ ke, desimal = 0, awalan = "", akhiran = "", dari, lama = 1.0, ukuran = 120, warna = GAYA.accent }) => {
  const { t } = useDetik();
  const nilai = ke * antara(t, dari, dari + lama);
  const teks = nilai.toFixed(desimal).replace(".", ",");
  return (
    <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: ukuran, color: warna }}>
      {awalan}
      {teks}
      {akhiran}
    </span>
  );
};

/** Label sumber kecil (JetBrains Mono 26 px). */
export const LabelSumber: React.FC<{ teks: string; x: number; y: number; tengah?: boolean }> = ({
  teks,
  x,
  y,
  tengah = false,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: tengah ? "translateX(-50%)" : undefined,
      fontFamily: FONT.mono,
      fontWeight: 700,
      fontSize: 26,
      color: GAYA.light,
      opacity: 0.85,
      whiteSpace: "nowrap",
    }}
  >
    {teks}
  </div>
);

/** Titik tanda tangan emas berdenyut. */
export const TitikTandaTangan: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const { frame } = useDetik();
  const s = 1 + 0.25 * Math.sin(frame / 6);
  return (
    <div
      style={{
        position: "absolute",
        left: x - 12,
        top: y - 12,
        width: 24,
        height: 24,
        borderRadius: "50%",
        background: GAYA.accent,
        transform: `scale(${s})`,
        boxShadow: `0 0 18px ${GAYA.accent}`,
      }}
    />
  );
};

// ---------------------------------------------------------------------------
// Ilustrasi cadangan (dipakai kalau aset/game/gN.png belum ada). Semua orisinal.
// ---------------------------------------------------------------------------
export type IdGame = "g1-era-2d" | "g2-era-3d" | "g3-era-sa" | "g4-era-hd" | "g5-era-2026" | "g6-openworld-grid";

const Langit: React.FC<{ a: string; b: string }> = ({ a, b }) => (
  <>
    <defs>
      <linearGradient id={`l${a}${b}`.replace(/#/g, "")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset="1" stopColor={b} />
      </linearGradient>
    </defs>
    <rect width={900} height={540} fill={`url(#${`l${a}${b}`.replace(/#/g, "")})`} />
  </>
);

export const IlustrasiCadangan: React.FC<{ id: IdGame; frame: number }> = ({ id, frame }) => {
  const garis = { stroke: GAYA.tinta, strokeWidth: 6 } as const;
  if (id === "g1-era-2d") {
    const mobilX = (frame * 4) % 980;
    return (
      <svg width={900} height={540} viewBox="0 0 900 540">
        <rect width={900} height={540} fill="#3E8E4E" />
        {[0, 1, 2].map((i) => (
          <rect key={`h${i}`} x={0} y={60 + i * 180} width={900} height={70} fill="#555" />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <rect key={`v${i}`} x={80 + i * 240} y={0} width={70} height={540} fill="#555" />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <rect
            key={`b${i}`}
            x={170 + (i % 4) * 240 - 10}
            y={150 + Math.floor(i / 4) * 180 - 10}
            width={140}
            height={80}
            fill={["#C86B3C", "#D9B44A", "#6C7BD9", "#B04A6A"][i % 4]}
            {...garis}
          />
        ))}
        <rect x={mobilX - 60} y={78} width={50} height={32} fill={GAYA.secondary} {...garis} strokeWidth={4} />
        <rect x={880 - ((frame * 3) % 980)} y={258} width={50} height={32} fill={GAYA.accent} {...garis} strokeWidth={4} />
      </svg>
    );
  }
  if (id === "g2-era-3d") {
    return (
      <svg width={900} height={540} viewBox="0 0 900 540">
        <Langit a="#0E1030" b="#2B1F5C" />
        {Array.from({ length: 9 }, (_, i) => {
          const x = 30 + i * 98;
          const h = 160 + rnd(i + 3) * 220;
          return (
            <g key={i}>
              <polygon points={`${x},${540 - h} ${x + 70},${540 - h} ${x + 95},${520 - h} ${x + 25},${520 - h}`} fill="#4B4F8F" {...garis} strokeWidth={4} />
              <rect x={x} y={540 - h} width={70} height={h} fill="#2E3166" {...garis} strokeWidth={4} />
              <polygon points={`${x + 70},${540 - h} ${x + 95},${520 - h} ${x + 95},540 ${x + 70},540`} fill="#1C1E47" {...garis} strokeWidth={4} />
              {Array.from({ length: 5 }, (_, w) => (
                <rect key={w} x={x + 14} y={560 - h + w * 34} width={14} height={16} fill={GAYA.accent} opacity={rnd(i * 7 + w) > 0.4 ? 0.9 : 0.2} />
              ))}
            </g>
          );
        })}
      </svg>
    );
  }
  if (id === "g3-era-sa" || id === "g5-era-2026") {
    const neon = id === "g5-era-2026";
    return (
      <svg width={900} height={540} viewBox="0 0 900 540">
        <Langit a={neon ? "#2A0B4A" : "#FFB347"} b={neon ? "#FF4F7B" : "#E2557A"} />
        <circle cx={450} cy={330} r={120} fill={neon ? "#FF7AD9" : "#FFE07A"} opacity={0.9} />
        {neon &&
          Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x={40 + i * 85} y={300 - rnd(i + 9) * 160} width={60} height={400} fill="#14082A" stroke={i % 2 ? GAYA.info : "#FF7AD9"} strokeWidth={4} />
          ))}
        <rect x={0} y={390} width={900} height={150} fill={neon ? "#1B0F3A" : "#2E6FA8"} />
        <polygon points="0,540 360,400 540,400 900,540" fill="#3A3A46" {...garis} strokeWidth={4} />
        <line x1={450} y1={410} x2={450} y2={540} stroke={GAYA.accent} strokeWidth={6} strokeDasharray="22 18" />
        {[110, 790].map((px, i) => (
          <g key={i} fill={GAYA.tinta}>
            <rect x={px} y={200} width={14} height={260} />
            <path d={`M${px + 7} 200 q-80 -10 -120 35 q70 -55 120 -35 q-45 -80 -100 -80 q80 10 100 80 q35 -80 100 -80 q-70 10 -100 80 q70 -25 120 35 q-70 -45 -120 -35z`} />
          </g>
        ))}
        <rect x={470 + Math.sin(frame / 20) * 10} y={455} width={120} height={46} rx={10} fill={neon ? GAYA.info : GAYA.secondary} {...garis} strokeWidth={5} />
      </svg>
    );
  }
  if (id === "g4-era-hd") {
    return (
      <svg width={900} height={540} viewBox="0 0 900 540">
        <Langit a="#7EC8F2" b="#F6D7A7" />
        {Array.from({ length: 12 }, (_, i) => {
          const h = 170 + rnd(i + 30) * 250;
          return <rect key={i} x={i * 76} y={400 - h} width={66} height={h} fill={i % 3 ? "#5A6A8A" : "#3E4A66"} {...garis} strokeWidth={4} />;
        })}
        <rect x={0} y={400} width={900} height={140} fill="#2F3440" />
        <path d="M0 360 Q450 300 900 360 L900 390 Q450 330 0 390Z" fill="#8A93A6" {...garis} strokeWidth={4} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={(frame * 5 + i * 320) % 980 - 80} y={333 - Math.sin(((frame * 5 + i * 320) % 980) / 290) * 20} width={56} height={24} rx={6} fill={[GAYA.secondary, GAYA.accent, GAYA.info][i]} {...garis} strokeWidth={3} />
        ))}
        <rect x={620} y={120} width={200} height={100} fill="#EDEDED" {...garis} strokeWidth={5} />
      </svg>
    );
  }
  // g6: grid 6 peta kota fiktif
  const tema = [
    ["#DDEBF7", "#9BB7D4"],
    ["#F2D29B", "#C8955A"],
    ["#9FD8C9", "#4E9F8C"],
    ["#C9B8E8", "#7E66B8"],
    ["#F5B5A8", "#C9665A"],
    ["#B7D99A", "#6C9A4A"],
  ];
  return (
    <svg width={900} height={540} viewBox="0 0 900 540">
      <rect width={900} height={540} fill={GAYA.tinta} />
      {tema.map(([a, b], i) => {
        const x = 20 + (i % 3) * 293;
        const y = 20 + Math.floor(i / 3) * 260;
        const muncul = Math.min(1, Math.max(0, (frame - i * 6) / 10));
        return (
          <g key={i} opacity={muncul}>
            <rect x={x} y={y} width={273} height={240} fill={a} rx={14} />
            <path d={`M${x} ${y + 120} H${x + 273} M${x + 136} ${y} V${y + 240}`} stroke={b} strokeWidth={14} />
            <circle cx={x + 70 + rnd(i) * 130} cy={y + 60 + rnd(i + 5) * 120} r={22} fill={b} />
            <rect x={x} y={y} width={273} height={240} fill="none" rx={14} {...garis} />
          </g>
        );
      })}
    </svg>
  );
};

/** Kartu gambar game: aset/game/<id>.png kalau ada, kalau tidak ilustrasi cadangan. */
export const KartuGame: React.FC<{ id: IdGame; label: string; dari: number; miring?: number; kenBurns?: boolean }> = ({
  id,
  label,
  dari,
  miring = -2.5,
  kenBurns = true,
}) => {
  const { t, frame } = useDetik();
  if (t < dari) return null;
  const s = pegas(frame, dari);
  const zoom = kenBurns ? 1 + 0.06 * antara(t, dari, dari + 6) : 1;
  const versi = useContext(VersiCtx);
  const asli = versi === "asli" ? ASET.gameAsli(id).find(adaFile) : undefined;
  const path = ASET.game(id);
  const ada = adaFile(path);
  return (
    <div
      style={{
        position: "absolute",
        left: ZONA.kiri,
        top: ZONA.atas + (1 - s) * 500,
        width: ZONA.lebar,
        height: ZONA.tinggi,
        transform: `rotate(${miring}deg)`,
        opacity: Math.min(1, s * 1.4),
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 18,
          overflow: "hidden",
          border: `6px solid ${GAYA.white}`,
          boxShadow: `0 22px 50px rgba(0,0,0,0.55), 10px 10px 0 ${GAYA.tinta}`,
          background: GAYA.tinta,
        }}
      >
        <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom})` }}>
          {asli && /\.(mp4|webm)$/.test(asli) ? (
            // Cuplikan video asli: tanpa suara (narasi tetap jelas), mulai dari awal klip saat kartu muncul
            <Sequence from={f(dari)} layout="none">
              <OffthreadVideo
                src={staticFile(asli)}
                muted
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Sequence>
          ) : asli ? (
            <Img src={staticFile(asli)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : ada ? (
            <Img src={staticFile(path)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : (
            <IlustrasiCadangan id={id} frame={frame - Math.round(dari * 30)} />
          )}
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            padding: "14px 26px",
            background: "linear-gradient(to top, rgba(11,11,18,0.92), rgba(11,11,18,0))",
            fontFamily: FONT.poppins,
            fontWeight: 800,
            fontSize: 46,
            color: GAYA.white,
          }}
        >
          {label}
        </div>
      </div>
      <TitikTandaTangan x={ZONA.lebar - 14} y={14} />
      {asli && (
        <div
          style={{
            position: "absolute",
            right: 22,
            bottom: 22,
            background: "rgba(11,11,18,0.75)",
            borderRadius: 8,
            padding: "3px 10px",
            fontFamily: FONT.mono,
            fontWeight: 700,
            fontSize: 19,
            color: GAYA.light,
          }}
        >
          Cuplikan: Rockstar Games
        </div>
      )}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Sisipan dokumen riset (tangkapan layar ASLI dari Tegar). Tidak tampil kalau file belum ada.
// ---------------------------------------------------------------------------
export type Sisipan = {
  id: string;
  dari: number;
  sampai: number;
  sumber: string;
  /** Kotak stabilo (persen dari gambar), diisi setelah tangkapan layar ada. */
  sorot?: { x: number; y: number; w: number; h: number };
  geser?: number;
};

export const SisipanDokumen: React.FC<{ s: Sisipan }> = ({ s }) => {
  const { t, frame } = useDetik();
  const path = ASET.dokumen(s.id);
  if (t < s.dari || t > s.sampai || !adaFile(path)) return null;
  const op = tampil(t, s.dari, s.sampai, 0.2);
  const m = pegas(frame, s.dari);
  const zoom = 1 + 0.06 * antara(t, s.dari, s.sampai);
  const stabilo = antara(t, s.dari + 0.4, s.dari + 0.9);
  const geser = s.geser ?? 0;
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <AbsoluteFill style={{ background: "rgba(11,11,18,0.55)" }} />
      <div
        style={{
          position: "absolute",
          left: ZONA.kiri + geser,
          top: ZONA.atas + 10 + geser + (1 - m) * 300,
          width: ZONA.lebar,
          transform: `rotate(${2.5}deg)`,
          borderRadius: 18,
          overflow: "hidden",
          background: GAYA.white,
          border: `4px solid ${GAYA.white}`,
          boxShadow: "0 26px 60px rgba(0,0,0,0.6)",
        }}
      >
        {/* Bilah jendela browser orisinal (tanpa tombol OS tertentu) */}
        <div
          style={{
            height: 54,
            background: "#ECEAF4",
            display: "flex",
            alignItems: "center",
            padding: "0 22px",
            fontFamily: FONT.mono,
            fontWeight: 700,
            fontSize: 24,
            color: "#55536A",
          }}
        >
          <div style={{ flex: 1, background: GAYA.white, borderRadius: 999, padding: "6px 18px", whiteSpace: "nowrap", overflow: "hidden" }}>
            {s.sumber}
          </div>
        </div>
        <div style={{ position: "relative", height: 400, overflow: "hidden", background: GAYA.white }}>
          <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: "50% 30%" }}>
            <Img src={staticFile(path)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
            {s.sorot && (
              <div
                style={{
                  position: "absolute",
                  left: `${s.sorot.x}%`,
                  top: `${s.sorot.y}%`,
                  width: `${s.sorot.w * stabilo}%`,
                  height: `${s.sorot.h}%`,
                  background: GAYA.accent,
                  opacity: 0.4,
                  mixBlendMode: "multiply",
                }}
              />
            )}
          </div>
        </div>
      </div>
      <LabelSumber teks={`Sumber: ${s.sumber}`} x={540} y={Y_LABEL_SUMBER} tengah />
    </AbsoluteFill>
  );
};

/** Sapuan tinta diagonal 12° + garis emas (transisi T2). */
export const SapuanTinta: React.FC<{ dari: number }> = ({ dari }) => {
  const { t } = useDetik();
  const p = antara(t, dari, dari + 0.4);
  if (t < dari || p >= 1) return null;
  const x = -1600 + p * 3400;
  return (
    <div style={{ position: "absolute", left: x, top: -400, width: 520, height: 2800, transform: "rotate(12deg)" }}>
      <div style={{ position: "absolute", inset: 0, background: GAYA.tinta }} />
      <div style={{ position: "absolute", left: -36, top: 0, width: 28, height: "100%", background: GAYA.accent }} />
    </div>
  );
};

/** Kilatan emas (transisi T7): opasitas 0 → 0,35 → 0 dalam 8 frame. */
export const KilatanEmas: React.FC<{ dari: number }> = ({ dari }) => {
  const { frame } = useDetik();
  const k = frame - Math.round(dari * 30);
  if (k < 0 || k > 8) return null;
  const op = k <= 4 ? (k / 4) * 0.35 : ((8 - k) / 4) * 0.35;
  return <AbsoluteFill style={{ background: GAYA.accent, opacity: op }} />;
};

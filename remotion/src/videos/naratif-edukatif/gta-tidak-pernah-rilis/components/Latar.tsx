import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { GAYA, rnd } from "../gaya";

const BINTANG = Array.from({ length: 34 }, (_, i) => ({
  x: Math.round(rnd(i + 1) * 1040) + 20,
  y: Math.round(rnd(i + 51) * 1100) + 60,
  r: i % 4 === 0 ? 4 : 2,
  fase: rnd(i + 101) * Math.PI * 2,
}));

/** Gedung siluet kota fiktif (orisinal), tinggi acak deterministik. */
const GEDUNG = Array.from({ length: 22 }, (_, i) => ({
  x: i * 56 - 40,
  w: 44 + Math.round(rnd(i + 7) * 30),
  h: 120 + Math.round(rnd(i + 17) * 260),
}));

/** Siluet kota senja (dipakai juga di hook, bisa jadi wireframe). */
export const KotaSenja: React.FC<{ wireframe?: number; geser?: number; atas?: number }> = ({
  wireframe = 0,
  geser = 0,
  atas = 1080,
}) => (
  <svg
    width={1200}
    height={460}
    viewBox="0 0 1200 460"
    style={{ position: "absolute", left: -60 + geser, top: atas }}
  >
    <defs>
      <linearGradient id="senja" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={GAYA.accent} stopOpacity={0.55} />
        <stop offset="0.55" stopColor={GAYA.secondary} stopOpacity={0.35} />
        <stop offset="1" stopColor={GAYA.primary} stopOpacity={0} />
      </linearGradient>
    </defs>
    {/* Matahari senja */}
    <circle cx={600} cy={330} r={170} fill="url(#senja)" opacity={1 - wireframe} />
    {GEDUNG.map((g, i) => (
      <rect
        key={i}
        x={g.x}
        y={460 - g.h}
        width={g.w}
        height={g.h}
        fill={GAYA.tinta}
        fillOpacity={0.92 * (1 - wireframe)}
        stroke={GAYA.info}
        strokeOpacity={wireframe}
        strokeWidth={3}
        strokeDasharray={wireframe > 0 ? "10 8" : undefined}
      />
    ))}
    {/* Pohon palem orisinal */}
    {[90, 1080].map((px, i) => (
      <g key={i} opacity={1 - wireframe} fill={GAYA.tinta}>
        <rect x={px} y={250} width={12} height={210} />
        <path d={`M${px + 6} 250 q-70 -10 -110 30 q60 -50 110 -30 q-40 -70 -90 -70 q70 10 90 70 q30 -70 90 -70 q-60 10 -90 70 q60 -20 110 30 q-60 -40 -110 -30z`} />
      </g>
    ))}
  </svg>
);

/** Latar gelap Tegar: gradasi, grid tipis, bintang berkedip, dua cahaya, kota senja parallax. */
export const Latar: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{ background: `linear-gradient(170deg, ${GAYA.dark} 0%, ${GAYA.dark2} 100%)`, overflow: "hidden" }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.025) 2px, transparent 2px)",
          backgroundSize: "48px 48px",
        }}
      />
      {[
        { x: 220 + Math.sin(frame / 45) * 90, y: 520 + Math.cos(frame / 55) * 70, w: 600, c: `${GAYA.primary}55` },
        { x: 860 + Math.cos(frame / 50) * 80, y: 1180 + Math.sin(frame / 40) * 90, w: 520, c: `${GAYA.accent}22` },
      ].map((g, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: g.x - g.w / 2,
            top: g.y - g.w / 2,
            width: g.w,
            height: g.w,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${g.c} 0%, transparent 70%)`,
          }}
        />
      ))}
      {BINTANG.map((b, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: b.x,
            top: b.y,
            width: b.r * 2,
            height: b.r * 2,
            borderRadius: "50%",
            background: GAYA.light,
            opacity: 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(frame / 18 + b.fase)),
          }}
        />
      ))}
      {/* Kota senja jauh, bergerak pelan (parallax) */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.35 }}>
        <KotaSenja geser={-((frame * 0.15) % 56)} atas={1460} />
      </div>
    </AbsoluteFill>
  );
};

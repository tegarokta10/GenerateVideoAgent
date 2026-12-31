import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ProgressBar } from "../../../../components/ProgressBar";
import { GAYA, rnd } from "../gaya";

const BINTANG = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: Math.round(rnd(i + 1) * 1020) + 30,
  y: Math.round(rnd(i + 41) * 1780) + 70,
  ukuran: i % 3 === 0 ? 8 : 4,
  fase: rnd(i + 99) * Math.PI * 2,
}));

/** Latar gradasi gelap Tegar + grid pixel tipis + bintang berkedip + wordmark TV. */
export const LatarRetro: React.FC<{ sembunyikanWordmark?: boolean }> = ({ sembunyikanWordmark }) => {
  const frame = useCurrentFrame();
  const glow1X = 220 + Math.sin(frame / 45) * 90;
  const glow1Y = 480 + Math.cos(frame / 55) * 70;
  const glow2X = 820 + Math.cos(frame / 50) * 80;
  const glow2Y = 1220 + Math.sin(frame / 40) * 90;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(170deg, ${GAYA.dark} 0%, ${GAYA.dark2} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Grid pixel retro halus */}
      <AbsoluteFill
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.03) 2px, transparent 2px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Dua cahaya ungu lembut */}
      <div
        style={{
          position: "absolute",
          left: glow1X - 280,
          top: glow1Y - 280,
          width: 560,
          height: 560,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${GAYA.primary}44 0%, transparent 70%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: glow2X - 240,
          top: glow2Y - 240,
          width: 480,
          height: 480,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${GAYA.secondary}26 0%, transparent 70%)`,
        }}
      />

      {/* Bintang pixel berkedip */}
      {BINTANG.map((b) => {
        const op = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(frame / 14 + b.fase));
        return (
          <div
            key={b.id}
            style={{
              position: "absolute",
              left: b.x,
              top: b.y,
              width: b.ukuran,
              height: b.ukuran,
              background: b.id % 5 === 0 ? GAYA.accent : GAYA.light,
              opacity: op,
            }}
          />
        );
      })}

      <ProgressBar warna={GAYA.accent} tinggi={10} atas={34} />

      {!sembunyikanWordmark && (
        <div
          style={{
            position: "absolute",
            top: 62,
            right: 72,
            fontFamily: GAYA.fontJudul,
            fontWeight: 800,
            fontSize: 64,
            color: GAYA.white,
            letterSpacing: -2,
            zIndex: 50,
            textShadow: "0 4px 14px rgba(0,0,0,0.45)",
          }}
        >
          TV<span style={{ color: GAYA.accent }}>.</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

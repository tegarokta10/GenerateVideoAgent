import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { ProgressBar } from "../../../../components/ProgressBar";
import { BABAK, FONT, GAYA, KARTU_PENUTUP_MULAI, pegas, tampil } from "../gaya";

/** Wordmark TV. (kanan atas, Y 62–150) + progress bar + badge hook & label seri. */
export const Overlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const badgeOp = tampil(t, 0.15, BABAK.hook[1] + 0.3, 0.3);
  const badgeMasuk = pegas(frame, 0.15);
  const goyang = Math.sin(frame / 3) * 12 * Math.max(0, 1 - t / 1.6);
  const labelOp = tampil(t, 0.5, BABAK.hook[1] + 0.3, 0.4); // hanya saat hook, agar tidak menabrak kartu
  const wordmarkOp = t < KARTU_PENUTUP_MULAI ? 1 : 0;

  return (
    <>
      <ProgressBar warna={GAYA.accent} tinggi={10} />

      <div
        style={{
          position: "absolute",
          right: 80,
          top: 62,
          height: 88,
          display: "flex",
          alignItems: "flex-end",
          fontFamily: FONT.poppins,
          fontWeight: 800,
          fontSize: 76,
          lineHeight: 1,
          color: GAYA.white,
          opacity: wordmarkOp,
          letterSpacing: -2,
        }}
      >
        TV<span style={{ color: GAYA.accent }}>.</span>
      </div>

      {badgeOp > 0 && (
        <div
          style={{
            position: "absolute",
            left: 80,
            top: 235,
            opacity: badgeOp,
            transform: `translateX(${(1 - badgeMasuk) * -500}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              background: GAYA.secondary,
              borderRadius: 26,
              padding: "16px 34px 16px 18px",
              border: `4px solid ${GAYA.tinta}`,
              boxShadow: `8px 8px 0 ${GAYA.tinta}`,
            }}
          >
            <svg width={76} height={76} viewBox="0 0 76 76" style={{ transform: `rotate(${goyang}deg)` }}>
              <circle cx={38} cy={38} r={34} fill={GAYA.white} />
              <rect x={33} y={14} width={10} height={32} rx={5} fill={GAYA.secondary} />
              <circle cx={38} cy={57} r={6} fill={GAYA.secondary} />
            </svg>
            <span style={{ fontFamily: FONT.poppins, fontWeight: 800, fontSize: 50, color: GAYA.white }}>
              KALAU GTA NGGAK ADA?
            </span>
          </div>
        </div>
      )}

      {labelOp > 0 && (
        <div
          style={{
            position: "absolute",
            left: 84,
            top: 372,
            opacity: labelOp,
            fontFamily: FONT.mono,
            fontWeight: 700,
            fontSize: 30,
            color: GAYA.light,
            letterSpacing: 1,
          }}
        >
          Seri GTA · ep. 1
        </div>
      )}
    </>
  );
};

import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { KarakterTegar } from "../components/KarakterTegar";
import { PixelBox } from "../components/PixelBox";
import { GAYA } from "../gaya";

const KOTAK_MOSAIC = Array.from({ length: 18 }, (_, i) => i);

/**
 * Babak 2 (9.70 - 14.00s):
 * Transisi mosaic singkat + kartu judul BULLET POOLING + AI Tegar masuk
 */
export const AdeganJudul: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const kartuSpring = spring({ frame: frame - 4, fps, config: { damping: 14 } });
  const scaleKartu = interpolate(kartuSpring, [0, 1], [0.78, 1]);
  const mosaicOp = interpolate(frame, [0, 14], [1, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      {/* Label seri di atas */}
      <div
        style={{
          position: "absolute",
          top: 215,
          left: 80,
          background: GAYA.primary,
          border: `3px solid ${GAYA.white}`,
          padding: "10px 24px",
          fontFamily: GAYA.fontPixel,
          fontWeight: 800,
          fontSize: 26,
          color: GAYA.light,
          boxShadow: "0 6px 0 #070511",
        }}
      >
        JURNAL BELAJAR VIDEO AI
      </div>

      {/* Kartu judul retro */}
      <div
        style={{
          position: "absolute",
          top: 320,
          left: 80,
          right: 80,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${scaleKartu})`,
          opacity: kartuSpring,
        }}
      >
        <PixelBox judul="TEKNIK OPTIMASI GAME" warnaHeader={GAYA.primary} lebar={920}>
          <div style={{ textAlign: "center", padding: "28px 16px" }}>
            <div
              style={{
                fontFamily: GAYA.fontPixel,
                fontWeight: 800,
                fontSize: 26,
                color: GAYA.accent,
                marginBottom: 12,
                letterSpacing: 3,
              }}
            >
              ★ ITEM GET! ★
            </div>
            <div
              style={{
                fontFamily: GAYA.fontJudul,
                fontWeight: 900,
                fontSize: 84,
                lineHeight: 1.05,
                color: GAYA.white,
                textShadow: `0 6px 0 ${GAYA.primary}`,
              }}
            >
              BULLET <span style={{ color: GAYA.accent }}>POOLING</span>
            </div>
            <div
              style={{
                marginTop: 18,
                fontFamily: GAYA.fontIsi,
                fontWeight: 600,
                fontSize: 30,
                color: GAYA.light,
              }}
            >
              Rahasia ribuan peluru tanpa bikin ngelag
            </div>
          </div>
        </PixelBox>
      </div>

      {/* Karakter AI Tegar versi pixel (diam & ngomong) berbicara di bawah kartu */}
      <KarakterTegar x={540} y={965} tinggi={430} namaPill="Tegar" modePixel />

      {/* Efek mosaic cepat di awal babak */}
      {mosaicOp > 0 && (
        <AbsoluteFill
          style={{
            display: "flex",
            flexWrap: "wrap",
            opacity: mosaicOp,
            pointerEvents: "none",
          }}
        >
          {KOTAK_MOSAIC.map((idx) => (
            <div
              key={idx}
              style={{
                width: 360,
                height: 320,
                background: idx % 2 === 0 ? GAYA.primary : GAYA.dark,
                border: `2px solid ${GAYA.dark2}`,
              }}
            />
          ))}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { PixelBox } from "../components/PixelBox";
import { ASET, GAYA } from "../gaya";

/**
 * Babak 9 (71.90 - 76.40s, durasi 4.5s = 135 frame):
 * Rekaman asli Meowtroblast dalam bingkai SAVE FILE + Logo meow.png + badge 60 FPS STABIL
 */
export const AdeganGameSaya: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const masuk = spring({ frame, fps, config: { damping: 16 } });
  const skala = interpolate(masuk, [0, 1], [0.88, 1]);
  const denyut = 0.55 + 0.45 * Math.sin(frame / 6);

  return (
    <AbsoluteFill>
      {/* Badge Game Saya di atas */}
      <div
        style={{
          position: "absolute",
          top: 215,
          left: 80,
          background: GAYA.green,
          border: `4px solid ${GAYA.white}`,
          padding: "12px 26px",
          fontFamily: GAYA.fontPixel,
          fontWeight: 800,
          fontSize: 28,
          color: GAYA.dark,
          boxShadow: "0 6px 0 #070511",
        }}
      >
        ★ GAME BUATAN SAYA
      </div>

      {/* Bingkai SAVE FILE: MEOWTROBLAST (dinaikkan & di-crop ke area gameplay tanpa bar hitam) */}
      <div
        style={{
          position: "absolute",
          top: 295,
          left: 80,
          right: 80,
          transform: `scale(${skala})`,
          opacity: masuk,
        }}
      >
        <PixelBox judul="SAVE FILE: MEOWTROBLAST" warnaHeader={GAYA.primary} lebar={920} tinggi={600}>
          <div style={{ position: "relative", width: "100%", height: "100%", background: "#0B0816", overflow: "hidden" }}>
            <OffthreadVideo
              src={staticFile(ASET.vidMeow)}
              muted
              style={{
                position: "absolute",
                left: -38,
                top: -625,
                width: 996,
                height: 1771,
              }}
            />

            {/* Logo game di pojok kiri atas frame (diperkecil agar tidak menutupi gameplay) */}
            <div
              style={{
                position: "absolute",
                top: 14,
                left: 14,
                background: "rgba(18,14,36,0.88)",
                border: `3px solid ${GAYA.white}`,
                padding: "6px 12px",
              }}
            >
              <Img
                src={staticFile(ASET.meowLogo)}
                style={{
                  height: 54,
                  objectFit: "contain",
                }}
              />
            </div>

            {/* Badge FPS stabil di pojok kanan atas */}
            <div
              style={{
                position: "absolute",
                top: 14,
                right: 14,
                background: "rgba(18,14,36,0.92)",
                border: `4px solid ${GAYA.green}`,
                padding: "10px 18px",
                display: "flex",
                alignItems: "center",
                gap: 10,
                boxShadow: "0 6px 0 #070511",
              }}
            >
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  background: GAYA.accent,
                  opacity: denyut,
                }}
              />
              <span
                style={{
                  fontFamily: GAYA.fontPixel,
                  fontWeight: 900,
                  fontSize: 26,
                  color: GAYA.green,
                }}
              >
                60 FPS STABIL
              </span>
            </div>
          </div>
        </PixelBox>
      </div>

      {/* Teks penjelas di bawah kotak (luar PixelBox) */}
      <div
        style={{
          position: "absolute",
          top: 920,
          left: 80,
          right: 80,
          background: "rgba(18,14,36,0.95)",
          border: `3px solid ${GAYA.accent}`,
          padding: "14px 20px",
          textAlign: "center",
          fontFamily: GAYA.fontJudul,
          fontWeight: 800,
          fontSize: 32,
          color: GAYA.white,
          boxShadow: "0 6px 0 #070511",
        }}
      >
        Ribuan Peluru Tetap <span style={{ color: GAYA.green }}>LANCAR</span> dengan Pooling
      </div>
    </AbsoluteFill>
  );
};

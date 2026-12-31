import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PixelBox } from "../components/PixelBox";
import { ASET, GAYA, f } from "../gaya";

const GAMEPLAY_KLIP = [
  { label: "VAMPIRE SURVIVORS", src: ASET.vidVampire, mulai: 0, durasi: 90 },  // 3 dtk × 30fps
  { label: "HOLOCURE", src: ASET.vidHolocure, mulai: 90, durasi: 90 },          // 3 dtk × 30fps
] as const;

/**
 * Babak 1 (0.00 - 9.70s):
 * - 0.00 - 6.00s (0 - 180f): Gameplay Vampire Survivors (3s) & HoloCure (3s)
 * - 6.00 - 9.70s (180 - 291f): Gameplay Meowtroblast singkat penuh peluru
 */
export const AdeganHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeSpring = spring({ frame, fps, config: { damping: 14 } });
  const goyangTandaSeru = Math.sin(frame / 4) * (frame < 40 ? 12 : 3);
  const jumlahPeluru = Math.round(interpolate(frame, [0, 220], [12, 1024], { extrapolateRight: "clamp" }));

  const tampilArena = frame >= 180;

  return (
    <AbsoluteFill>
      {/* 0 - 6 detik: Vampire Survivors (3s) & HoloCure (3s) */}
      {!tampilArena &&
        GAMEPLAY_KLIP.map((klip) => (
          <Sequence key={klip.label} from={klip.mulai} durationInFrames={klip.durasi}>
            <AbsoluteFill style={{ background: GAYA.dark }}>
              <OffthreadVideo
                src={staticFile(klip.src)}
                muted
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              {/* Scrim gelap atas dan bawah agar HUD & caption terbaca tajam */}
              <AbsoluteFill
                style={{
                  background:
                    "linear-gradient(180deg, rgba(24,24,35,0.72) 0%, rgba(24,24,35,0.08) 32%, rgba(24,24,35,0.18) 60%, rgba(24,24,35,0.88) 100%)",
                }}
              />
              {/* Label nama game di atas kotak gameplay */}
              <div
                style={{
                  position: "absolute",
                  top: 390,
                  left: 72,
                  background: "rgba(18,14,36,0.92)",
                  border: `3px solid ${GAYA.white}`,
                  padding: "10px 24px",
                  fontFamily: GAYA.fontPixel,
                  fontWeight: 800,
                  fontSize: 28,
                  color: GAYA.accent,
                  boxShadow: "0 6px 0 #070511",
                }}
              >
                ▶ {klip.label}
              </div>
            </AbsoluteFill>
          </Sequence>
        ))}

      {/* 6 - 9.7 detik: Gameplay Meowtroblast singkat (di-crop pas ke area gameplay) */}
      {tampilArena && (
        <AbsoluteFill>
          <div style={{ position: "absolute", top: 320, left: 80, right: 80 }}>
            <PixelBox
              judul="MEOWTROBLAST — RIBUAN PELURU!"
              warnaHeader={GAYA.primary}
              lebar={920}
              tinggi={600}
            >
              <div style={{ position: "relative", width: "100%", height: "100%", background: "#16112B", overflow: "hidden" }}>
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
              </div>
            </PixelBox>
          </div>

          {/* Teks penjelas di bawah kotak (luar PixelBox) */}
          <div
            style={{
              position: "absolute",
              top: 944,
              left: 80,
              right: 80,
              background: "rgba(18,14,36,0.95)",
              border: `4px solid ${GAYA.accent}`,
              padding: "16px 24px",
              textAlign: "center",
              fontFamily: GAYA.fontJudul,
              fontWeight: 800,
              fontSize: 42,
              color: GAYA.white,
              boxShadow: "0 8px 0 #070511",
            }}
          >
            KENAPA <span style={{ color: GAYA.secondary }}>TIDAK NGELAG?</span>
          </div>
        </AbsoluteFill>
      )}

      {/* HUD Hook Badge kiri atas (Y 215-330) */}
      <div
        style={{
          position: "absolute",
          top: 215,
          left: 72,
          display: "flex",
          alignItems: "center",
          gap: 16,
          background: GAYA.secondary,
          border: `4px solid ${GAYA.white}`,
          padding: "14px 28px",
          boxShadow: "0 8px 0 #070511",
          transform: `scale(${badgeSpring})`,
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            background: GAYA.accent,
            color: GAYA.dark,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: GAYA.fontJudul,
            fontWeight: 900,
            fontSize: 32,
            transform: `rotate(${goyangTandaSeru}deg)`,
          }}
        >
          !
        </div>
        <span
          style={{
            fontFamily: GAYA.fontJudul,
            fontWeight: 800,
            fontSize: 40,
            color: GAYA.white,
          }}
        >
          1.000+ PELURU?
        </span>
      </div>

      {/* Counter peluru kanan atas (Y 215) */}
      <div
        style={{
          position: "absolute",
          top: 222,
          right: 72,
          background: "rgba(18,14,36,0.92)",
          border: `4px solid ${GAYA.accent}`,
          padding: "12px 22px",
          fontFamily: GAYA.fontPixel,
          fontWeight: 800,
          fontSize: 28,
          color: GAYA.accent,
          boxShadow: "0 8px 0 #070511",
        }}
      >
        PELURU: {jumlahPeluru.toLocaleString("id-ID")}
      </div>

      {/* Progress strip 4 game selama 6 detik awal */}
      {!tampilArena && (
        <div
          style={{
            position: "absolute",
            top: 344,
            left: 72,
            right: 72,
            display: "flex",
            gap: 10,
          }}
        >
          {GAMEPLAY_KLIP.map((k, idx) => {
            const aktif = frame >= k.mulai && frame < k.mulai + k.durasi;
            const lewat = frame >= k.mulai + k.durasi;
            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: 10,
                  background: aktif ? GAYA.accent : lewat ? GAYA.primary : "rgba(255,255,255,0.28)",
                  border: "2px solid #FFFFFF",
                }}
              />
            );
          })}
        </div>
      )}
    </AbsoluteFill>
  );
};

export const DURASI_HOOK = f(9.7);

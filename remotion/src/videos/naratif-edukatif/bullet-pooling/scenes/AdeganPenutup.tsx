import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { KarakterTegar } from "../components/KarakterTegar";
import { PixelBox } from "../components/PixelBox";
import { ASET, GAYA } from "../gaya";

/**
 * Babak 10 (76.40 - 85.50s, durasi 9.1s = 273 frame):
 * - 0 - 144f (76.4 - 81.2s): Karakter Tegar & kotak dialog retro "PAKAI ULANG > BUAT BARU ▼"
 * - 144 - 273f (81.2 - 85.5s): Kartu penutup TV. + Tegar Virdan + ajakan komentar
 */
export const AdeganPenutup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const kartuAkhir = frame >= 144;
  const frameKartu = Math.max(0, frame - 144);
  const sKartu = spring({ frame: frameKartu, fps, config: { damping: 16 } });
  const kedipPanah = Math.floor(frame / 10) % 2 === 0;

  return (
    <AbsoluteFill>
      {!kartuAkhir ? (
        <>
          {/* Badge Save Point */}
          <div
            style={{
              position: "absolute",
              top: 215,
              left: 80,
              background: GAYA.primary,
              border: `4px solid ${GAYA.white}`,
              padding: "12px 26px",
              fontFamily: GAYA.fontPixel,
              fontWeight: 800,
              fontSize: 28,
              color: GAYA.accent,
              boxShadow: "0 6px 0 #070511",
            }}
          >
            ★ SAVE POINT — KESIMPULAN
          </div>

          {/* Kotak dialog retro di atas */}
          <div style={{ position: "absolute", top: 315, left: 80, right: 80 }}>
            <PixelBox judul="RINGKASAN GAME DEV" warnaHeader={GAYA.primary} lebar={920}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 24,
                  padding: "12px 8px",
                }}
              >
                <Img
                  src={staticFile(ASET.tegarPixelDiam)}
                  style={{
                    width: 150,
                    height: 190,
                    objectFit: "contain",
                    imageRendering: "auto",
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: GAYA.fontJudul,
                      fontWeight: 900,
                      fontSize: 44,
                      lineHeight: 1.15,
                      color: GAYA.white,
                    }}
                  >
                    PAKAI ULANG <span style={{ color: GAYA.accent }}>&gt;</span> BUAT BARU{" "}
                    <span style={{ color: GAYA.accent, opacity: kedipPanah ? 1 : 0.2 }}>▼</span>
                  </div>
                  <div
                    style={{
                      fontFamily: GAYA.fontIsi,
                      fontWeight: 500,
                      fontSize: 28,
                      color: GAYA.light,
                      marginTop: 12,
                    }}
                  >
                    Game mulus bukan karena CPU kuat, tapi karena tidak membuang-buang!
                  </div>
                </div>
              </div>
            </PixelBox>
          </div>

          {/* AI Tegar versi pixel (diam & ngomong) berbicara */}
          <KarakterTegar x={540} y={970} tinggi={420} namaPill="Tegar" modePixel />
        </>
      ) : (
        /* Kartu Penutup (81.20 - 85.50s) */
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 290 }}>
          <div
            style={{
              width: 920,
              background: "#120E24",
              border: `5px solid ${GAYA.white}`,
              padding: "44px 42px",
              boxShadow: "0 14px 0 #070511, 0 28px 60px rgba(0,0,0,0.6)",
              transform: `scale(${interpolate(sKartu, [0, 1], [0.85, 1])})`,
              opacity: sKartu,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  fontFamily: GAYA.fontPixel,
                  fontWeight: 800,
                  fontSize: 26,
                  color: GAYA.accent,
                  letterSpacing: 2,
                }}
              >
                NEXT EPISODE?
              </div>
              <div
                style={{
                  background: GAYA.primary,
                  border: `3px solid ${GAYA.accent}`,
                  padding: "6px 18px",
                  fontFamily: GAYA.fontPixel,
                  fontWeight: 900,
                  fontSize: 24,
                  color: GAYA.white,
                  boxShadow: "0 4px 0 #070511",
                }}
              >
                ★ HALAMAN KE-3
              </div>
            </div>
            <div
              style={{
                fontFamily: GAYA.fontJudul,
                fontWeight: 900,
                fontSize: 64,
                lineHeight: 1.12,
                color: GAYA.white,
              }}
            >
              Tulis teknik game berikutnya di <span style={{ color: GAYA.accent }}>komentar!</span>
            </div>
            <div
              style={{
                marginTop: 32,
                paddingTop: 24,
                borderTop: "3px solid rgba(255,255,255,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  fontFamily: GAYA.fontJudul,
                  fontWeight: 800,
                  fontSize: 32,
                  color: GAYA.light,
                }}
              >
                Jurnal Belajar Video AI <span style={{ color: GAYA.accent }}>• Hal. 3</span>
              </div>
              <div
                style={{
                  fontFamily: GAYA.fontJudul,
                  fontWeight: 900,
                  fontSize: 48,
                  color: GAYA.white,
                }}
              >
                TV<span style={{ color: GAYA.accent }}>.</span>
              </div>
            </div>
          </div>

          <KarakterTegar
            x={300}
            y={1020}
            tinggi={360}
            namaPill="Tegar Virdan"
            masukDariFrame={0}
            modePixel
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

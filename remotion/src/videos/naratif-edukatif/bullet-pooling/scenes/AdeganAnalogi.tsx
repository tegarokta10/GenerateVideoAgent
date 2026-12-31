import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BarStatus, PixelBox } from "../components/PixelBox";
import { GAYA } from "../gaya";

/** Ikon piring SVG tajam agar terlihat bersih tanpa aset eksternal. */
const PiringSVG: React.FC<{ kotor?: boolean; ukuran?: number }> = ({ kotor, ukuran = 72 }) => (
  <svg width={ukuran} height={ukuran} viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="28" fill={kotor ? "#D7C9AA" : "#FFFFFF"} stroke="#181823" strokeWidth="4" />
    <circle
      cx="32"
      cy="32"
      r="18"
      fill="none"
      stroke={kotor ? "#FF4F7B" : "#5221E6"}
      strokeWidth="3"
      strokeDasharray={kotor ? "6 4" : undefined}
    />
    {kotor && (
      <>
        <circle cx="26" cy="28" r="4" fill="#A85C32" />
        <circle cx="38" cy="36" r="3" fill="#FF4F7B" />
      </>
    )}
  </svg>
);

/**
 * Babak 5 & 6 (33.00 - 51.60s, durasi 18.6s = 558 frame):
 * - 0 - 243f (33.0 - 41.1s): Warung boros (tiap pembeli beli piring baru -> buang)
 * - 243 - 558f (41.1 - 51.6s): Warung pintar (rak piring -> pakai -> cuci -> rak)
 */
export const AdeganAnalogi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const faseSolusi = frame >= 243;
  const frameSolusi = Math.max(0, frame - 243);

  const uangWarung = faseSolusi
    ? 88
    : interpolate(frame, [0, 220], [92, 14], { extrapolateRight: "clamp" });

  // Siklus animasi piring (40 frame per putaran)
  const progBoros = (frame % 40) / 40;
  const progSolusi = (frameSolusi % 80) / 80; // 0..0.33 ambil, 0.33..0.66 cuci, 0.66..1 kembali ke rak

  const piringAngle = progSolusi * Math.PI * 2 - Math.PI / 2;
  const piringCX = 430 + Math.cos(piringAngle) * 210;
  const piringCY = 290 + Math.sin(piringAngle) * 145;

  const badgeSolusi = spring({
    frame: Math.max(0, frameSolusi - 120),
    fps,
    config: { damping: 14 },
  });

  return (
    <AbsoluteFill>
      {/* Badge topik analogi */}
      <div
        style={{
          position: "absolute",
          top: 215,
          left: 80,
          background: faseSolusi ? GAYA.green : GAYA.accent,
          border: `4px solid ${GAYA.white}`,
          padding: "12px 26px",
          fontFamily: GAYA.fontPixel,
          fontWeight: 800,
          fontSize: 28,
          color: GAYA.dark,
          boxShadow: "0 6px 0 #070511",
        }}
      >
        {faseSolusi ? "★ ANALOGI: WARUNG PINTAR" : "ANALOGI: WARUNG MAKAN"}
      </div>

      <div style={{ position: "absolute", top: 310, left: 80, right: 80 }}>
        <PixelBox
          judul={faseSolusi ? "SISTEM RAK PIRING (POOLING)" : "PIRING BARU → DIBUANG"}
          warnaHeader={faseSolusi ? GAYA.primary : GAYA.secondary}
          lebar={920}
          tinggi={780}
        >
          <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
            <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
              <div style={{ flex: 1 }}>
                <BarStatus
                  label="UANG WARUNG"
                  persen={uangWarung}
                  warna={faseSolusi ? GAYA.green : GAYA.secondary}
                  teksKanan={faseSolusi ? "HEMAT & AMAN" : "TERUS TURUN!"}
                />
              </div>
              {faseSolusi && (
                <div
                  style={{
                    background: "#0B0816",
                    border: `3px solid ${GAYA.accent}`,
                    padding: "10px 20px",
                    fontFamily: GAYA.fontPixel,
                    fontWeight: 800,
                    fontSize: 26,
                    color: GAYA.accent,
                  }}
                >
                  RAK PIRING: 10
                </div>
              )}
            </div>

            {!faseSolusi ? (
              /* Fase Boros */
              <div
                style={{
                  position: "relative",
                  flex: 1,
                  marginTop: 22,
                  background: "#1B1534",
                  border: "3px solid rgba(255,255,255,0.22)",
                }}
              >
                {/* 3 kotak alur: Beli Baru -> Pembeli -> Sampah */}
                <div
                  style={{
                    position: "absolute",
                    top: 60,
                    left: 36,
                    width: 220,
                    padding: 18,
                    background: "#261E47",
                    border: `3px solid ${GAYA.white}`,
                    textAlign: "center",
                    fontFamily: GAYA.fontPixel,
                    fontWeight: 800,
                    fontSize: 24,
                    color: GAYA.accent,
                  }}
                >
                  BELI BARU
                  <div style={{ fontSize: 20, color: GAYA.light, marginTop: 6 }}>-Rp terus!</div>
                </div>

                <div
                  style={{
                    position: "absolute",
                    top: 60,
                    left: 325,
                    width: 220,
                    padding: 18,
                    background: "#261E47",
                    border: `3px solid ${GAYA.white}`,
                    textAlign: "center",
                    fontFamily: GAYA.fontPixel,
                    fontWeight: 800,
                    fontSize: 24,
                    color: GAYA.white,
                  }}
                >
                  PEMBELI
                  <div style={{ fontSize: 20, color: GAYA.light, marginTop: 6 }}>Selesai makan</div>
                </div>

                <div
                  style={{
                    position: "absolute",
                    top: 60,
                    right: 36,
                    width: 220,
                    padding: 18,
                    background: "#3D1730",
                    border: `3px solid ${GAYA.secondary}`,
                    textAlign: "center",
                    fontFamily: GAYA.fontPixel,
                    fontWeight: 800,
                    fontSize: 24,
                    color: GAYA.secondary,
                  }}
                >
                  SAMPAH!
                  <div style={{ fontSize: 20, color: GAYA.white, marginTop: 6 }}>Dapur penuh</div>
                </div>

                {/* Piring bergerak dari Beli Baru -> Sampah */}
                <div
                  style={{
                    position: "absolute",
                    left: interpolate(progBoros, [0, 0.5, 1], [110, 400, 690]),
                    top: interpolate(progBoros, [0, 0.5, 1], [235, 220, 265]),
                  }}
                >
                  <PiringSVG kotor={progBoros > 0.5} ukuran={86} />
                </div>
              </div>
            ) : (
              /* Fase Solusi: Siklus Rak Piring */
              <div
                style={{
                  position: "relative",
                  flex: 1,
                  marginTop: 22,
                  background: "#1B1534",
                  border: "3px solid rgba(255,255,255,0.22)",
                }}
              >
                {/* Lingkaran jalur putaran */}
                <div
                  style={{
                    position: "absolute",
                    left: 430 - 210,
                    top: 290 - 145,
                    width: 420,
                    height: 290,
                    borderRadius: "50%",
                    border: `4px dashed ${GAYA.primary}`,
                  }}
                />

                {/* Titik atas: RAK */}
                <div
                  style={{
                    position: "absolute",
                    left: 315,
                    top: 42,
                    width: 230,
                    padding: "12px 16px",
                    background: GAYA.primary,
                    border: `3px solid ${GAYA.white}`,
                    textAlign: "center",
                    fontFamily: GAYA.fontPixel,
                    fontWeight: 800,
                    fontSize: 24,
                    color: GAYA.white,
                  }}
                >
                  1. RAK (STOK)
                </div>

                {/* Titik kanan: PEMBELI */}
                <div
                  style={{
                    position: "absolute",
                    right: 28,
                    top: 235,
                    width: 210,
                    padding: "12px 14px",
                    background: "#2A204E",
                    border: `3px solid ${GAYA.accent}`,
                    textAlign: "center",
                    fontFamily: GAYA.fontPixel,
                    fontWeight: 800,
                    fontSize: 24,
                    color: GAYA.accent,
                  }}
                >
                  2. DIPAKAI
                </div>

                {/* Titik bawah: CUCI */}
                <div
                  style={{
                    position: "absolute",
                    left: 315,
                    bottom: 88,
                    width: 230,
                    padding: "12px 16px",
                    background: "#134B3D",
                    border: `3px solid ${GAYA.green}`,
                    textAlign: "center",
                    fontFamily: GAYA.fontPixel,
                    fontWeight: 800,
                    fontSize: 24,
                    color: GAYA.green,
                  }}
                >
                  3. DICUCI BERSIH
                </div>

                {/* Titik kiri: KEMBALI */}
                <div
                  style={{
                    position: "absolute",
                    left: 28,
                    top: 235,
                    width: 210,
                    padding: "12px 14px",
                    background: "#2A204E",
                    border: `3px solid ${GAYA.white}`,
                    textAlign: "center",
                    fontFamily: GAYA.fontPixel,
                    fontWeight: 800,
                    fontSize: 24,
                    color: GAYA.white,
                  }}
                >
                  4. BALIK KE RAK
                </div>

                {/* Piring yang berputar */}
                <div
                  style={{
                    position: "absolute",
                    left: piringCX - 42,
                    top: piringCY - 42,
                  }}
                >
                  <PiringSVG kotor={progSolusi > 0.25 && progSolusi < 0.65} ukuran={84} />
                </div>
              </div>
            )}
          </div>
        </PixelBox>
      </div>

      {/* Teks penjelas di bawah kotak (luar PixelBox) */}
      {!faseSolusi ? (
        <div
          style={{
            position: "absolute",
            top: 1112,
            left: 80,
            right: 80,
            padding: "16px 24px",
            background: "rgba(61, 23, 48, 0.94)",
            border: `3px solid ${GAYA.secondary}`,
            fontFamily: GAYA.fontJudul,
            fontWeight: 800,
            fontSize: 32,
            color: GAYA.white,
            textAlign: "center",
            boxShadow: "0 6px 0 #070511",
          }}
        >
          Boros biaya & dapur penuh sampah!
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            top: 1112,
            left: 80,
            right: 80,
            background: GAYA.accent,
            color: GAYA.dark,
            padding: "14px 24px",
            border: `4px solid ${GAYA.white}`,
            textAlign: "center",
            fontFamily: GAYA.fontJudul,
            fontWeight: 900,
            fontSize: 32,
            boxShadow: "0 8px 0 #070511",
            transform: `scale(${0.92 + badgeSolusi * 0.08})`,
          }}
        >
          POOLING: PAKAI ULANG, BUKAN BUAT BARU!
        </div>
      )}
    </AbsoluteFill>
  );
};

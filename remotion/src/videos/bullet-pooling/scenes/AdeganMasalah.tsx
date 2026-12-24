import React from "react";
import { AbsoluteFill, Img, interpolate, spring, useCurrentFrame, useVideoConfig, staticFile } from "remotion";
import { BarStatus, PixelBox } from "../components/PixelBox";
import { ASET, GAYA, rnd } from "../gaya";

const SAMPAH_ITEM = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  dx: Math.round((rnd(i + 11) - 0.5) * 140),
  dy: Math.round(-rnd(i + 23) * 180),
  rot: Math.round((rnd(i + 37) - 0.5) * 50),
}));

/**
 * Babak 3 & 4 (14.00 - 33.00s, durasi 19.0s = 570 frame):
 * - 0 - 234f (14.0 - 21.8s): Masalah 1 (Buat baru -> kena musuh -> buang ke tong sampah)
 * - 234 - 570f (21.8 - 33.0s): Masalah 2 (Ribuan per menit -> sampah meluap -> freeze -> LAG!)
 */
export const AdeganMasalah: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const faseLag = frame >= 234;
  // Efek freeze 0.8 detik sekitar frame 456 - 480 ("game tersendat sebentar")
  const sedangFreeze = frame >= 456 && frame <= 482;
  const frameEfektif = sedangFreeze ? 456 : frame > 482 ? frame - 26 : frame;

  // Efek layar bergetar saat LAG
  const getarX = faseLag && frame >= 440 ? Math.sin(frame * 2.7) * (sedangFreeze ? 2 : 10) : 0;
  const getarY = faseLag && frame >= 440 ? Math.cos(frame * 3.1) * (sedangFreeze ? 2 : 8) : 0;

  // Peluru menembak pelan di fase 1 (siklus 45 frame), cepat di fase 2
  const periode = faseLag ? 14 : 45;
  const kemajuan = (frameEfektif % periode) / periode;
  const jumlahSiklus = Math.floor(frameEfektif / periode) + 1;
  const totalDibuat = faseLag ? 120 + jumlahSiklus * 38 : jumlahSiklus;

  const hpGame = faseLag
    ? interpolate(frame, [234, 480], [92, 16], { extrapolateRight: "clamp" })
    : 95;

  const peluruX = interpolate(kemajuan, [0, 0.65, 1], [235, 445, 740]);
  const peluruY = interpolate(kemajuan, [0, 0.65, 1], [205, 205, 380]);
  const jadiSampah = kemajuan >= 0.65;

  const masukLagBadge = spring({
    frame: Math.max(0, frame - 450),
    fps,
    config: { damping: 12 },
  });

  return (
    <AbsoluteFill
      style={{
        transform: `translate(${getarX}px, ${getarY}px)`,
      }}
    >
      {/* Badge judul masalah di atas */}
      <div
        style={{
          position: "absolute",
          top: 215,
          left: 80,
          background: faseLag ? GAYA.secondary : GAYA.primary,
          border: `4px solid ${GAYA.white}`,
          padding: "12px 26px",
          fontFamily: GAYA.fontPixel,
          fontWeight: 800,
          fontSize: 28,
          color: GAYA.white,
          boxShadow: "0 6px 0 #070511",
        }}
      >
        {faseLag ? "⚠ RIBUAN PELURU / MENIT" : "CARA BIASA: BUAT BARU → BUANG"}
      </div>

      {/* Kotak utama simulasi */}
      <div style={{ position: "absolute", top: 310, left: 80, right: 80 }}>
        <PixelBox
          judul={faseLag ? "MEMORI KOMPUTER KEBEBANAN!" : "MEMBUAT & MEMBUANG PELURU"}
          warnaHeader={faseLag ? GAYA.secondary : GAYA.primary}
          lebar={920}
          tinggi={780}
        >
          <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
            {/* Bar Status HP Game + Counter */}
            <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
              <div style={{ flex: 1 }}>
                <BarStatus
                  label="HP GAME (PERFORMA)"
                  persen={hpGame}
                  warna={hpGame < 35 ? GAYA.secondary : GAYA.green}
                />
              </div>
              <div
                style={{
                  background: "#0B0816",
                  border: `3px solid ${GAYA.accent}`,
                  padding: "10px 20px",
                  fontFamily: GAYA.fontPixel,
                  fontWeight: 800,
                  fontSize: 26,
                  color: GAYA.accent,
                  minWidth: 250,
                  textAlign: "center",
                }}
              >
                DIBUAT: {totalDibuat}
              </div>
            </div>

            {/* Area Arena + Tong Sampah */}
            <div
              style={{
                position: "relative",
                flex: 1,
                marginTop: 20,
                background: "#1B1534",
                border: "3px solid rgba(255,255,255,0.22)",
                overflow: "hidden",
              }}
            >
              {/* Karakter penembak di kiri (diperbesar agar jelas terlihat) */}
              <Img
                src={staticFile(ASET.meowCharSingle)}
                style={{
                  position: "absolute",
                  left: 16,
                  top: 70,
                  width: 245,
                  height: 295,
                  objectFit: "contain",
                  imageRendering: "pixelated",
                }}
              />

              {/* Monster target di tengah (diperbesar agar jelas terlihat) */}
              <Img
                src={staticFile(ASET.meowMonsterSingle)}
                style={{
                  position: "absolute",
                  left: 365,
                  top: 82,
                  width: 220,
                  height: 276,
                  objectFit: "contain",
                  imageRendering: "pixelated",
                  transform: jadiSampah ? "scale(1.08)" : "scale(1)",
                }}
              />

              {/* Peluru yang sedang bergerak */}
              <div
                style={{
                  position: "absolute",
                  left: peluruX,
                  top: peluruY,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: GAYA.fontPixel,
                    fontWeight: 800,
                    fontSize: 20,
                    color: jadiSampah ? GAYA.secondary : GAYA.green,
                    marginBottom: 4,
                  }}
                >
                  {jadiSampah ? "✕ BUANG!" : "+ NEW"}
                </div>
                <Img
                  src={staticFile(ASET.meowBullet)}
                  style={{
                    width: 44,
                    height: 44,
                    imageRendering: "pixelated",
                    opacity: jadiSampah ? 0.65 : 1,
                  }}
                />
              </div>

              {/* Tong sampah di kanan */}
              <div
                style={{
                  position: "absolute",
                  right: 36,
                  bottom: 24,
                  width: 210,
                  height: 220,
                  background: "#261B3B",
                  border: `4px solid ${faseLag ? GAYA.secondary : GAYA.white}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  padding: 12,
                }}
              >
                {/* Tumpukan peluru sampah meluap di fase Lag */}
                {SAMPAH_ITEM.slice(0, faseLag ? 22 : 4).map((s) => (
                  <Img
                    key={s.id}
                    src={staticFile(ASET.meowBullet)}
                    style={{
                      position: "absolute",
                      left: 88 + s.dx * 0.55,
                      bottom: 52 - s.dy * (faseLag ? 0.72 : 0.25),
                      width: 32,
                      height: 32,
                      transform: `rotate(${s.rot}deg)`,
                      opacity: 0.8,
                      imageRendering: "pixelated",
                    }}
                  />
                ))}
                <div
                  style={{
                    position: "relative",
                    zIndex: 2,
                    background: faseLag ? GAYA.secondary : "#3A2C58",
                    color: GAYA.white,
                    padding: "6px 14px",
                    fontFamily: GAYA.fontPixel,
                    fontWeight: 800,
                    fontSize: 22,
                    border: "2px solid #FFFFFF",
                  }}
                >
                  SAMPAH: {faseLag ? "PENUH!" : totalDibuat}
                </div>
              </div>

              {/* Overlay peringatan LAG besar saat freeze/tersendat */}
              {frame >= 450 && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(255, 79, 123, 0.22)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      background: GAYA.secondary,
                      border: `6px solid ${GAYA.white}`,
                      padding: "24px 56px",
                      boxShadow: "0 12px 0 #070511",
                      transform: `scale(${masukLagBadge}) rotate(-4deg)`,
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: GAYA.fontJudul,
                        fontWeight: 900,
                        fontSize: 88,
                        color: GAYA.white,
                        lineHeight: 1,
                      }}
                    >
                      LAG!
                    </div>
                    <div
                      style={{
                        fontFamily: GAYA.fontPixel,
                        fontWeight: 800,
                        fontSize: 26,
                        color: GAYA.accent,
                        marginTop: 8,
                      }}
                    >
                      {sedangFreeze ? "⏸ GAME TERSENDAT..." : "FRAME DROP!"}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </PixelBox>
      </div>

      {/* Teks penjelas di luar & di bawah kotak */}
      <div
        style={{
          position: "absolute",
          top: 1112,
          left: 80,
          right: 80,
          background: "rgba(18,14,36,0.95)",
          border: `3px solid ${faseLag ? GAYA.secondary : GAYA.white}`,
          padding: "14px 24px",
          fontFamily: GAYA.fontPixel,
          fontWeight: 800,
          fontSize: 28,
          color: GAYA.light,
          textAlign: "center",
          boxShadow: "0 6px 0 #070511",
        }}
      >
        {faseLag
          ? "CPU sibuk buat baru & bersih-bersih!"
          : jadiSampah
            ? "Kena musuh → hancur & dibuang"
            : "Menembak → alokasi objek baru"}
      </div>
    </AbsoluteFill>
  );
};

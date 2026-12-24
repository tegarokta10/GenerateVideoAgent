import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BarStatus, PixelBox } from "../components/PixelBox";
import { ASET, GAYA } from "../gaya";

const SLOT_RAK = Array.from({ length: 12 }, (_, i) => i);

/**
 * Babak 7 & 8 (51.60 - 71.90s, durasi 20.3s = 609 frame):
 * - 0 - 342f (51.6 - 63.0s): Pool 500 peluru di game (ambil dari rak -> tembak -> sembunyikan -> balik ke rak)
 * - 342 - 609f (63.0 - 71.9s): Layar Boss "RAK KOSONG" + menu 2 pilihan programmer
 */
export const AdeganDiGame: React.FC = () => {
  const frame = useCurrentFrame();
  const faseBoss = frame >= 342;
  const frameBoss = Math.max(0, frame - 342);

  // Animasi peluru keluar dari rak -> kena musuh -> balik ke rak
  const siklus = (frame % 75) / 75;
  const peluruDiLuar = Math.min(4, Math.floor((frame % 75) / 15) + 1);
  const stokRak = faseBoss ? 0 : 500 - (siklus < 0.72 ? peluruDiLuar : 0);

  // Koordinat peluru: 0..0.25 keluar rak -> 0.25..0.55 ke musuh -> 0.55..1.0 kembali ke rak
  const px =
    siklus < 0.25
      ? interpolate(siklus, [0, 0.25], [640, 180])
      : siklus < 0.55
        ? interpolate(siklus, [0.25, 0.55], [180, 460])
        : interpolate(siklus, [0.55, 1], [460, 680]);
  const py =
    siklus < 0.25
      ? interpolate(siklus, [0, 0.25], [290, 290])
      : siklus < 0.55
        ? interpolate(siklus, [0.25, 0.55], [290, 290])
        : interpolate(siklus, [0.55, 1], [290, 140]);

  const kembaliKeRak = siklus >= 0.55;
  const pilihanAktif = frameBoss < 135 ? 0 : 1;
  const kedipKursor = Math.floor(frameBoss / 8) % 2 === 0;

  return (
    <AbsoluteFill>
      {/* Badge topik */}
      <div
        style={{
          position: "absolute",
          top: 215,
          left: 80,
          background: faseBoss ? GAYA.secondary : GAYA.primary,
          border: `4px solid ${GAYA.white}`,
          padding: "12px 26px",
          fontFamily: GAYA.fontPixel,
          fontWeight: 800,
          fontSize: 28,
          color: GAYA.white,
          boxShadow: "0 6px 0 #070511",
        }}
      >
        {faseBoss ? "⚔ PERTANYAAN: BAGAIMANA KALAU HABIS?" : "DI GAME: OBJECT POOL (RAK 500)"}
      </div>

      <div style={{ position: "absolute", top: 310, left: 80, right: 80 }}>
        {!faseBoss ? (
          <PixelBox judul="ARENA + INVENTORY RAK PELURU" warnaHeader={GAYA.primary} lebar={920} tinggi={780}>
            <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 18 }}>
              <BarStatus label="HP GAME (PERFORMA)" persen={98} warna={GAYA.green} teksKanan="STABIL 60 FPS" />

              <div style={{ display: "flex", flex: 1, gap: 20 }}>
                {/* Kiri: Arena Tembak */}
                <div
                  style={{
                    flex: 1.35,
                    position: "relative",
                    background: "#1B1534",
                    border: "3px solid rgba(255,255,255,0.28)",
                    overflow: "hidden",
                  }}
                >
                  <Img
                    src={staticFile(ASET.meowCharSingle)}
                    style={{
                      position: "absolute",
                      left: 10,
                      top: 155,
                      width: 215,
                      height: 260,
                      objectFit: "contain",
                      imageRendering: "pixelated",
                    }}
                  />
                  <Img
                    src={staticFile(ASET.meowMonsterSingle)}
                    style={{
                      position: "absolute",
                      right: 10,
                      top: 165,
                      width: 195,
                      height: 245,
                      objectFit: "contain",
                      imageRendering: "pixelated",
                    }}
                  />

                  {/* Peluru aktif */}
                  <div
                    style={{
                      position: "absolute",
                      left: Math.min(430, px),
                      top: py,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        background: kembaliKeRak ? GAYA.accent : GAYA.green,
                        color: GAYA.dark,
                        fontFamily: GAYA.fontPixel,
                        fontWeight: 800,
                        fontSize: 18,
                        padding: "3px 10px",
                        marginBottom: 4,
                      }}
                    >
                      {kembaliKeRak ? "↩ KEMBALI" : "AMBIL 1"}
                    </div>
                    <Img
                      src={staticFile(ASET.meowBullet)}
                      style={{
                        width: 46,
                        height: 46,
                        imageRendering: "pixelated",
                      }}
                    />
                  </div>
                </div>

                {/* Kanan: Panel Inventory RAK PELURU */}
                <div
                  style={{
                    flex: 1,
                    background: "#16112B",
                    border: `4px solid ${GAYA.accent}`,
                    padding: 18,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: GAYA.fontPixel,
                        fontWeight: 800,
                        fontSize: 24,
                        color: GAYA.accent,
                        marginBottom: 8,
                      }}
                    >
                      INVENTORY: RAK
                    </div>
                    <div
                      style={{
                        fontFamily: GAYA.fontJudul,
                        fontWeight: 900,
                        fontSize: 56,
                        color: GAYA.white,
                        lineHeight: 1.1,
                      }}
                    >
                      {stokRak}
                      <span style={{ fontSize: 26, color: GAYA.light }}> / 500</span>
                    </div>
                  </div>

                  {/* Grid slot peluru */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(4, 1fr)",
                      gap: 10,
                      margin: "16px 0",
                    }}
                  >
                    {SLOT_RAK.map((slot) => {
                      const terisi = !(kembaliKeRak === false && slot < peluruDiLuar);
                      return (
                        <div
                          key={slot}
                          style={{
                            height: 62,
                            background: terisi ? "#2A204E" : "#0D0A1A",
                            border: `2px solid ${terisi ? GAYA.accent : "rgba(255,255,255,0.2)"}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {terisi && (
                            <Img
                              src={staticFile(ASET.meowBullet)}
                              style={{ width: 32, height: 32, imageRendering: "pixelated" }}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div
                    style={{
                      background: "#0B0816",
                      border: `2px solid ${GAYA.white}`,
                      padding: "10px 12px",
                      fontFamily: GAYA.fontPixel,
                      fontWeight: 700,
                      fontSize: 20,
                      color: GAYA.accent,
                      textAlign: "center",
                    }}
                  >
                    500 → {stokRak} → 500
                  </div>
                </div>
              </div>
            </div>
          </PixelBox>
        ) : (
          /* Fase Boss: RAK KOSONG */
          <PixelBox judul="⚔ BATTLE MENU: KASUS KHUSUS" warnaHeader={GAYA.secondary} lebar={920} tinggi={780}>
            <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
              {/* Info Boss */}
              <div
                style={{
                  background: "#26142A",
                  border: `4px solid ${GAYA.secondary}`,
                  padding: 24,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: GAYA.fontPixel,
                      fontWeight: 800,
                      fontSize: 24,
                      color: GAYA.secondary,
                    }}
                  >
                    WILD PROBLEM APPEARED!
                  </div>
                  <div
                    style={{
                      fontFamily: GAYA.fontJudul,
                      fontWeight: 900,
                      fontSize: 54,
                      color: GAYA.white,
                      marginTop: 4,
                    }}
                  >
                    BOSS: RAK KOSONG!
                  </div>
                </div>
                <div
                  style={{
                    background: "#0B0816",
                    border: `4px solid ${GAYA.accent}`,
                    padding: "14px 26px",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontFamily: GAYA.fontPixel, fontSize: 20, color: GAYA.light }}>STOK RAK</div>
                  <div style={{ fontFamily: GAYA.fontJudul, fontWeight: 900, fontSize: 52, color: GAYA.secondary }}>
                    0
                  </div>
                </div>
              </div>

              {/* Menu 2 pilihan strategi programmer */}
              <div
                style={{
                  background: "#16112B",
                  border: `4px solid ${GAYA.white}`,
                  padding: 28,
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                }}
              >
                <div
                  style={{
                    fontFamily: GAYA.fontPixel,
                    fontWeight: 800,
                    fontSize: 26,
                    color: GAYA.accent,
                  }}
                >
                  PILIHAN PROGRAMMER:
                </div>

                {[
                  {
                    judul: "1. TAMBAH ISI RAK (EXPAND POOL)",
                    ket: "Siapkan peluru cadangan tambahan jika penuh",
                  },
                  {
                    judul: "2. PAKAI ULANG YANG PALING LAMA",
                    ket: "Peluru paling awal ditarik kembali untuk dipakai ulang",
                  },
                ].map((opsi, idx) => {
                  const aktif = pilihanAktif === idx;
                  return (
                    <div
                      key={opsi.judul}
                      style={{
                        background: aktif ? GAYA.primary : "#0D0A1A",
                        border: `4px solid ${aktif ? GAYA.accent : "rgba(255,255,255,0.35)"}`,
                        padding: "20px 24px",
                        display: "flex",
                        alignItems: "center",
                        gap: 18,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: GAYA.fontPixel,
                          fontWeight: 900,
                          fontSize: 34,
                          color: GAYA.accent,
                          opacity: aktif && kedipKursor ? 1 : 0.25,
                          width: 34,
                        }}
                      >
                        ▶
                      </div>
                      <div>
                        <div
                          style={{
                            fontFamily: GAYA.fontJudul,
                            fontWeight: 800,
                            fontSize: 32,
                            color: GAYA.white,
                          }}
                        >
                          {opsi.judul}
                        </div>
                        <div
                          style={{
                            fontFamily: GAYA.fontIsi,
                            fontWeight: 500,
                            fontSize: 24,
                            color: GAYA.light,
                            marginTop: 4,
                          }}
                        >
                          {opsi.ket}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </PixelBox>
        )}
      </div>

      {/* Teks penjelas di bawah kotak (luar PixelBox) */}
      {!faseBoss && (
        <div
          style={{
            position: "absolute",
            top: 1112,
            left: 80,
            right: 80,
            background: "rgba(18,14,36,0.95)",
            border: `3px solid ${GAYA.green}`,
            padding: "14px 24px",
            fontFamily: GAYA.fontPixel,
            fontWeight: 800,
            fontSize: 28,
            color: GAYA.white,
            textAlign: "center",
            boxShadow: "0 6px 0 #070511",
          }}
        >
          TIDAK DIBUANG — HANYA DISEMBUNYIKAN!
        </div>
      )}
    </AbsoluteFill>
  );
};

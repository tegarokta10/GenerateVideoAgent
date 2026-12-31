import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ASET, GAYA, TRANSKRIP_KATA } from "../gaya";

type Props = {
  x?: number;
  y?: number;
  tinggi?: number;
  namaPill?: string;
  masukDariFrame?: number;
  modePixel?: boolean;
};

/**
 * Karakter AI Tegar dengan sinkronisasi mulut per kata dari vo-transkrip.json.
 * Sesuai TegarVideo/SKILL.md: tegar-2-bicara di bawah, tegar-1-diam di atas (opacity 0 saat bicara).
 */
export const KarakterTegar: React.FC<Props> = ({
  x = 540,
  y = 1040,
  tinggi = 560,
  namaPill = "Tegar",
  masukDariFrame = 0,
  modePixel = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Lip-sync mulut responsif per kata (aman karena hanya mulut yang berubah, badan tetap diam)
  const sedangBicaraMulut = TRANSKRIP_KATA.some((k) => {
    if (t < k.mulai || t > k.selesai) return false;
    const durasiFrame = (k.selesai - k.mulai) * fps;
    const frameDiKata = (t - k.mulai) * fps;
    if (frameDiKata > durasiFrame - 1.5 && durasiFrame > 5) return false;
    if (durasiFrame > 14 && Math.floor(frameDiKata) % 10 >= 7) return false;
    return true;
  });

  // Untuk mode non-pixel (pose badan berbeda), gunakan crossfade halus per kalimat agar tangan tidak berkedip
  const rentangBicara = React.useMemo(() => {
    const hasil: { mulai: number; selesai: number }[] = [];
    for (const k of TRANSKRIP_KATA) {
      const terakhir = hasil[hasil.length - 1];
      if (terakhir && k.mulai - terakhir.selesai < 0.25) {
        terakhir.selesai = Math.max(terakhir.selesai, k.selesai);
      } else {
        hasil.push({ mulai: k.mulai, selesai: k.selesai });
      }
    }
    return hasil;
  }, []);

  // Hitung opacity pose diam secara smooth (crossfade ~0.12 detik saat mulai/berhenti kalimat)
  const durasiFade = 0.12;
  let bobotBicara = 0;
  for (const r of rentangBicara) {
    if (t >= r.mulai - durasiFade && t <= r.selesai + durasiFade) {
      const naik = interpolate(t, [r.mulai - durasiFade, r.mulai], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const turun = interpolate(t, [r.selesai, r.selesai + durasiFade], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      bobotBicara = Math.max(bobotBicara, Math.min(naik, turun));
    }
  }
  const opDiam = 1 - bobotBicara;

  const masuk = spring({
    frame: Math.max(0, frame - masukDariFrame),
    fps,
    config: { damping: 24, stiffness: 110 },
  });
  const offsetMasuk = interpolate(masuk, [0, 1], [220, 0]);
  const melayang = Math.sin(frame / 28) * 6;
  const miring = Math.sin(frame / 42) * 1.0;
  // Rasio aset tegarPixelDiam/Bicara = 277x352, karakter biasa = 1495x1890
  const lebar = modePixel ? Math.round((tinggi * 277) / 352) : Math.round((tinggi * 1495) / 1890);
  const glowOp = 0.28 + 0.12 * Math.sin(frame / 15);

  return (
    <div
      style={{
        position: "absolute",
        left: x - lebar / 2,
        top: y - tinggi / 2 + offsetMasuk + melayang,
        width: lebar,
        height: tinggi,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `rotate(${miring}deg)`,
        pointerEvents: "none",
      }}
    >
      {/* Glow ungu di belakang badan */}
      <div
        style={{
          position: "absolute",
          inset: -40,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${GAYA.primary} 0%, transparent 70%)`,
          opacity: glowOp,
        }}
      />

      {modePixel ? (
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Badan dasar 100% stabil, tidak tertimpa ulang */}
          <Img
            src={staticFile(ASET.tegarPixelDiam)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              imageRendering: "auto",
            }}
          />
          {/* Hanya potongan mulut bicara yang ditimpa di atas area mulut */}
          <Img
            src={staticFile(ASET.tegarPixelMulutBicara)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              imageRendering: "auto",
              opacity: sedangBicaraMulut ? 1 : 0,
            }}
          />
        </div>
      ) : (
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <Img
            src={staticFile(ASET.tegarBicara)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              opacity: bobotBicara,
            }}
          />
          <Img
            src={staticFile(ASET.tegarDiam)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              opacity: opDiam,
            }}
          />
        </div>
      )}

      {namaPill && (
        <div
          style={{
            position: "absolute",
            bottom: -16,
            background: GAYA.primary,
            color: GAYA.white,
            fontFamily: GAYA.fontJudul,
            fontWeight: 800,
            fontSize: 34,
            padding: "8px 34px",
            borderRadius: 999,
            border: `3px solid ${GAYA.white}`,
            boxShadow: "0 8px 20px rgba(0,0,0,0.45)",
            whiteSpace: "nowrap",
          }}
        >
          {namaPill}
        </div>
      )}
    </div>
  );
};

import React from "react";
import { AbsoluteFill } from "remotion";
import { Babak, Chip, KilatanEmas, Percikan, ZONA, useDetik } from "../components/Elemen";
import { BABAK, FONT, GAYA, KARTU_PENUTUP_MULAI, KREDIT_MUSIK, antara, pegas } from "../gaya";

/** 87,4–105,5 dtk: pesan teknologi. Karakter "pamer" di tengah; elemen di atas kepala (Y 260–460). */
export const AdeganPesan: React.FC = () => {
  const { t, frame } = useDetik();
  const [a, b] = BABAK.pesan;
  const naik = -40 * antara(t, 95.0, 95.6);
  const kata: [string, number, number][] = [
    ["2D", 91.7, 200],
    ["3D", 92.32, 470],
    ["ERA AI", 93.88, 800],
  ];
  return (
    <>
      <KilatanEmas dari={a} />
      <Babak dari={a} sampai={b}>
        <Babak dari={89.4} sampai={91.4} fade={0.15}>
          <Chip teks="PELAJARAN: TEKNOLOGI" x={540} y={330} dari={89.42} tengah ukuran={44} />
        </Babak>

        {/* "Dari 2D ke 3D, sekarang masuk era AI." + "Tiap lompatan teknologi…" — tiga kata melayang */}
        <Babak dari={91.4} sampai={98.3}>
          <svg width={1080} height={600} style={{ position: "absolute", left: 0, top: 0 }}>
            {[0, 1].map((i) => {
              const x1 = kata[i][2] + 70;
              const x2 = kata[i + 1][2] - 90;
              const p = antara(t, kata[i + 1][1] - 0.3, kata[i + 1][1]);
              return (
                <line key={i} x1={x1} y1={390 + naik} x2={x1 + (x2 - x1) * p} y2={390 + naik} stroke={GAYA.accent} strokeWidth={10} strokeLinecap="round" />
              );
            })}
            {t >= 95.26 && (
              <rect x={120} y={455 + naik} width={840 * antara(t, 95.26, 96.2)} height={10} rx={5} fill={GAYA.info} opacity={0.9} />
            )}
          </svg>
          {kata.map(([teks, dari, x]) => {
            if (t < dari) return null;
            const s = pegas(frame, dari, 11);
            return (
              <div
                key={teks}
                style={{
                  position: "absolute",
                  left: x,
                  top: 390 + naik + Math.sin(frame / 14 + x) * 6,
                  transform: `translate(-50%, -50%) scale(${0.4 + 0.6 * s})`,
                  fontFamily: FONT.mono,
                  fontWeight: 700,
                  fontSize: teks === "ERA AI" ? 92 : 104,
                  color: teks === "ERA AI" ? GAYA.accent : GAYA.white,
                  textShadow: `6px 6px 0 ${GAYA.tinta}`,
                  whiteSpace: "nowrap",
                }}
              >
                {teks}
              </div>
            );
          })}
          {kata.map(([teks, dari, x]) => (
            <Percikan key={teks} x={x} y={390} dari={dari} jumlah={8} jari={130} />
          ))}
        </Babak>

        {/* "Aku sendiri, game programmer, mulai membuat konten video." */}
        <Babak dari={98.3} sampai={101.72}>
          {t < 100.58 ? (
            <Chip teks="Game Programmer" x={540} y={340} dari={99.2} tengah ukuran={52} />
          ) : (
            <Chip teks="Konten Video" x={540} y={340} dari={100.58} tengah ukuran={52} warna={GAYA.accent} warnaTeks={GAYA.tinta} />
          )}
        </Babak>

        {/* "Studio kecil tetap bisa bersaing, asal mau adaptasi." */}
        <Babak dari={101.72} sampai={b}>
          <Chip teks="BISA BERSAING" x={300} y={330} dari={102.88} tengah ukuran={44} />
          <Chip teks="ADAPTASI" x={780} y={330} dari={104.08} tengah ukuran={48} warna={GAYA.accent} warnaTeks={GAYA.tinta} />
          <Percikan x={780} y={360} dari={104.08} jumlah={12} jari={200} />
        </Babak>
      </Babak>
    </>
  );
};

/** 105,5–110 dtk: ajakan komentar. */
export const AdeganAjakan: React.FC = () => {
  const { t, frame } = useDetik();
  const [a, b] = BABAK.ajakan;
  const masuk = pegas(frame, 105.78, 16);
  const denyut = t >= 108.68 ? 1 + 0.05 * Math.sin((t - 108.68) * 12) : 1;
  return (
    <Babak dari={a} sampai={b}>
      <div
        style={{
          position: "absolute",
          left: ZONA.kiri + 40,
          top: ZONA.atas + 20,
          width: ZONA.lebar - 80,
          height: 400,
          transform: `translateX(${(1 - masuk) * 900}px) scale(${denyut})`,
        }}
      >
        <svg width={820} height={400} viewBox="0 0 820 400" style={{ position: "absolute", inset: 0 }}>
          <path
            d="M40 20 H780 Q800 20 800 40 V300 Q800 320 780 320 H220 L130 390 L150 320 H40 Q20 320 20 300 V40 Q20 20 40 20Z"
            fill={GAYA.white}
            stroke={GAYA.tinta}
            strokeWidth={8}
          />
          {[90, 150, 210].map((y, i) => (
            <rect key={y} x={80} y={y} width={[520, 600, 380][i] * antara(t, 106.0 + i * 0.2, 106.5 + i * 0.2)} height={26} rx={13} fill="#D9D4E8" />
          ))}
        </svg>
        <div
          style={{
            position: "absolute",
            right: 70,
            top: 60,
            fontFamily: FONT.poppins,
            fontWeight: 800,
            fontSize: 150,
            color: GAYA.secondary,
            opacity: antara(t, 106.54, 106.8),
          }}
        >
          ?
        </div>
      </div>
      <Chip teks="TULIS DI KOMENTAR" x={540} y={ZONA.atas + 450} dari={108.68} tengah warna={GAYA.accent} warnaTeks={GAYA.tinta} ukuran={50} />
    </Babak>
  );
};

/** Kartu penutup 2,5 dtk: kalimat inti (yang diucapkan) + TV. + Tegar Virdan (teks, bukan pill). */
export const KartuPenutup: React.FC = () => {
  const { t, frame } = useDetik();
  const a = KARTU_PENUTUP_MULAI;
  if (t < a) return null;
  const s = pegas(frame, a + 0.1, 18);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(170deg, ${GAYA.dark} 0%, ${GAYA.dark2} 100%)`, opacity: antara(t, a, a + 0.25) * 0.92 }} />
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 520,
          width: 900,
          opacity: s,
          transform: `translateY(${(1 - s) * 60}px)`,
          fontFamily: FONT.poppins,
          fontWeight: 800,
          fontSize: 84,
          lineHeight: 1.18,
          color: GAYA.white,
        }}
      >
        Studio kecil tetap bisa bersaing, asal mau <span style={{ color: GAYA.accent }}>adaptasi.</span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 1180,
          opacity: antara(t, a + 0.5, a + 0.9),
          fontFamily: FONT.poppins,
          fontWeight: 800,
          fontSize: 150,
          lineHeight: 1,
          color: GAYA.white,
          letterSpacing: -4,
        }}
      >
        TV<span style={{ color: GAYA.accent }}>.</span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 1336,
          opacity: antara(t, a + 0.6, a + 1.0),
          fontFamily: FONT.poppins,
          fontWeight: 800,
          fontSize: 46,
          color: GAYA.white,
        }}
      >
        Tegar Virdan
      </div>
      {KREDIT_MUSIK && (
        <div
          style={{
            position: "absolute",
            left: 90,
            top: 1410,
            width: 560, // 2 baris, tidak menabrak karakter penutup (X ≥ 670)
            opacity: antara(t, a + 0.5, a + 0.9) * 0.85,
            fontFamily: FONT.mono,
            fontWeight: 700,
            fontSize: 24,
            color: GAYA.light,
          }}
        >
          {KREDIT_MUSIK}
        </div>
      )}
      <KilatanEmas dari={a} />
    </AbsoluteFill>
  );
};

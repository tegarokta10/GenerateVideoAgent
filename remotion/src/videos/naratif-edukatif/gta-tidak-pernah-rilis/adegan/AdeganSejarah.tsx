import React from "react";
import {
  AngkaNaik,
  Babak,
  Chip,
  IlustrasiCadangan,
  KartuGame,
  LabelSumber,
  Percikan,
  SapuanTinta,
  Stiker,
  Y_CHIP_JUDUL,
  Y_LABEL_SUMBER,
  ZONA,
  useDetik,
} from "../components/Elemen";
import { FONT, GAYA, antara, pegas, rnd } from "../gaya";

/** 14,94–17,3: peta 2D miring ke 3D (T3) + gedung tumbuh; kartu GTA III tampil 17,3–19,4 (≥ 2 dtk). */
const PitchFlip: React.FC = () => {
  const { t, frame } = useDetik();
  const miring = 52 * antara(t, 15.0, 15.9);
  return (
    <div
      style={{
        position: "absolute",
        left: ZONA.kiri,
        top: ZONA.atas,
        width: ZONA.lebar,
        height: ZONA.tinggi,
        perspective: 1000,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `rotateX(${miring}deg)`,
          transformOrigin: "50% 100%",
          transformStyle: "preserve-3d",
          borderRadius: 18,
          overflow: "visible",
          border: `6px solid ${GAYA.white}`,
        }}
      >
        <IlustrasiCadangan id="g1-era-2d" frame={frame} />
        {Array.from({ length: 8 }, (_, i) => {
          const tumbuh = pegas(frame, 16.0 + i * 0.14, 12);
          const h = (140 + rnd(i + 4) * 220) * tumbuh;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 60 + (i % 4) * 220,
                top: 120 + Math.floor(i / 4) * 230,
                width: 110,
                height: h,
                background: `linear-gradient(${GAYA.primary}, ${GAYA.dark2})`,
                border: `5px solid ${GAYA.tinta}`,
                transform: "rotateX(-90deg)",
                transformOrigin: "50% 0%",
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

/** 4,7–39,0 dtk: sejarah singkat seri, kartu era berganti tiap ±3–5 dtk. */
export const AdeganSejarah: React.FC = () => {
  const { t, frame } = useDetik();
  return (
    <>
      <SapuanTinta dari={4.7} />

      {/* "Semua mulai tahun 1997." */}
      <Babak dari={4.75} sampai={8.15}>
        <div
          style={{
            position: "absolute",
            left: 540,
            top: 520,
            transform: `translate(-50%, -50%) scale(${0.5 + 0.5 * pegas(frame, 5.9, 12)})`,
            fontFamily: FONT.mono,
            fontWeight: 700,
            fontSize: 230,
            color: GAYA.accent,
            textShadow: `10px 10px 0 ${GAYA.tinta}`,
          }}
        >
          1997
        </div>
        <Chip teks="ERA 2D" x={540} y={700} dari={6.4} tengah mono ukuran={48} />
      </Babak>

      {/* "Dari GTA pertama, masih 2D." + kamera dari atas + bebas */}
      <Babak dari={8.15} sampai={14.94}>
        <KartuGame id="g1-era-2d" label="GTA (1997) · 2D" dari={8.16} />
        {t >= 11.06 && (
          <div
            style={{
              position: "absolute",
              left: 470,
              top: ZONA.atas + 10 + Math.sin(frame / 8) * 10,
              opacity: antara(t, 11.06, 11.4),
            }}
          >
            <svg width={140} height={150} viewBox="0 0 140 150">
              <rect x={10} y={20} width={120} height={70} rx={14} fill={GAYA.white} stroke={GAYA.tinta} strokeWidth={6} />
              <circle cx={70} cy={55} r={24} fill={GAYA.info} stroke={GAYA.tinta} strokeWidth={6} />
              <path d="M70 100 L70 140 M54 124 L70 142 L86 124" stroke={GAYA.accent} strokeWidth={10} fill="none" strokeLinecap="round" />
            </svg>
          </div>
        )}
        <Chip teks="kamera dari atas" x={620} y={ZONA.atas + 40} dari={11.4} ukuran={34} />
        <Chip teks="BEBAS!" x={720} y={620} dari={12.96} warna={GAYA.accent} warnaTeks={GAYA.tinta} ukuran={52} />
        <Percikan x={820} y={660} dari={12.96} />
      </Babak>

      {/* "Tahun 2001, GTA III bawa semuanya ke dunia 3D." */}
      <Babak dari={14.94} sampai={19.38}>
        <PitchFlip />
        <Chip teks="2001 · GTA III" x={ZONA.kiri} y={Y_CHIP_JUDUL} dari={15.28} mono ukuran={40} />
        <KartuGame id="g2-era-3d" label="GTA III (2001) · 3D" dari={17.3} miring={2} />
        <Percikan x={540} y={530} dari={18.34} jumlah={14} jari={260} />
      </Babak>

      {/* "Lalu San Andreas 2004, laku 27,5 juta kopi di PS2." */}
      <Babak dari={19.38} sampai={24.68}>
        <KartuGame id="g3-era-sa" label="San Andreas (2004)" dari={19.38} />
        {t >= 21.6 && (
          <div
            style={{
              position: "absolute",
              right: 110,
              top: ZONA.atas + 40,
              background: "rgba(11,11,18,0.9)",
              border: `4px solid ${GAYA.accent}`,
              borderRadius: 20,
              padding: "14px 28px",
              textAlign: "right",
              transform: `scale(${pegas(frame, 21.6, 14)})`,
              transformOrigin: "right top",
            }}
          >
            <AngkaNaik ke={27.5} desimal={1} akhiran=" JT" dari={21.7} lama={1.1} ukuran={96} />
            <div style={{ fontFamily: FONT.poppins, fontWeight: 800, fontSize: 34, color: GAYA.white }}>KOPI · PS2</div>
          </div>
        )}
      </Babak>

      {/* "GTA V tahun 2013, tembus 1 miliar dolar dalam 3 hari." */}
      <Babak dari={24.68} sampai={30.0}>
        <KartuGame id="g4-era-hd" label="GTA V (2013)" dari={24.68} />
      </Babak>

      {/* "Dan November 2026, akhirnya GTA VI merilis." + "3,79 miliar dolar" */}
      <Babak dari={30.0} sampai={39.0}>
        <KartuGame id="g5-era-2026" label="GTA VI · Nov 2026" dari={30.0} miring={2} />
        <Chip teks="2026" x={ZONA.kiri} y={Y_CHIP_JUDUL} dari={30.62} mono ukuran={44} warna={GAYA.accent} warnaTeks={GAYA.tinta} />
        <Stiker
          baris1="$3,79 MILIAR"
          baris2="HARI PERTAMA"
          catatan="estimasi Rockstar"
          x={540}
          y={530}
          dari={36.48}
          miring={5}
          getar
        />
        <Percikan x={540} y={530} dari={36.48} jumlah={16} jari={320} />
        {t >= 36.48 && <LabelSumber teks="Sumber: Rockstar Games via AP (Nov 2026)" x={540} y={Y_LABEL_SUMBER} tengah />}
      </Babak>

    </>
  );
};

/**
 * Lapisan atas (dirender SETELAH sisipan dokumen): stiker $1 miliar menempel di atas tangkapan layar
 * rilis pers Take-Two (D4) — konsepnya "cap" di atas bukti.
 */
export const LapisanAtasSejarah: React.FC = () => (
  <Babak dari={24.68} sampai={30.0}>
    <Stiker baris1="$1 MILIAR" baris2="DALAM 3 HARI" x={540} y={520} dari={27.8} />
    <Percikan x={540} y={520} dari={27.8} jumlah={14} jari={300} />
    <Chip teks="±235 JUTA KOPI (total)" x={540} y={690} dari={28.9} tengah mono ukuran={34} warna={GAYA.dark2} />
  </Babak>
);

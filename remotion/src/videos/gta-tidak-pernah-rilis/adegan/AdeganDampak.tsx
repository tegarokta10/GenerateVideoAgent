import React from "react";
import { AbsoluteFill } from "remotion";
import {
  Babak,
  Chip,
  KartuGame,
  LabelSumber,
  Percikan,
  TitikTandaTangan,
  Y_CHIP_JUDUL,
  Y_LABEL_SUMBER,
  ZONA,
  useDetik,
} from "../components/Elemen";
import { BABAK, FONT, GAYA, antara, f, pegas } from "../gaya";

/** Papan blueprint gelap (T4): menyusut lalu terkunci, kilatan sian di tepi. */
const PapanBlueprint: React.FC<{ dari: number; warnaTepi?: string; children?: React.ReactNode }> = ({
  dari,
  warnaTepi = GAYA.info,
  children,
}) => {
  const { frame } = useDetik();
  const s = pegas(frame, dari, 16);
  const kilat = Math.max(0, 1 - (frame - f(dari)) / 12);
  return (
    <div
      style={{
        position: "absolute",
        left: ZONA.kiri,
        top: ZONA.atas,
        width: ZONA.lebar,
        height: ZONA.tinggi,
        transform: `scale(${0.85 + 0.15 * s})`,
        borderRadius: 18,
        background: "#0E1A3A",
        backgroundImage:
          "linear-gradient(rgba(56,189,248,0.16) 2px, transparent 2px), linear-gradient(90deg, rgba(56,189,248,0.16) 2px, transparent 2px)",
        backgroundSize: "48px 48px",
        border: `4px solid ${warnaTepi}`,
        boxShadow: `0 0 ${40 * kilat}px ${warnaTepi}, 0 22px 50px rgba(0,0,0,0.5)`,
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
};

/** Ikon garis sederhana (orisinal). */
const Ikon: React.FC<{ jenis: "warga" | "polisi" | "mobil" | "studio"; ukuran?: number }> = ({ jenis, ukuran = 150 }) => {
  const g = { stroke: GAYA.white, strokeWidth: 7, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg width={ukuran} height={ukuran} viewBox="0 0 100 100">
      {jenis === "warga" && (
        <>
          <circle cx={50} cy={30} r={14} {...g} />
          <path d="M24 86 Q24 54 50 54 Q76 54 76 86" {...g} />
        </>
      )}
      {jenis === "polisi" && (
        <>
          <rect x={22} y={48} width={56} height={30} rx={8} {...g} />
          <rect x={38} y={26} width={24} height={22} rx={6} {...g} stroke={GAYA.secondary} />
          <circle cx={34} cy={82} r={7} {...g} />
          <circle cx={66} cy={82} r={7} {...g} />
        </>
      )}
      {jenis === "mobil" && (
        <>
          <path d="M14 64 L24 42 H76 L86 64 Z" {...g} />
          <rect x={10} y={62} width={80} height={16} rx={6} {...g} />
          <circle cx={30} cy={82} r={7} {...g} />
          <circle cx={70} cy={82} r={7} {...g} />
        </>
      )}
      {jenis === "studio" && (
        <>
          <rect x={18} y={34} width={64} height={36} rx={16} {...g} />
          <path d="M34 46 V58 M28 52 H40" {...g} />
          <circle cx={64} cy={48} r={4} fill={GAYA.white} />
          <circle cx={70} cy={56} r={4} fill={GAYA.white} />
        </>
      )}
    </svg>
  );
};

/** 39,0–58,3 dtk: dampak ke developer. */
export const AdeganDampak: React.FC = () => {
  const { t, frame } = useDetik();
  const [a, b] = BABAK.dampak;
  return (
    <Babak dari={a} sampai={b}>
      <PapanBlueprint dari={a}>
        {/* "Dampaknya ke game developer seluruh dunia besar banget." */}
        {t < 43.28 && (
          <AbsoluteFill style={{ opacity: 1 - antara(t, 43.0, 43.28) }}>
            <div style={{ position: "absolute", top: 34, width: "100%", textAlign: "center", fontFamily: FONT.mono, fontWeight: 700, fontSize: 40, color: GAYA.info }}>
              DAMPAK KE DEVELOPER
            </div>
            {Array.from({ length: 8 }, (_, i) => {
              const s = pegas(frame, 40.36 + i * 0.12, 14);
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left: 60 + (i % 4) * 205,
                    top: 130 + Math.floor(i / 4) * 190,
                    transform: `scale(${s})`,
                  }}
                >
                  <Ikon jenis="studio" ukuran={150} />
                </div>
              );
            })}
          </AbsoluteFill>
        )}

        {/* "Warga, polisi, dan lalu lintas yang hidup jadi standar." */}
        {t >= 46.5 && t < 51.0 && (
          <AbsoluteFill style={{ opacity: antara(t, 46.5, 46.7) * (1 - antara(t, 50.8, 51.0)) }}>
            {(
              [
                ["warga", 46.58, 150, "WARGA"],
                ["polisi", 47.52, 450, "POLISI"],
                ["mobil", 48.4, 750, "LALU LINTAS"],
              ] as const
            ).map(([jenis, dari, x, label]) => {
              const s = pegas(frame, dari, 13);
              return (
                <div key={jenis} style={{ position: "absolute", left: x - 90, top: 130, width: 180, textAlign: "center", transform: `scale(${s})` }}>
                  <Ikon jenis={jenis} ukuran={180} />
                  <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 30, color: GAYA.white }}>{label}</div>
                </div>
              );
            })}
            <svg width={900} height={540} style={{ position: "absolute", inset: 0 }}>
              {[
                [245, 355],
                [545, 655],
              ].map(([x1, x2], i) => (
                <line
                  key={i}
                  x1={x1}
                  y1={220}
                  x2={x1 + (x2 - x1) * antara(t, 48.6 + i * 0.2, 49.0 + i * 0.2)}
                  y2={220}
                  stroke={GAYA.accent}
                  strokeWidth={8}
                  strokeDasharray="14 10"
                />
              ))}
            </svg>
          </AbsoluteFill>
        )}
        {/* "San Andreas bikin kita nyetir antarkota tanpa layar loading." */}
        {t >= 51.0 && t < 54.72 && (
          <AbsoluteFill style={{ opacity: antara(t, 51.0, 51.2) * (1 - antara(t, 54.5, 54.72)) }}>
            <svg width={900} height={540} style={{ position: "absolute", inset: 0 }}>
              <path d="M150 200 Q300 120 450 200 T750 200" stroke={GAYA.white} strokeWidth={10} fill="none" strokeDasharray="20 14" />
              {[150, 450, 750].map((x, i) => (
                <g key={i}>
                  <circle cx={x} cy={200} r={62} fill={[GAYA.secondary, GAYA.accent, GAYA.info][i]} stroke={GAYA.tinta} strokeWidth={6} />
                  <text x={x} y={300} textAnchor="middle" fontFamily={FONT.mono} fontWeight={700} fontSize={28} fill={GAYA.white}>
                    {`KOTA ${i + 1}`}
                  </text>
                </g>
              ))}
              {(() => {
                const p = antara(t, 51.5, 53.9);
                const x = 150 + 600 * p;
                const y = 200 - Math.sin(p * Math.PI * 2) * 40;
                return <rect x={x - 26} y={y - 16} width={52} height={32} rx={8} fill={GAYA.white} stroke={GAYA.tinta} strokeWidth={5} />;
              })()}
            </svg>
            <div style={{ position: "absolute", left: 200, top: 380, width: 500, height: 70, border: `4px solid ${GAYA.white}`, borderRadius: 12, overflow: "hidden" }}>
              <div style={{ width: `${30 + 40 * antara(t, 51.0, 53.2)}%`, height: "100%", background: "rgba(255,255,255,0.25)" }} />
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.mono, fontWeight: 700, fontSize: 36, color: GAYA.white }}>
                LOADING…
              </div>
              <div
                style={{
                  position: "absolute",
                  left: -10,
                  top: 30,
                  width: `${110 * antara(t, 53.2, 53.5)}%`,
                  height: 10,
                  background: GAYA.secondary,
                  transform: "rotate(-4deg)",
                }}
              />
            </div>
          </AbsoluteFill>
        )}

        {/* "GTA Online ikut dorong industri ke model live-service." */}
        {t >= 54.72 && (
          <AbsoluteFill style={{ opacity: antara(t, 54.72, 54.95) }}>
            <svg width={900} height={540} style={{ position: "absolute", inset: 0 }}>
              <g transform={`rotate(${(frame * 1.2) % 360} 450 270)`}>
                <circle cx={450} cy={270} r={170} stroke={GAYA.info} strokeWidth={10} fill="none" strokeDasharray="60 30" />
              </g>
            </svg>
            {[
              ["UPDATE", 450, 90],
              ["MAIN", 640, 380],
              ["KONTEN BARU", 260, 380],
            ].map(([teks, x, y], i) => (
              <div
                key={teks as string}
                style={{
                  position: "absolute",
                  left: x as number,
                  top: y as number,
                  transform: `translate(-50%, -50%) scale(${pegas(frame, 55.0 + i * 0.3, 14)})`,
                  background: GAYA.dark2,
                  border: `3px solid ${GAYA.white}`,
                  borderRadius: 999,
                  padding: "8px 22px",
                  fontFamily: FONT.mono,
                  fontWeight: 700,
                  fontSize: 32,
                  color: GAYA.white,
                  whiteSpace: "nowrap",
                }}
              >
                {teks}
              </div>
            ))}
            <div style={{ position: "absolute", top: 240, width: "100%", textAlign: "center", fontFamily: FONT.poppins, fontWeight: 700, fontSize: 30, color: GAYA.light }}>
              game terus di-update
            </div>
          </AbsoluteFill>
        )}
      </PapanBlueprint>

      {/* "GTA III jadi contoh yang ditiru banyak game open-world." */}
      <Babak dari={43.28} sampai={46.5}>
        <KartuGame id="g6-openworld-grid" label="banyak game open-world lain" dari={43.28} kenBurns={false} />
        <Chip teks="OPEN-WORLD" x={ZONA.kiri} y={Y_CHIP_JUDUL} dari={45.52} mono ukuran={42} warna={GAYA.accent} warnaTeks={GAYA.tinta} />
      </Babak>

      {t < 51.0 && (
        <Chip teks="STANDAR BARU" x={540} y={ZONA.atas + ZONA.tinggi - 80} dari={49.84} tengah warna={GAYA.accent} warnaTeks={GAYA.tinta} ukuran={44} />
      )}
      {t >= 49.84 && t < 51.0 && <Percikan x={540} y={ZONA.atas + ZONA.tinggi - 50} dari={49.84} />}
      {t >= 52.5 && t < 54.72 && <Chip teks="ANTARKOTA" x={ZONA.kiri} y={Y_CHIP_JUDUL} dari={52.5} mono ukuran={40} />}
      {t >= 57.06 && <Chip teks="LIVE-SERVICE" x={ZONA.kiri} y={Y_CHIP_JUDUL} dari={57.06} mono ukuran={42} warna={GAYA.info} warnaTeks={GAYA.tinta} />}
      {t >= 41.62 && t < 43.28 && <Percikan x={540} y={530} dari={41.62} jumlah={12} jari={280} />}
    </Babak>
  );
};

/** 58,3–67,2 dtk: kendala jujur — budget raksasa vs dev kecil (T5 getar). */
export const AdeganKendala: React.FC = () => {
  const { t, frame } = useDetik();
  const [a, b] = BABAK.kendala;
  const k = frame - f(61.2);
  const getar = k >= 0 && k < 4 ? (k % 2 ? 4 : -4) : 0;
  const tinggiBesar = 470 * pegas(frame, 59.7, 18) + 70 * antara(t, 61.0, 61.4); // menembus bingkai, puncak ±Y 220
  const tinggiKecil = 40 * pegas(frame, 65.36, 14);
  const kilatMerah = Math.max(0, 1 - Math.abs(k) / 8);
  return (
    <Babak dari={a} sampai={b}>
      <AbsoluteFill style={{ transform: `translate(${getar}px, ${-getar}px)` }}>
        <div
          style={{
            position: "absolute",
            left: ZONA.kiri,
            top: ZONA.atas,
            width: ZONA.lebar,
            height: ZONA.tinggi,
            borderRadius: 18,
            background: "#1B0F24",
            border: `4px solid ${GAYA.secondary}`,
            boxShadow: `0 0 ${60 * kilatMerah}px ${GAYA.secondary}`,
            overflow: "visible",
          }}
        >
          {/* Bar GTA V: menembus atas bingkai */}
          <div
            style={{
              position: "absolute",
              left: 520,
              bottom: 40,
              width: 220,
              height: tinggiBesar,
              background: `linear-gradient(${GAYA.secondary}, #8E1E3E)`,
              border: `5px solid ${GAYA.tinta}`,
              borderRadius: "14px 14px 0 0",
            }}
          />
          <div style={{ position: "absolute", left: 520, bottom: 50, width: 220, textAlign: "center", fontFamily: FONT.mono, fontWeight: 700, fontSize: 34, color: GAYA.white }}>
            GTA V
          </div>
          {/* Bar dev kecil */}
          <div
            style={{
              position: "absolute",
              left: 170,
              bottom: 40,
              width: 220,
              height: tinggiKecil,
              background: GAYA.accent,
              border: `5px solid ${GAYA.tinta}`,
              borderRadius: "10px 10px 0 0",
            }}
          />
          {t >= 65.36 && (
            <>
              <div style={{ position: "absolute", left: 170, bottom: 100, width: 220, textAlign: "center", fontFamily: FONT.mono, fontWeight: 700, fontSize: 32, color: GAYA.accent }}>
                DEV KECIL
              </div>
              <TitikTandaTangan x={390} y={ZONA.tinggi - 40 - tinggiKecil} />
            </>
          )}
        </div>
        {t >= 61.2 && (
          <div
            style={{
              position: "absolute",
              left: ZONA.kiri + 400,
              top: ZONA.atas + 150,
              transform: `scale(${pegas(frame, 61.2, 12)}) rotate(-4deg)`,
              transformOrigin: "left center",
              background: GAYA.tinta,
              border: `4px solid ${GAYA.secondary}`,
              borderRadius: 16,
              padding: "10px 24px",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 64, color: GAYA.white }}>±$265 JUTA</div>
            <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 24, color: GAYA.light }}>estimasi media (The Scotsman, 2013)</div>
          </div>
        )}
        <Chip teks="KENDALA DEV KECIL" x={ZONA.kiri} y={Y_CHIP_JUDUL} dari={63.8} warna={GAYA.secondary} ukuran={40} />
        {t >= 61.2 && <LabelSumber teks="Sumber: The Scotsman via GameSpot" x={540} y={Y_LABEL_SUMBER} tengah />}
      </AbsoluteFill>
    </Babak>
  );
};

import React from "react";
import { AbsoluteFill } from "remotion";
import { AngkaNaik, Babak, Chip, LabelSumber, Percikan, Y_LABEL_SUMBER, ZONA, useDetik } from "../components/Elemen";
import { BABAK, FONT, GAYA, antara, pegas } from "../gaya";

/** Kartu gelap gaya Dark Keynote (sudut bulat, tepi 1 px terang). */
const KartuKeynote: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      position: "absolute",
      left: ZONA.kiri,
      top: ZONA.atas,
      width: ZONA.lebar,
      height: ZONA.tinggi,
      borderRadius: 28,
      background: "#12141C",
      border: "1px solid rgba(255,255,255,0.35)",
      boxShadow: "0 24px 60px rgba(0,0,0,0.55)",
      overflow: "hidden",
    }}
  >
    {children}
  </div>
);

/** 67,2–87,4 dtk: siapa penguasa pasar game. */
export const AdeganPasar: React.FC = () => {
  const { t, frame } = useDetik();
  const [a, b] = BABAK.pasar;
  return (
    <Babak dari={a} sampai={b}>
      {/* "Terus siapa yang menguasai pasar game dunia?" — radar orisinal (T6) */}
      <Babak dari={a} sampai={70.32} fade={0.15}>
        {(() => {
          const putar = 180 * antara(t, 67.42, 68.4) + frame * 3;
          const lebar = 1 + 0.4 * antara(t, 69.9, 70.32);
          return (
            <div style={{ position: "absolute", left: 540 - 250, top: 530 - 250, width: 500, height: 500, transform: `scale(${lebar})` }}>
              <svg width={500} height={500} viewBox="0 0 500 500">
                <circle cx={250} cy={250} r={230} fill="#0B1A14" stroke={GAYA.white} strokeWidth={10} />
                {[160, 90].map((r) => (
                  <circle key={r} cx={250} cy={250} r={r} fill="none" stroke={GAYA.info} strokeOpacity={0.5} strokeWidth={4} />
                ))}
                <path d="M250 20 V480 M20 250 H480" stroke={GAYA.info} strokeOpacity={0.35} strokeWidth={3} />
                <g transform={`rotate(${putar} 250 250)`}>
                  <path d="M250 250 L250 22 A228 228 0 0 1 410 88 Z" fill={GAYA.accent} opacity={0.35} />
                  <line x1={250} y1={250} x2={250} y2={22} stroke={GAYA.accent} strokeWidth={6} />
                </g>
                <text
                  x={250}
                  y={300}
                  textAnchor="middle"
                  fontFamily={FONT.poppins}
                  fontWeight={800}
                  fontSize={170}
                  fill={GAYA.white}
                  opacity={antara(t, 67.84, 68.2)}
                >
                  ?
                </text>
              </svg>
            </div>
          );
        })()}
      </Babak>

      {/* "Menurut Newzoo, nilainya tembus 201,6 miliar dolar." */}
      <Babak dari={70.32} sampai={74.84}>
        <KartuKeynote>
          <div style={{ position: "absolute", top: 60, width: "100%", textAlign: "center", fontFamily: FONT.mono, fontWeight: 700, fontSize: 36, color: GAYA.light }}>
            PASAR GAME DUNIA 2025
          </div>
          <div style={{ position: "absolute", top: 170, width: "100%", textAlign: "center" }}>
            <AngkaNaik ke={201.6} desimal={1} awalan="$" dari={72.22} lama={1.3} ukuran={150} />
          </div>
          <div style={{ position: "absolute", top: 350, width: "100%", textAlign: "center", fontFamily: FONT.poppins, fontWeight: 800, fontSize: 64, color: GAYA.white }}>
            MILIAR
          </div>
        </KartuKeynote>
        <Percikan x={540} y={530} dari={73.6} jumlah={12} jari={300} />
        <LabelSumber teks="Sumber: Newzoo (revisi akhir 2025)" x={540} y={Y_LABEL_SUMBER} tengah />
      </Babak>

      {/* "Yang paling besar justru game mobile, lebih dari setengahnya." */}
      <Babak dari={74.84} sampai={78.36}>
        <KartuKeynote>
          <div style={{ position: "absolute", top: 40, width: "100%", textAlign: "center", fontFamily: FONT.mono, fontWeight: 700, fontSize: 34, color: GAYA.light }}>
            PORSI PENDAPATAN 2025
          </div>
          {(
            [
              ["MOBILE", 56, GAYA.accent, 75.0],
              ["KONSOL", 22, GAYA.info, 75.4],
              ["PC", 22, GAYA.primary, 75.8],
            ] as const
          ).map(([nama, persen, warna, dari], i) => {
            const p = antara(t, dari, dari + 0.6);
            const sorot = nama === "MOBILE" ? 1 + 0.06 * Math.sin(Math.max(0, t - 76.04) * 10) * (t >= 76.04 && t < 77.2 ? 1 : 0) : 1;
            return (
              <div key={nama} style={{ position: "absolute", left: 50, top: 130 + i * 130, width: 800 }}>
                <div style={{ fontFamily: FONT.poppins, fontWeight: 800, fontSize: 38, color: GAYA.white }}>{nama}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <div
                    style={{
                      height: 58,
                      width: 640 * (persen / 56) * p,
                      background: warna,
                      borderRadius: 12,
                      transform: `scaleY(${sorot})`,
                      boxShadow: nama === "MOBILE" && t >= 76.04 ? `0 0 30px ${warna}` : undefined,
                    }}
                  />
                  <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 44, color: warna, opacity: p }}>~{persen}%</span>
                </div>
              </div>
            );
          })}
        </KartuKeynote>
        <Percikan x={700} y={ZONA.atas + 200} dari={77.22} />
        <LabelSumber teks="Sumber: Newzoo (2025)" x={540} y={Y_LABEL_SUMBER} tengah />
      </Babak>

      {/* "Raksasanya Tencent, Sony, dan Microsoft." + "Take-Two … fenomenal." (teks saja, tanpa logo) */}
      <Babak dari={78.36} sampai={b}>
        <KartuKeynote>
          <div style={{ position: "absolute", top: 34, width: "100%", textAlign: "center", fontFamily: FONT.mono, fontWeight: 700, fontSize: 34, color: GAYA.light }}>
            RAKSASA GAME DUNIA
          </div>
          {(
            [
              ["TENCENT", 79.08],
              ["SONY", 80.06],
              ["MICROSOFT", 80.72],
            ] as const
          ).map(([nama, dari], i) => {
            const s = pegas(frame, dari, 14);
            return (
              <div
                key={nama}
                style={{
                  position: "absolute",
                  left: 70,
                  top: 86 + i * 88,
                  width: 760,
                  height: 76,
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  transform: `translateX(${(1 - s) * -900}px)`,
                }}
              >
                <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 40, color: GAYA.accent, width: 50 }}>{i + 1}</span>
                <div style={{ flex: 1, height: 68, borderRadius: 14, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.3)", display: "flex", alignItems: "center", paddingLeft: 26, fontFamily: FONT.poppins, fontWeight: 800, fontSize: 48, color: GAYA.white }}>
                  {nama}
                </div>
              </div>
            );
          })}
          {t >= 81.86 && (
            <div
              style={{
                position: "absolute",
                left: 144,
                top: 352,
                display: "flex",
                alignItems: "center",
                gap: 20,
                opacity: antara(t, 81.86, 82.2),
              }}
            >
              <div style={{ height: 60, borderRadius: 12, background: "rgba(255,255,255,0.06)", border: `2px dashed ${GAYA.light}`, padding: "0 22px", display: "flex", alignItems: "center", fontFamily: FONT.poppins, fontWeight: 800, fontSize: 36, color: GAYA.light }}>
                TAKE-TWO <span style={{ fontWeight: 500, fontSize: 26, marginLeft: 12 }}>(induk GTA · lebih kecil)</span>
              </div>
            </div>
          )}
        </KartuKeynote>
        {t >= 85.58 && (
          <AbsoluteFill>
            <Chip teks="1 GAME = FENOMENAL" x={540} y={ZONA.atas + 424} dari={85.58} tengah warna={GAYA.accent} warnaTeks={GAYA.tinta} ukuran={50} />
            <Percikan x={540} y={ZONA.atas + 460} dari={85.58} jumlah={18} jari={360} />
          </AbsoluteFill>
        )}
      </Babak>
    </Babak>
  );
};

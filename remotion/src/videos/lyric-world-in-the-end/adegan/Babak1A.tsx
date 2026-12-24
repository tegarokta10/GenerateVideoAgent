// Adegan 1–4: gerhana, matahari, laut, siaran darurat.
import React from "react";
import { random } from "remotion";
import { Abu, butir, topengSapu, useTitikHuruf } from "../bersama/Abu";
import { Kamera } from "../bersama/Kamera";
import { Kartu3D } from "../bersama/Kartu3D";
import { Rumah } from "../bersama/Rumah";
import { Kanvas, TeksBesar, type Huruf } from "../bersama/Teks";
import { BOCOR, KARTU_LAUT, MATAHARI, OMBAK, RUMAH_1, permukaan, turun } from "../bersama/tata";
import { FONT, HALUS, L, TIBA, W, alfa, lebarTeks } from "../gaya";
import { denyut, energi, fk } from "../waktu";

type P = { f: number };
const PENUH: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1080, height: 1920 };
const mono = (ukuran: number, warna = alfa(W.terang, 0.75)): React.CSSProperties => ({
  fontFamily: FONT.mono,
  fontSize: ukuran,
  letterSpacing: 2,
  color: warna,
  whiteSpace: "nowrap",
});

// ============ 1. Gerhana ============
const JUDUL: Huruf[] = [
  { teks: "THE END", x: 540, y: 554, ukuran: 150 },
  { teks: "OF THE", x: 540, y: 647, ukuran: 84 },
  { teks: "WORLD", x: 540, y: 805, ukuran: 165 },
];

export const Lanskap: React.FC<{ terang: boolean; nyala: number[] }> = ({ terang, nyala }) => {
  const [jauh, dekat, depan, garis] = terang
    ? ["#0F4A2C", "#0B3520", "#072114", alfa(W.aksen, 0.5)]
    : ["#06170E", "#05130B", "#040F09", alfa(W.primer, 0.16)];
  return (
    <Kanvas>
      <path d="M-40 1200 Q170 1090 360 1180 T760 1160 T1120 1120 V2000 H-40Z" fill={jauh} />
      <path d="M-40 1262 Q280 1232 540 1266 T1120 1250 V2000 H-40Z" fill={dekat} stroke={garis} strokeWidth={2} />
      <path d="M512 1268 Q500 1420 350 1960 H690 Q590 1420 568 1268Z" fill={depan} />
      {/* pohon gundul */}
      <path
        d="M868 1262 V1080 M868 1170 L806 1096 M868 1140 L932 1070 M834 1129 L826 1078 M903 1102 L944 1098 M868 1104 L846 1034 M868 1090 L896 1026"
        stroke={terang ? "#03100A" : "#081A10"}
        strokeWidth={9}
        strokeLinecap="round"
        fill="none"
      />
      {/* pagar */}
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d={`M${92 + i * 34} 1290 v-58 l8 -10 l8 10 v58z`}
          fill={terang ? "#06190F" : "#07170E"}
          stroke={garis}
          strokeWidth={1.5}
        />
      ))}
      <Rumah {...RUMAH_1} nyala={nyala} badan={terang ? "#0C3320" : "#061A10"} garis={garis} />
      <path d="M-40 1400 Q300 1330 620 1392 T1120 1370 V2000 H-40Z" fill={depan} opacity={0.75} />
    </Kanvas>
  );
};

export const Gerhana: React.FC<P> = ({ f }) => {
  const titik = useTitikHuruf(JUDUL, 11);
  const tutup = L(f, [0, 64], [0, 1], HALUS);
  const bulan = { x: MATAHARI.x + 430 * (1 - tutup), y: MATAHARI.y - 300 * (1 - tutup) };
  const sapu = L(f, [40, 128], [0, 212], HALUS);
  const korona = L(f, [44, 70], [0, 1]) * (0.62 + 0.45 * energi(f) + 0.12 * denyut(f));
  const nyala = [0, 1, 2, 3].map((i) => L(f, [4 + i * 5, 12 + i * 5, 16 + i * 5, 24 + i * 5], [0, 0.8, 0.4, 1]));
  const pusat = `${MATAHARI.x}px ${MATAHARI.y}px`;
  const masker = `conic-gradient(from 84deg at ${pusat}, #000 0deg, #000 ${sapu}deg, transparent ${sapu + 16}deg, transparent 360deg)`;
  // Sinar dengan panjang tidak beraturan, seperti korona sungguhan.
  let sinar = "";
  for (let i = 0; i < 34; i++) {
    const a = (i / 34) * Math.PI * 2 + f * 0.0016;
    const p = 380 + 250 * random(`korona-${i}`) + 26 * Math.sin(f / 19 + i);
    const s = 0.05 + 0.05 * random(`lebar-${i}`);
    const di = (sudut: number, r: number) =>
      `${(MATAHARI.x + r * Math.cos(sudut)).toFixed(1)} ${(MATAHARI.y + r * Math.sin(sudut)).toFixed(1)}`;
    sinar += `M${di(a - s, 318)}L${di(a, p)}L${di(a + s, 318)}Z`;
  }

  return (
    <Kamera
      f={f}
      kunci={[
        { f: 0, x: 540, y: 960, z: 1 },
        { f: 150, x: 540, y: 960, z: 1 },
        { f: 204, x: MATAHARI.x, y: MATAHARI.y, z: 7 },
      ]}
    >
      {f < 184 ? (
        <>
          <div
            style={{
              ...PENUH,
              opacity: korona,
              background: `radial-gradient(circle at ${pusat}, transparent 316px, ${alfa(W.aksen, 0.62)} 334px, ${alfa(W.primer, 0.4)} 420px, ${alfa(W.primer, 0)} 760px)`,
            }}
          />
          <Kanvas style={{ opacity: korona * 0.34 }}>
            <path d={sinar} fill={W.aksen} />
          </Kanvas>
          <Lanskap terang={false} nyala={nyala} />
          {f > 38 ? (
            <div style={{ ...PENUH, maskImage: masker, WebkitMaskImage: masker }}>
              <Lanskap terang nyala={nyala} />
            </div>
          ) : null}
          {f > 38 && f < 136 ? (
            <div
              style={{
                ...PENUH,
                opacity: L(f, [38, 52, 118, 136], [0, 1, 1, 0]),
                background: `conic-gradient(from ${84 + sapu - 30}deg at ${pusat}, transparent 0deg, ${alfa(W.aksen, 0.26)} 30deg, transparent 33deg, transparent 360deg)`,
              }}
            />
          ) : null}
        </>
      ) : null}
      <Kanvas>
        <defs>
          <radialGradient id="matahari-hijau">
            <stop offset="0%" stopColor="#F6FFE9" />
            <stop offset="62%" stopColor="#CFFFA6" />
            <stop offset="100%" stopColor={W.aksen} />
          </radialGradient>
        </defs>
        <circle cx={MATAHARI.x} cy={MATAHARI.y} r={MATAHARI.r} fill="url(#matahari-hijau)" />
        <circle cx={bulan.x} cy={bulan.y} r={MATAHARI.r - 5 + 3 * (1 - tutup)} fill={W.gelap} />
        {tutup < 1 ? <circle cx={bulan.x} cy={bulan.y} r={MATAHARI.r - 2} fill={W.gelap} /> : null}
      </Kanvas>
      <div style={{ ...PENUH, opacity: L(f, [156, 178], [1, 0]) }}>
        <Abu f={f} titik={titik} mode="kumpul" mulai={56} sapuan={26} lama={32} angin={{ x: -260, y: 420 }} benih="judul" />
        {f > 74 ? (
          <Kanvas style={topengSapu(f, "kumpul", 78, 34, 290, 790)}>
            {JUDUL.map((h) => (
              <TeksBesar key={h.teks} {...h} />
            ))}
          </Kanvas>
        ) : null}
      </div>
    </Kamera>
  );
};

// ============ 2. Matahari di kartu ============
const IkonMatahari: React.FC<{ r: number; f: number; nyala: number }> = ({ r, f, nyala }) => {
  const isi = nyala > 0.5 ? "#FBFFF2" : "#7FB58E";
  return (
    <g>
      <circle r={r * 2.5} fill="#FBFFF2" opacity={0.28 * nyala} />
      <g transform={`rotate(${f * 0.6})`}>
        {Array.from({ length: 12 }, (_, i) => (
          <rect
            key={i}
            x={-r * 0.07}
            y={-r * (1.45 + 0.35 * nyala)}
            width={r * 0.14}
            height={r * (0.2 + 0.35 * nyala)}
            rx={r * 0.07}
            fill={isi}
            transform={`rotate(${i * 30})`}
          />
        ))}
      </g>
      <circle r={r} fill={isi} />
    </g>
  );
};

export const MatahariKartu: React.FC<P> = ({ f }) => {
  const [why, sun, shining] = [fk(0), fk(3), fk(6)];
  const berdiri = L(f, [why, why + 44], [0, 1], TIBA);
  const nyala = L(f, [sun - 4, sun + 10], [0, 1], TIBA);
  const terbit = L(f, [sun - 6, sun + 32], [0, 1], TIBA);
  const bayang = L(f, [sun, sun + 22], [0, 1], TIBA);
  const pj = 216 * berdiri;
  const gelapKartu = "#0B2A1C";
  return (
    <div style={{ ...PENUH, transform: `translateY(${-1920 * turun(f)}px)` }}>
      <Kamera
        f={f}
        kunci={[
          { f: 204, x: 540, y: 960, z: 1 },
          { f: shining - 8, x: 540, y: 960, z: 1 },
          { f: shining + 28, x: 600, y: 830, z: 1.16 },
        ]}
      >
        {/* lantai yang terkena cahaya */}
        <div
          style={{
            ...PENUH,
            top: 1090,
            opacity: berdiri,
            background: `radial-gradient(ellipse 820px 400px at 540px 30px, ${alfa("#2E9A60", 0.85)}, ${alfa(W.primer, 0.22)} 60%, transparent 100%)`,
          }}
        />
        <Kanvas>
          {/* bayangan kartu: di dalamnya matahari sudah gerhana */}
          <path d={`M168 1112 H912 L${912 + 78 * berdiri} ${1112 + pj} H${168 - 78 * berdiri}Z`} fill={W.gelap} opacity={0.93} />
          <g transform={`translate(766 ${1112 + pj * 0.6})`} opacity={bayang}>
            <ellipse rx={176} ry={74} fill={W.primer} opacity={0.2 + 0.12 * denyut(f)} />
            <ellipse rx={124} ry={51} fill={W.primer} opacity={0.4} />
            <ellipse rx={98} ry={40} fill={W.aksen} />
            <ellipse rx={91} ry={36} fill={W.gelap} />
          </g>
          {/* SUN terbit dari balik kartu */}
          <TeksBesar teks="SUN" x={540} y={L(terbit, [0, 1], [900, 474])} ukuran={400} opacity={L(terbit, [0, 0.25], [0, 1])} />
        </Kanvas>
        <Kartu3D
          x={540}
          y={800}
          lebar={760}
          tinggi={620}
          sumbu="50% 100%"
          rx={L(berdiri, [0, 1], [87, 4])}
          ry={L(f, [why + 30, 404], [-12, 10], HALUS)}
          rz={L(f, [why + 30, 404], [-2, 1.6], HALUS)}
          opacity={L(f, [why - 2, why + 8], [0, 1])}
          latar={`linear-gradient(160deg, #DDF0D6, #A9D7B4 55%, #7FBF97)`}
          tepi={alfa("#FFFFFF", 0.55)}
        >
          <div style={{ position: "absolute", left: 50, top: 46, ...mono(30, alfa(gelapKartu, 0.75)) }}>TODAY</div>
          <div style={{ position: "absolute", left: 48, top: 88, fontFamily: FONT.isi, fontWeight: 700, fontSize: 70, color: gelapKartu }}>
            Sunny
          </div>
          <div style={{ position: "absolute", left: 44, top: 168, fontFamily: FONT.judul, fontWeight: 800, fontSize: 230, lineHeight: 1, color: gelapKartu }}>
            31°
          </div>
          <svg width={760} height={620} style={{ position: "absolute", left: 0, top: 0 }}>
            <g transform="translate(566 196)">
              <IkonMatahari r={74} f={f} nyala={nyala} />
            </g>
            <rect x={50} y={430} width={656} height={2} fill={alfa(gelapKartu, 0.25)} />
            {[6, 9, 12, 15, 18].map((jam, i) => {
              const ada = L(f, [why + 40 + i * 6, why + 56 + i * 6], [0, 1], TIBA);
              return (
                <g key={jam} transform={`translate(${106 + i * 136} ${500 + 16 * (1 - ada)})`} opacity={ada}>
                  <IkonMatahari r={19} f={f + i * 9} nyala={L(nyala, [i * 0.12, 0.5 + i * 0.12], [0, 1])} />
                  <text y={74} textAnchor="middle" fontFamily={FONT.mono} fontSize={30} fill={gelapKartu}>
                    {String(jam).padStart(2, "0")}
                  </text>
                </g>
              );
            })}
          </svg>
        </Kartu3D>
      </Kamera>
    </div>
  );
};

// ============ 3. Kartu bocor ============
const K = {
  l: KARTU_LAUT.x - KARTU_LAUT.lebar / 2,
  t: KARTU_LAUT.y - KARTU_LAUT.tinggi / 2,
  r: KARTU_LAUT.x + KARTU_LAUT.lebar / 2,
  b: KARTU_LAUT.y + KARTU_LAUT.tinggi / 2,
};

const jalurAir = (f: number, fase: number, turunkan: number) => {
  let d = `M-60 2000`;
  for (let x = -60; x <= 1140; x += 30) d += `L${x} ${(permukaan(x, f, fase) + turunkan).toFixed(1)}`;
  return `${d}L1140 2000Z`;
};
const garisAir = (f: number) => {
  let d = "";
  for (let x = -60; x <= 1140; x += 30) d += `${d ? "L" : "M"}${x} ${permukaan(x, f).toFixed(1)}`;
  return d;
};

const Air: React.FC<{ f: number; id: string }> = ({ f, id }) => {
  const y = permukaan(540, f);
  return (
    <g>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={0} y1={y} x2={0} y2={Math.max(y + 1500, 1900)}>
          <stop offset="0%" stopColor="#27A865" stopOpacity={0.72} />
          <stop offset="30%" stopColor="#0F6238" stopOpacity={0.88} />
          <stop offset="100%" stopColor="#04170D" stopOpacity={0.97} />
        </linearGradient>
      </defs>
      <path d={jalurAir(f, 2.1, -20)} fill={alfa(W.primer, 0.4)} />
      <path d={jalurAir(f, 4.4, -8)} fill={alfa("#178A4E", 0.5)} />
      <path d={jalurAir(f, 0, 0)} fill={`url(#${id})`} />
      <path d={garisAir(f)} fill="none" stroke="#D9FFE2" strokeWidth={5} opacity={0.75} />
    </g>
  );
};

/** Bentuk air: awalnya sebesar kartu, lalu tepinya bergelombang dan melebar ke seluruh layar. */
const bentukBocor = (f: number) => {
  const p = L(f, [BOCOR, OMBAK], [0, 1], TIBA);
  const l = L(p, [0, 1], [K.l, -120]);
  const r = L(p, [0, 1], [K.r, 1200]);
  const t = L(p, [0, 0.5], [K.t, -300]);
  const b = L(p, [0, 0.8], [K.b, 2050]);
  const a = 46 * Math.sin(Math.PI * Math.min(1, p * 1.15));
  const o = (n: number, i: number) => a * Math.sin(n * 0.9 + i * 2 + f * 0.5);
  let d = "";
  for (let i = 0; i <= 14; i++) d += `${d ? "L" : "M"}${l + ((r - l) * i) / 14} ${t + o(i, 0)}`;
  for (let i = 1; i <= 18; i++) d += `L${r + o(i, 1)} ${t + ((b - t) * i) / 18}`;
  for (let i = 1; i <= 14; i++) d += `L${r - ((r - l) * i) / 14} ${b + o(i, 2)}`;
  for (let i = 1; i < 18; i++) d += `L${l + o(i, 3)} ${b - ((b - t) * i) / 18}`;
  return `${d}Z`;
};

export const Laut: React.FC<P> = ({ f }) => {
  const sea = fk(10);
  const bocor = f >= BOCOR;
  const hanyut = L(f, [BOCOR + 6, 636], [0, 1], HALUS);
  const muncul = L(f, [sea - 8, sea + 6], [0, 1], TIBA);
  const naik = L(f, [430, BOCOR], [0, 1]);
  const teks = { teks: "SEA", x: 530, y: 858, ukuran: 390 };
  let cipratan = "";
  if (bocor && f < BOCOR + 62) {
    for (let i = 0; i < 90; i++) {
      const [a, b, c] = ["a", "b", "c"].map((s) => random(`ciprat-${s}${i}`));
      const t = (f - BOCOR - a * 9) / 30;
      if (t <= 0) continue;
      const sisi = i % 3;
      const x0 = sisi === 0 ? K.l : sisi === 1 ? K.r : K.l + (K.r - K.l) * b;
      const y0 = sisi === 2 ? K.t + 130 : K.t + 160 + 640 * b;
      const vx = sisi === 0 ? -260 - 520 * c : sisi === 1 ? 260 + 520 * c : (b - 0.5) * 700;
      cipratan += butir(x0 + vx * t, y0 + (-620 - 500 * c) * t + 1500 * t * t, 8 + 16 * a);
    }
  }
  return (
    <div style={{ ...PENUH, transform: `translateY(${1920 * (1 - turun(f))}px)` }}>
      <Kartu3D
        x={KARTU_LAUT.x + 30 * hanyut}
        y={KARTU_LAUT.y + 130 * hanyut + 14 * Math.sin(f / 9) * L(f, [BOCOR, BOCOR + 26], [0, 1])}
        lebar={KARTU_LAUT.lebar}
        tinggi={KARTU_LAUT.tinggi}
        rx={L(f, [420, 486], [-18, 0], HALUS)}
        ry={L(f, [420, 486], [16, 0], HALUS)}
        rz={13 * hanyut}
        skala={1 - 0.1 * hanyut}
        latar={`linear-gradient(180deg, #0F3A26, ${W.sekunder})`}
      >
        <Kanvas style={{ left: -K.l - 2, top: -K.t - 2 }}>
          <defs>
            <clipPath id="bawah-air">
              <path d={jalurAir(f, 0, 0)} />
            </clipPath>
          </defs>
          <TeksBesar {...teks} opacity={muncul} transform={`translate(0 ${(1 - muncul) * 60})`} />
          {!bocor ? <Air f={f} id="air-kartu" /> : null}
          {/* bagian huruf yang terendam ikut bergoyang */}
          {!bocor ? (
            <g clipPath="url(#bawah-air)">
              <TeksBesar {...teks} x={teks.x + 9 * Math.sin(f / 6)} warna="#9FF0BE" opacity={0.42 * muncul} />
            </g>
          ) : null}
          {Array.from({ length: 13 }, (_, i) => (
            <rect key={i} x={K.r - (i % 3 ? 44 : 70)} y={K.t + 190 + i * 54} width={i % 3 ? 26 : 52} height={4} fill={alfa(W.terang, i % 3 ? 0.35 : 0.8)} />
          ))}
        </Kanvas>
        <div style={{ position: "absolute", left: 48, top: 56, ...mono(30) }}>SEA LEVEL</div>
        <div style={{ position: "absolute", right: 46, top: 26, fontFamily: FONT.judul, fontWeight: 800, fontSize: 92, lineHeight: 1, color: W.terang }}>
          {`+${(0.8 + 1.6 * naik).toFixed(1)} m`}
        </div>
      </Kartu3D>
      {bocor ? (
        <Kanvas>
          <defs>
            <clipPath id="bocor">
              <path d={bentukBocor(f)} />
            </clipPath>
          </defs>
          <g clipPath="url(#bocor)">
            <Air f={f} id="air-layar" />
          </g>
          <path d={cipratan} fill="#BFF5CF" opacity={L(f, [BOCOR, BOCOR + 34, BOCOR + 62], [0.95, 0.8, 0])} />
        </Kanvas>
      ) : null}
    </div>
  );
};

// ============ 4. Siaran darurat ============
const THE_X = 540 - lebarTeks("THE END", 240) / 2 + lebarTeks("THE", 240) / 2;
const END_X = 540 + lebarTeks("THE END", 240) / 2 - lebarTeks("END", 240) / 2;
const REFRAIN: (Huruf & { di: number; warna?: string })[] = [
  { teks: "THE", x: THE_X, y: 690, ukuran: 240, di: 745 },
  { teks: "END", x: END_X, y: 690, ukuran: 240, di: 758 },
  { teks: "OF THE", x: 540, y: 780, ukuran: 90, di: 787 },
  { teks: "WORLD", x: 540, y: 1034, ukuran: 285, di: 806, warna: W.aksen },
];
const RUNTUH = 818;

export const Siaran: React.FC<P> = ({ f }) => {
  const titik = useTitikHuruf(REFRAIN, 12);
  const end = fk(19);
  const guncang = f >= end ? 16 * Math.exp(-(f - end) / 5) : 0;
  const pudar = L(f, [RUNTUH + 2, RUNTUH + 16], [1, 0]);
  const isi = L(f, [656, 676, 736, 746], [0, 1, 1, 0]);
  const kedip = L(f, [642, 646, 660], [0, 1, 0]);
  return (
    <div style={{ ...PENUH, transform: `translate(${guncang * Math.sin(f * 2.3)}px, ${guncang * Math.cos(f * 2.9)}px)` }}>
      <Kamera f={f} kunci={[{ f: 642, x: 540, y: 960, z: 1 }, { f: 806, x: 540, y: 900, z: 1.045 }]}>
        <Kartu3D
          x={540}
          y={730}
          lebar={900}
          tinggi={720}
          rx={L(f, [642, 740], [12, 0], HALUS)}
          ry={L(f, [642, 740], [-11, 0], HALUS)}
          skala={L(f, [642, 660], [0.94, 1], TIBA)}
          latar={W.gelap}
          tepi={alfa(W.aksen, 0.5 + 0.5 * kedip)}
          opacity={pudar}
        >
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 112, background: alfa(W.aksen, 0.12 + 0.5 * kedip) }} />
          <svg width={60} height={56} viewBox="0 0 60 56" style={{ position: "absolute", left: 46, top: 28 }}>
            <path d="M30 4L57 52H3Z" fill="none" stroke={W.aksen} strokeWidth={5} strokeLinejoin="round" />
            <path d="M30 21V36M30 42V45" stroke={W.aksen} strokeWidth={5} strokeLinecap="round" />
          </svg>
          <div style={{ position: "absolute", left: 126, top: 34, ...mono(34, W.aksen) }}>EMERGENCY ALERT</div>
          <div style={{ position: "absolute", right: 46, top: 38, ...mono(27) }}>ALL CHANNELS</div>
          <div style={{ position: "absolute", left: 48, top: 168, opacity: isi, fontFamily: FONT.isi, color: W.terang }}>
            <div style={{ fontWeight: 500, fontSize: 44, opacity: 0.6 }}>To</div>
            <div style={{ fontWeight: 700, fontSize: 76 }}>the whole world</div>
          </div>
          <svg width={900} height={720} style={{ position: "absolute", left: 0, top: 0, opacity: isi }}>
            {Array.from({ length: 30 }, (_, i) => {
              const h = 14 + 190 * energi(f - i) * (0.35 + 0.65 * Math.abs(Math.sin(i * 1.7 + f * 0.12)));
              return <rect key={i} x={50 + i * 27} y={540 - h / 2} width={13} height={h} rx={6.5} fill={W.primer} />;
            })}
          </svg>
          {/* garis pindai */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: L(f, [656, 742], [112, 730]),
              height: 90,
              marginTop: -90,
              opacity: L(f, [656, 662, 736, 744], [0, 1, 1, 0]),
              background: `linear-gradient(180deg, transparent, ${alfa(W.aksen, 0.22)})`,
              borderBottom: `3px solid ${alfa(W.aksen, 0.8)}`,
            }}
          />
        </Kartu3D>
        <div
          style={{
            position: "absolute",
            left: 90,
            width: 900,
            top: 1128,
            height: 96,
            boxSizing: "border-box",
            padding: "0 46px",
            borderRadius: 48,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: alfa(W.gelap, 0.82),
            opacity: L(f, [668, 684], [0, 1]) * pudar,
            fontFamily: FONT.isi,
            fontSize: 42,
            color: alfa(W.terang, 0.75),
          }}
        >
          <span style={{ fontWeight: 500 }}>Sent to everyone</span>
          <span style={{ fontWeight: 700, color: W.terang }}>Read: 0</span>
        </div>
        {f < RUNTUH + 16 ? (
          <Kanvas style={f >= RUNTUH ? topengSapu(f, "runtuh", RUNTUH, 12, 160, 920) : undefined}>
            {REFRAIN.map((h) => {
              if (f < h.di) return null;
              const p = L(f, [h.di, h.di + 7], [0, 1], TIBA);
              const s = 1.22 - 0.22 * p;
              const ty = h.y - h.ukuran * 0.4;
              return (
                <TeksBesar
                  key={h.teks}
                  {...h}
                  opacity={p}
                  transform={`translate(${h.x * (1 - s)} ${ty * (1 - s)}) scale(${s})`}
                />
              );
            })}
          </Kanvas>
        ) : null}
        <Abu f={f} titik={titik} mode="runtuh" mulai={RUNTUH} sapuan={12} lama={48} angin={{ x: 70, y: 560 }} ukuran={11} warna="#CFEFC0" benih="world-1" />
      </Kamera>
    </div>
  );
};


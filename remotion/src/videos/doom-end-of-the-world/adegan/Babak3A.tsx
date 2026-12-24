// Babak 3 "Dunia Runtuh", bagian A — adegan 14–16: detak jantung, air mata, dunia terlipat.
import React from "react";
import { random } from "remotion";
import { Sosok } from "../bersama/Sosok";
import { Kanvas, TeksBesar } from "../bersama/Teks";
import { EKG_X, ekgJalan, ekgTitik, tetes } from "../bersama/tata";
import { FONT, HALUS, L, PERGI, TIBA, W, alfa, campur, type Titik } from "../gaya";
import { KETUK, denyut, fk } from "../waktu";

type P = { f: number };
const PENUH: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1080, height: 1920 };

// ============ 14. Kota detak jantung ============
/** Roda gigi mesin yang maju satu gigi di tiap ketukan. */
const Roda: React.FC<{ x: number; y: number; r: number; gigi: number; putar: number; opacity: number }> = ({ x, y, r, gigi, putar, opacity }) => {
  let d = "";
  for (let i = 0; i < gigi * 4; i++) {
    const a = (i / (gigi * 4)) * Math.PI * 2;
    const rr = i % 4 < 2 ? r : r * 0.86;
    d += `${i ? "L" : "M"}${(rr * Math.cos(a)).toFixed(1)} ${(rr * Math.sin(a)).toFixed(1)}`;
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${putar.toFixed(2)})`} opacity={opacity} fill="none" stroke={W.primer} strokeWidth={6} strokeLinejoin="round">
      <path d={`${d}Z`} fill="#0B2A1C" />
      <circle r={r * 0.62} />
      <circle r={r * 0.2} fill={W.gelap} />
      {[0, 60, 120].map((s) => (
        <path key={s} d={`M${-r * 0.62} 0H${r * 0.62}`} transform={`rotate(${s})`} opacity={0.6} />
      ))}
    </g>
  );
};

export const Detak: React.FC<P> = ({ f }) => {
  const [heart, beating] = [fk(92), fk(95)];
  const ujung = ekgJalan(f);
  const geser = EKG_X - ujung;
  const titik: Titik[] = [];
  for (let x = Math.max(-40, ujung - 900); x < ujung; x += 4) titik.push({ x, y: ekgTitik(x, f) });
  titik.push({ x: ujung, y: ekgTitik(ujung, f) });
  const garis = titik.map((t, i) => `${i ? "L" : "M"}${t.x.toFixed(1)} ${t.y.toFixed(1)}`).join("");
  const isi = `${garis}L${ujung.toFixed(1)} 862L${titik[0].x.toFixed(1)} 862Z`;
  const keluar = L(f, [2904, 2932], [0, 1], PERGI);
  const muncul = L(f, [heart - 3, heart + 12], [0, 1], TIBA);
  const s = 1 + 0.05 * denyut(f);
  const roda = 0.75 * L(f, [heart - 6, heart + 26], [0, 1]);
  const n = (f - 9.6) / KETUK;
  const langkah = Math.floor(n) + Math.min(1, (n % 1) * 3.2);
  return (
    <div style={{ ...PENUH, opacity: L(f, [2712, 2730], [0, 1]) * (1 - keluar), transform: `translateX(${-900 * keluar}px)` }}>
      <Kanvas>
        <Roda x={250} y={760} r={300} gigi={18} putar={langkah * 20} opacity={roda} />
        <Roda x={730} y={930} r={228} gigi={14} putar={-langkah * 25.7 + 9} opacity={roda} />
        <Roda x={900} y={540} r={170} gigi={10} putar={langkah * 36} opacity={roda * 0.8} />
        <g transform={`translate(${540 * (1 - s)} ${400 * (1 - s)}) scale(${s})`}>
          <TeksBesar teks="HEART" x={540} y={500 + 40 * (1 - muncul)} ukuran={330} opacity={muncul * L(f, [beating, beating + 50], [1, 0.4])} />
        </g>
        <g transform={`translate(${geser.toFixed(1)} 0)`}>
          <path d={isi} fill={W.primer} opacity={0.22} />
          <path d={garis} fill="none" stroke={W.aksen} strokeWidth={7} strokeLinejoin="round" />
        </g>
        <path d="M0 862H1080" stroke={W.primer} strokeWidth={2} opacity={0.5} />
        <text x={EKG_X - 60} y={1250} textAnchor="middle" fontFamily={FONT.mono} fontSize={46} fill={W.terang} opacity={0.8}>
          {f < heart ? "69 bpm" : `ENGINE ${Math.round(L(f, [heart, 2900], [0, 100]))}%`}
        </text>
      </Kanvas>
    </div>
  );
};

// ============ 15. Air mata lensa ============
const BENTUK_TETES = "M0 -1.55C.22 -1 1 -.45 1 .12A1 1 0 1 1 -1 .12C-1 -.45 -.22 -1 0 -1.55Z";

/** Garis retak dari titik di bawah mata ke tepi cermin. */
const RETAK_CERMIN = Array.from({ length: 13 }, (_, i) => {
  const a = (i / 13) * Math.PI * 2 + 0.25 * random(`cermin-${i}`);
  let d = "M690 520";
  for (let k = 1; k <= 5; k++) {
    const r = k * 290;
    const b = a + 0.22 * (random(`cermin-${i}-${k}`) - 0.5);
    d += `L${(690 + r * Math.cos(b)).toFixed(0)} ${(520 + r * Math.sin(b)).toFixed(0)}`;
  }
  return d;
});

export const AirMata: React.FC<P> = ({ f }) => {
  const [eyes, cry] = [fk(100), fk(103)];
  const t = tetes(f);
  const jatuh = 3106;
  const naik = L(f, [cry, cry + 30], [0, 1], HALUS);
  const pejam = L(f, [eyes - 40, eyes], [0, 1], HALUS);
  const teks = L(f, [cry, cry + 16], [0, 1], TIBA) * L(f, [jatuh, jatuh + 24], [1, 0]);
  return (
    <div style={{ ...PENUH, opacity: L(f, [2918, 2944], [0, 1]) * L(f, [3138, 3156], [1, 0]) }}>
      <Kanvas>
        {/* mata yang perlahan terpejam */}
        <g transform={`translate(540 ${430 - 700 * naik})`} opacity={1 - naik} fill="none" stroke={W.terang} strokeLinecap="round">
          {pejam < 1 ? <circle cy={-34} r={62 * (1 - pejam)} fill={W.primer} stroke="none" /> : null}
          <path d={`M-330 -40Q0 ${campur(-190, 130, pejam)} 330 -40`} strokeWidth={11} />
          <path d="M-300 -190Q0 -330 310 -200" strokeWidth={20} opacity={0.35} />
          <path d="M-330 -40Q0 130 330 -40" strokeWidth={5} opacity={0.5 * (1 - pejam)} />
          {Array.from({ length: 9 }, (_, i) => {
            const u = (i - 4) / 4;
            const y = campur(-115, 45, pejam) - u * u * campur(-75, 85, pejam);
            return <path key={i} d={`M${u * 290} ${y}l${u * 42} ${campur(-46, 54, pejam)}`} strokeWidth={8} />;
          })}
        </g>
        <TeksBesar teks="CRY" x={540} y={490} ukuran={380} opacity={teks} />
        {/* cermin yang retak dari matanya */}
        {RETAK_CERMIN.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={W.terang}
            strokeWidth={i % 3 ? 2.5 : 5}
            pathLength={1}
            strokeDasharray={`${L(f, [eyes - 22 + i, eyes + 16 + i * 2], [0, 1], TIBA).toFixed(3)} 1`}
            opacity={0.5 * L(f, [jatuh, jatuh + 30], [1, 0])}
          />
        ))}
        {f >= eyes - 4 && f < jatuh + 2 ? (
          <g transform={`translate(540 ${t.y.toFixed(1)})`}>
            <defs>
              <clipPath id="tetes">
                <path d={BENTUK_TETES} transform={`scale(${t.r.toFixed(2)})`} />
              </clipPath>
              <radialGradient id="isi-tetes" cx="40%" cy="35%">
                <stop offset="0%" stopColor="#2E7F55" />
                <stop offset="100%" stopColor="#06180F" />
              </radialGradient>
            </defs>
            <path d={BENTUK_TETES} transform={`scale(${t.r.toFixed(2)})`} fill="url(#isi-tetes)" />
            {/* di dalam tetesan: istri dan anaknya, terbalik dan masih hangat */}
            <g clipPath="url(#tetes)">
              <g transform={`scale(${(t.r / 240).toFixed(3)}) rotate(${(180 + 5 * Math.sin(f / 13)).toFixed(2)})`}>
                <rect x={-400} y={96} width={800} height={400} fill="#030D08" opacity={0.7} />
                <circle cy={10} r={170} fill={W.keluarga} opacity={0.3} />
                <Sosok x={-58} y={104} tinggi={210} pose="berdiri" warna="#1B0E03" />
                <Sosok x={38} y={104} tinggi={126} pose="berdiri" warna="#1B0E03" />
              </g>
            </g>
            <path d={BENTUK_TETES} transform={`scale(${t.r.toFixed(2)})`} fill="none" stroke={W.terang} strokeWidth={4 / t.r} opacity={0.8} />
            <ellipse
              cx={-t.r * 0.45}
              cy={-t.r * 0.25}
              rx={t.r * 0.09}
              ry={t.r * 0.24}
              fill="#FFFFFF"
              opacity={0.6}
              transform={`rotate(24 ${-t.r * 0.45} ${-t.r * 0.25})`}
            />
          </g>
        ) : null}
        {[0, 1, 2, 3].map((i) => {
          const p = L(f, [jatuh + i * 6, jatuh + 46 + i * 6], [0, 1], TIBA);
          return p > 0 ? (
            <ellipse key={i} cx={540} cy={1230} rx={1250 * p} ry={420 * p} fill="none" stroke={W.terang} strokeWidth={10 * (1 - p) + 2} opacity={0.7 * (1 - p)} />
          ) : null;
        })}
      </Kanvas>
    </div>
  );
};

// ============ 16. Dunia terlipat ============
const SISI = 780;

/** Sepotong kota pada lembar yang dilipat; bangunannya menghadap ke luar dari pusat. */
const Lembar: React.FC<{ benih: string }> = ({ benih }) => (
  <svg width={SISI} height={SISI} viewBox="0 0 780 780" style={{ position: "absolute", inset: 0 }}>
    <rect width={780} height={780} fill="#0F3A26" stroke={W.primer} strokeWidth={4} />
    <rect y={650} width={780} height={130} fill="#0A2519" />
    <path d="M0 716H780" stroke={W.terang} strokeWidth={6} strokeDasharray="46 34" opacity={0.5} />
    {Array.from({ length: 6 }, (_, i) => {
      const h = 200 + 360 * random(`${benih}-${i}`);
      return (
        <g key={i} transform={`translate(${20 + i * 126} 650)`}>
          <rect y={-h} width={110} height={h} fill={i % 2 ? "#1B5A3B" : "#164A31"} stroke={alfa(W.aksen, 0.3)} strokeWidth={2} />
          {Array.from({ length: Math.floor(h / 70) }, (_, k) => (
            <rect key={k} x={22 + 40 * (k % 2)} y={-h + 26 + k * 66} width={24} height={30} fill="#DDF7C4" opacity={0.75} />
          ))}
        </g>
      );
    })}
  </svg>
);

/** Urutan menutup. z sedikit berbeda supaya lembar yang belakangan selalu di atas. */
const LIPATAN = [
  { sisi: "bawah", teks: "", tutup: [3191, 3262], z: 4, ukuran: 0 },
  { sisi: "kiri", teks: "END", tutup: [3212, 3282], z: 12, ukuran: 400 },
  { sisi: "kanan", teks: "OF THE", tutup: [3242, 3309], z: 20, ukuran: 250 },
  { sisi: "atas", teks: "WORLD", tutup: [3262, 3330], z: 28, ukuran: 260 },
] as const;
const SUMBU = {
  bawah: { left: 0, top: SISI, origin: "50% 0%", sumbu: "X", arah: 1, putar: 180 },
  atas: { left: 0, top: -SISI, origin: "50% 100%", sumbu: "X", arah: -1, putar: 0 },
  kiri: { left: -SISI, top: 0, origin: "100% 50%", sumbu: "Y", arah: 1, putar: -90 },
  kanan: { left: SISI, top: 0, origin: "0% 50%", sumbu: "Y", arah: -1, putar: 90 },
} as const;

/** Mobil mainan milik anaknya. */
export const Mainan: React.FC = () => (
  <g>
    <path d="M-60 14V-14H-32L-16 -40H26L42 -14H60V14Z" fill={W.keluarga} />
    <path d="M-10 -32H6V-14H-20ZM14 -32H22L32 -14H14Z" fill={W.gelap} />
    <circle cx={-32} cy={16} r={14} fill={W.gelap} stroke={W.keluarga} strokeWidth={5} />
    <circle cx={32} cy={16} r={14} fill={W.gelap} stroke={W.keluarga} strokeWidth={5} />
  </g>
);

export const DuniaTerlipat: React.FC<P> = ({ f }) => {
  const keluar = L(f, [3334, 3348], [1, 0]);
  const mainan = L(f, [3156, 3268], [0, 1]);
  return (
    <div style={{ ...PENUH, opacity: L(f, [3138, 3158], [0, 1]) * keluar, perspective: 1900, perspectiveOrigin: "540px 760px" }}>
      <div
        style={{
          position: "absolute",
          left: 540 - SISI / 2,
          top: 760 - SISI / 2,
          width: SISI,
          height: SISI,
          transformStyle: "preserve-3d",
          transform: `rotateX(${L(f, [3150, 3290], [24, 0], HALUS)}deg) rotateZ(${L(f, [3150, 3330], [-10, 0], HALUS)}deg) scale(${L(f, [3150, 3330], [0.82, 1.06], HALUS)})`,
        }}
      >
        <svg width={SISI} height={SISI} viewBox="0 0 780 780" style={{ position: "absolute", inset: 0 }}>
          <rect width={780} height={780} fill="#0C2E1E" stroke={W.primer} strokeWidth={4} />
          <path d="M330 0H450V780H330ZM0 330H780V450H0Z" fill="#071A11" />
          <path d="M390 0V780M0 390H780" stroke={W.terang} strokeWidth={5} strokeDasharray="36 30" opacity={0.4} />
          <Sosok x={390} y={520} tinggi={270} pose="berdiri" warna={W.gelap} garis={W.terang} tunduk={9} />
        </svg>
        {LIPATAN.map((l) => {
          const s = SUMBU[l.sisi];
          const p = L(f, [l.tutup[0] - 30, l.tutup[0], l.tutup[1]], [0, 0.22, 1], HALUS);
          return (
            <div
              key={l.sisi}
              style={{
                position: "absolute",
                left: s.left,
                top: s.top,
                width: SISI,
                height: SISI,
                transformStyle: "preserve-3d",
                transformOrigin: s.origin,
                transform: `translateZ(${l.z}px) rotate${s.sumbu}(${180 * p * s.arah}deg)`,
              }}
            >
              <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", transform: `rotate(${s.putar}deg)` }}>
                <Lembar benih={l.sisi} />
              </div>
              {/* sisi belakang kertas: satu kata refrain */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  boxSizing: "border-box",
                  border: `4px solid ${W.primer}`,
                  backfaceVisibility: "hidden",
                  transform: `rotate${s.sumbu}(180deg)`,
                  background: "linear-gradient(135deg, #0B2A1C, #061A11)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: FONT.judul,
                  fontWeight: 800,
                  fontSize: l.ukuran,
                  lineHeight: 1,
                  color: l.teks === "WORLD" ? W.aksen : W.terang,
                  whiteSpace: "nowrap",
                }}
              >
                {l.teks}
              </div>
            </div>
          );
        })}
      </div>
      {/* mainan Adik jatuh pelan */}
      <Kanvas>
        <g
          transform={`translate(${720 - 130 * mainan} ${300 + 560 * mainan}) rotate(${-30 + 210 * mainan}) scale(${1.5 - 0.8 * mainan})`}
          opacity={L(f, [3156, 3172, 3246, 3268], [0, 1, 1, 0])}
        >
          <Mainan />
        </g>
      </Kanvas>
    </div>
  );
};

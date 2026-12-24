// Babak 3 "Dunia Runtuh", bagian B — adegan 17–19: pintu menutup, waktu mundur, foto terbakar.
import React from "react";
import { random } from "remotion";
import { Abu } from "../bersama/Abu";
import { Latar } from "../bersama/Latar";
import { KURSI, MEJA_Y, Meja } from "../bersama/Meja";
import { Sosok } from "../bersama/Sosok";
import { Kanvas, TeksBesar } from "../bersama/Teks";
import { HALUS, L, TIBA, W, alfa, campur, hurufTerpisah, lebarTeks, type Titik } from "../gaya";
import { PADAM_FOTO, PUNCAK, fk } from "../waktu";
import { Gerhana, MatahariKartu, Siaran } from "./Babak1A";
import { BumiPadam, BurungKabel, Panggilan } from "./Babak1B";
import { Pesan } from "./Babak2";

type P = { f: number };
const PENUH: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1080, height: 1920 };
const pas = (teks: string, lebar: number) => lebar / lebarTeks(teks, 1);

// ============ 17. Pintu ============
const PINTU = { x: 290, y: 360, w: 500, h: 880 };
const GOODBYE = hurufTerpisah("GOODBYE", 540, pas("GOODBYE", 640));
const PAMIT: { x: number; tinggi: number; tangan: -1 | 1 }[] = [
  { x: 470, tinggi: 570, tangan: -1 },
  { x: 625, tinggi: 330, tangan: 1 },
];
const TERTUTUP = 3528;

export const Pintu: React.FC<P> = ({ f }) => {
  const [ended, bye] = [fk(114), fk(118)];
  const buka = L(f, [ended - 8, ended + 14, bye, TERTUTUP], [0, 1, 1, 0], HALUS);
  if (f >= TERTUTUP) return null; // gelap sesaat sebelum puncak lagu
  const w = PINTU.w * (1 - buka); // lebar daun pintu yang menutupi
  const kiri = PINTU.x + w;
  const kanan = PINTU.x + PINTU.w;
  const dasar = PINTU.y + PINTU.h;
  const d = 70 * Math.sin(Math.PI * buka);
  return (
    <div style={{ ...PENUH, transform: `scale(${L(f, [3348, TERTUTUP], [1.05, 1])})`, transformOrigin: "540px 800px" }}>
      <Kanvas>
        <defs>
          <linearGradient id="luar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFE3B0" />
            <stop offset="100%" stopColor={W.keluarga} />
          </linearGradient>
          <linearGradient id="lantai" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={W.keluarga} stopOpacity={0.55} />
            <stop offset="100%" stopColor={W.keluarga} stopOpacity={0} />
          </linearGradient>
          <clipPath id="celah">
            <rect x={kiri} y={PINTU.y} width={Math.max(0, kanan - kiri)} height={PINTU.h} />
          </clipPath>
        </defs>
        <path d={`M${kiri} ${dasar}H${kanan}L${kanan + 190} 1920H${kiri - 190 * buka}Z`} fill="url(#lantai)" opacity={buka} />
        <g clipPath="url(#celah)">
          <rect x={PINTU.x} y={PINTU.y} width={PINTU.w} height={PINTU.h} fill="url(#luar)" />
          {PAMIT.map((o, i) => {
            return (
              <Sosok
                key={i}
                x={o.x}
                y={dasar + 6}
                tinggi={o.tinggi}
                pose="berdiri"
                warna="#3A1D06"
                lambai={{ sisi: o.tangan, sudut: 14 * Math.sin(f / 5.5 + i * 1.3) }}
              />
            );
          })}
        </g>
        {/* daun pintu berengsel di kiri */}
        <path
          d={`M${PINTU.x} ${PINTU.y}L${kiri} ${PINTU.y - d}V${dasar + d}L${PINTU.x} ${dasar}Z`}
          fill="#0A2418"
          stroke={alfa(W.keluarga, 0.6 * buka)}
          strokeWidth={3}
        />
        <circle cx={kiri - Math.min(34, w * 0.2)} cy={PINTU.y + PINTU.h * 0.54} r={Math.min(13, w * 0.06)} fill={W.primer} />
        <rect x={PINTU.x - 12} y={PINTU.y - 12} width={PINTU.w + 24} height={PINTU.h + 12} fill="none" stroke="#123B27" strokeWidth={22} />
        <Sosok x={165} y={1330} tinggi={700} pose="berdiri" warna="#010503" garis={alfa(W.keluarga, 0.55 * buka)} tunduk={4} />
        {GOODBYE.map((h, i) => {
          const p = L(f, [bye + i * 3, bye + 14 + i * 3], [0, 1], TIBA);
          const mati = L(f, [3478 + i * 6, 3492 + i * 6], [1, 0]); // padam dari kiri, mengikuti daun pintu
          return <TeksBesar key={i} teks={h.huruf} x={h.x} y={304} ukuran={pas("GOODBYE", 640)} opacity={p * mati} />;
        })}
      </Kanvas>
    </div>
  );
};

// ============ 18a. Waktu berjalan mundur ============
/** Potongan adegan lama yang diputar mundur: [adegan, dari frame, ke frame]. */
const MUNDUR: [React.FC<P>, number, number][] = [
  [Pesan, 2500, 2474],
  [BumiPadam, 1640, 1560],
  [Panggilan, 990, 944],
  [BurungKabel, 1222, 1150],
  [Siaran, 866, 814],
  [MatahariKartu, 296, 262],
  [Gerhana, 112, 58],
];
/** 2,5 pergantian per detik: cepat, tetapi masih di bawah batas aman kedipan (3 per detik). */
const PER_POTONG = 12;
const MULAI_MEJA = PUNCAK + MUNDUR.length * PER_POTONG;

export const WaktuMundur: React.FC<P> = ({ f }) => {
  const n = Math.min(MUNDUR.length - 1, Math.floor((f - PUNCAK) / PER_POTONG));
  const [Lama, dari, ke] = MUNDUR[n];
  const u = Math.min(1, (f - PUNCAK - n * PER_POTONG) / PER_POTONG);
  const g = campur(dari, ke, u);
  return (
    <div style={{ ...PENUH, overflow: "hidden" }}>
      <div style={{ ...PENUH, transform: `scale(${1.22 - 0.2 * u})` }}>
        <Latar f={g} />
        <Lama f={g} />
      </div>
      {/* ledakan hangat dari celah pintu, lalu tersisa sebagai warna kenangan */}
      <div
        style={{
          ...PENUH,
          background: `radial-gradient(circle at 540px 800px, #FFF0D2, ${W.keluarga} 45%, #C9731A)`,
          opacity: L(f, [PUNCAK, PUNCAK + 18], [1, 0.3], TIBA),
        }}
      />
    </div>
  );
};

// ============ 18b–19. Meja yang penuh, lalu foto yang terbakar ============
const BEKU = 3786;

/** Titik abu untuk tubuh satu orang di meja. */
const ABU_ORANG: Titik[][] = KURSI.map((o, i) =>
  Array.from({ length: 260 }, (_, k) => {
    const b = random(`orang-${i}-${k}`);
    const lebar = b > 0.72 ? 0.12 : 0.31; // kepala lebih sempit dari badan
    return { x: o.x + (random(`orang-x${i}-${k}`) * 2 - 1) * lebar * o.tinggi, y: MEJA_Y - b * 0.97 * o.tinggi };
  }),
);

/** Tepi foto yang tidak rata, masuk ke dalam sejauh `masuk` piksel. */
const tepiTerbakar = (lebar: number, tinggi: number, masuk: number, f: number) => {
  let d = "";
  for (let i = 0; i < 88; i++) {
    const s = (i / 88) * 4;
    const sisi = Math.floor(s);
    const t = s - sisi;
    const m = Math.max(0, masuk * (0.45 + 1.1 * random(`bakar-${i}`)) + 3 * Math.sin(f / 4 + i));
    const p = [
      { x: t * lebar, y: m },
      { x: lebar - m, y: t * tinggi },
      { x: lebar - t * lebar, y: tinggi - m },
      { x: m, y: tinggi - t * tinggi },
    ][sisi];
    d += `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  }
  return `${d}Z`;
};

export const Kenangan: React.FC<P> = ({ f }) => {
  const hidup = Math.min(f, BEKU); // setelah ini semuanya membeku menjadi foto
  const foto = L(f, [BEKU - 8, BEKU + 26], [0, 1], HALUS);
  const lari = L(f, [MULAI_MEJA + 4, 3696], [0, 1], (t) => 1 - (1 - t) ** 1.6);
  const duduk = L(f, [3692, 3704], [0, 1]);
  const wajah = L(f, [PADAM_FOTO[2], PADAM_FOTO[2] + 26], [0, 1]); // api mencapai wajahnya sendiri
  const bakar = KURSI.map((k) => (k.siapa < 0 ? 0 : L(f, [PADAM_FOTO[k.siapa], PADAM_FOTO[k.siapa] + 34], [0, 1])));
  const hangus = KURSI.reduce((n, k, i) => n + (k.siapa >= 0 ? bakar[i] / 3 : 0), wajah / 3);
  const hadir = KURSI.map((k, i) => (k.siapa === 1 ? duduk : 1) * (1 - bakar[i]));
  const tawa = KURSI.map((_, i) => 7 * Math.sin(hidup / (5 + i * 0.6) + i * 1.9));
  const dekat = L(f, [3830, 3992], [0, 1], HALUS);
  const z = campur(L(hidup, [MULAI_MEJA, BEKU], [1.12, 1], HALUS), 2.1, dekat);
  const cx = campur(540 + 26 * Math.sin(hidup / 40), 540, dekat);
  const cy = campur(800, 725, dekat);
  const lebar = campur(1080, 880, foto);
  const tinggi = campur(1920, 900, foto);
  const skala = campur(1, 0.815, foto) * z;
  const bingkai = hangus > 0 ? 0 : 22 * foto;
  const tepi = hangus > 0 ? tepiTerbakar(lebar, tinggi, 78 * hangus, f) : "";
  return (
    <div style={{ ...PENUH, opacity: L(f, [MULAI_MEJA, MULAI_MEJA + 14], [0, 1]) * L(f, [3972, 3993], [1, 0]) }}>
      <div
        style={{
          position: "absolute",
          left: 540 - lebar / 2,
          top: campur(960, 770, foto) - tinggi / 2,
          width: lebar,
          height: tinggi,
          transform: `rotate(${-2.5 * foto}deg)`,
          boxShadow: bingkai > 0 ? `0 0 0 ${bingkai}px ${W.terang}` : undefined,
        }}
      >
        <svg width={lebar} height={tinggi} style={{ position: "absolute", left: 0, top: 0, overflow: "hidden" }}>
          <defs>
            <radialGradient id="ruang-hangat" gradientUnits="userSpaceOnUse" cx={540} cy={560} r={900}>
              <stop offset="0%" stopColor="#FFE2A8" />
              <stop offset="45%" stopColor="#F2A94A" />
              <stop offset="100%" stopColor="#8A4711" />
            </radialGradient>
          </defs>
          <g transform={`translate(${lebar / 2} ${tinggi / 2}) scale(${skala}) translate(${-cx} ${-cy})`}>
            <rect x={-800} y={-900} width={2700} height={2080} fill="url(#ruang-hangat)" />
            <rect x={-800} y={1176} width={2700} height={1700} fill="#6E380D" />
            <g transform={`rotate(${5 * Math.sin(hidup / 21)} 540 -300)`}>
              <path d="M540 -900V400" stroke="#4A2508" strokeWidth={6} />
              <circle cx={540} cy={470} r={170} fill="#FFF3D6" opacity={0.35} />
              <path d="M440 476Q452 394 540 394T640 476Z" fill="#4A2508" />
            </g>
            {/* anaknya berlari masuk, lalu duduk */}
            {duduk < 1 ? (
              <Sosok
                x={campur(-80, 830, lari)}
                y={1090 - 26 * Math.abs(Math.sin(f / 3.4))}
                tinggi={410}
                pose="berdiri"
                warna="#3A1D06"
                tunduk={-8}
                opacity={1 - duduk}
              />
            ) : null}
            <Meja hadir={hadir} kayu="#4A2508" kursi="#8F5218" orang="#2E1604" piring="#FFF6E4" gerak={tawa} />
            {KURSI.map((k, i) => (
              <path
                key={k.siapa}
                d={`M${k.x} 868q${(10 * Math.sin(hidup / 9 + i)).toFixed(1)} -24 0 -46t0 -46`}
                fill="none"
                stroke="#FFF6E4"
                strokeWidth={5}
                strokeLinecap="round"
                opacity={0.4 * (1 - foto)}
              />
            ))}
            {KURSI.map((k, i) =>
              k.siapa >= 0 ? (
                <Abu
                  key={`abu-${k.siapa}`}
                  f={f}
                  titik={ABU_ORANG[i]}
                  mode="runtuh"
                  mulai={PADAM_FOTO[k.siapa] - 2}
                  sapuan={14}
                  lama={46}
                  angin={{ x: 120, y: -330 }}
                  ukuran={13}
                  warna={W.aksen}
                  benih={`foto-${i}`}
                />
              ) : null,
            )}
            {wajah > 0 ? (
              <g transform={`translate(540 ${MEJA_Y + 10 - 0.85 * 320}) scale(${wajah})`}>
                <path d="M-44 -46L-12 -62L20 -50L46 -24L38 18L48 44L12 60L-22 50L-50 30L-40 -6Z" fill={W.gelap} stroke={W.aksen} strokeWidth={5} strokeLinejoin="round" />
              </g>
            ) : null}
          </g>
          {/* kehangatannya pelan-pelan hilang */}
          <rect width={lebar} height={tinggi} fill="#0B3A25" opacity={0.72 * hangus} />
          {hangus > 0 ? (
            <>
              <path d={`M-9 -9H${lebar + 9}V${tinggi + 9}H-9Z${tepi}`} fillRule="evenodd" fill={W.gelap} />
              <path d={tepi} fill="none" stroke={W.aksen} strokeWidth={6} opacity={0.85} />
            </>
          ) : null}
        </svg>
      </div>
    </div>
  );
};

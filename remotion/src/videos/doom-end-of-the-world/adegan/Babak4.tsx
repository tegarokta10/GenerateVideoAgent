// Babak 4 "Selamat Tinggal" — adegan 20–25: abu menjadi besi, lempeng mengunci, hening, goodbye, takhta, mainan.
import React from "react";
import { random } from "remotion";
import { Abu } from "../bersama/Abu";
import { Kamera } from "../bersama/Kamera";
import { Sosok } from "../bersama/Sosok";
import { Kanvas, TeksBesar } from "../bersama/Teks";
import { CelahMata, PELAT, Topeng, Tudung, titikTopeng } from "../bersama/Topeng";
import { FONT, HALUS, L, PERGI, TIBA, W, alfa, campur, lebarTeks } from "../gaya";
import { denyut, fk } from "../waktu";
import { Mainan } from "./Babak3A";

type P = { f: number };
const PENUH: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1080, height: 1920 };
const pas = (teks: string, lebar: number) => lebar / lebarTeks(teks, 1);

// ============ 20. Abu menjadi besi ============
const MELAYANG = { x: 540, y: 640, s: 1.05 };
const TITIK_TOPENG = titikTopeng(MELAYANG.x, MELAYANG.y, MELAYANG.s);

export const PadangAbu: React.FC<P> = ({ f }) => {
  const kata = [
    { teks: "END", di: fk(124), y: 560, lebar: 900 },
    { teks: "WORLD", di: fk(127), y: 1040, lebar: 960 },
  ];
  const beku = L(f, [4136, 4164], [0, 1], HALUS);
  return (
    <div
      style={{
        ...PENUH,
        opacity: L(f, [3993, 4026], [0, 1]) * L(f, [4176, 4194], [1, 0]),
        transform: `scale(${L(f, [3993, 4188], [1, 1.08])})`,
        transformOrigin: "540px 760px",
      }}
    >
      <Kanvas>
        {kata.map((k) => (
          <TeksBesar key={k.teks} teks={k.teks} x={540} y={k.y} ukuran={pas(k.teks, k.lebar)} warna="#124029" opacity={0.6 * L(f, [k.di, k.di + 22], [0, 1], TIBA)} />
        ))}
        <path d="M-60 1200Q200 1150 470 1206T900 1190T1160 1210V2000H-60Z" fill="#0A2419" />
        <path d="M-60 1236Q300 1206 560 1236T1160 1228V2000H-60Z" fill="#071A12" stroke={alfa(W.primer, 0.4)} strokeWidth={2} />
        <path d="M-60 1420Q260 1330 640 1410T1160 1380V2000H-60Z" fill="#04110B" />
        <Sosok
          x={540}
          y={1240}
          tinggi={330}
          pose="berdiri"
          warna="#010604"
          garis={alfa(W.terang, 0.4)}
          tunduk={L(f, [4030, 4120], [14, -8], HALUS)}
        />
      </Kanvas>
      <Abu f={f} titik={TITIK_TOPENG} mode="kumpul" mulai={4052} sapuan={30} lama={74} angin={{ x: -360, y: 620 }} ukuran={10} warna="#A9C4B3" benih="besi" />
      <Kanvas>
        <g transform={`translate(${MELAYANG.x} ${MELAYANG.y}) scale(${MELAYANG.s})`}>
          <Topeng opacity={beku} />
        </g>
      </Kanvas>
    </div>
  );
};

// ============ 21. Lempeng mengunci ============
const DEKAT = { x: 540, y: 810, s: 2.05 };
const kunciPelat = (i: number) => 4196 + i * 13;

export const Mengunci: React.FC<P> = ({ f }) => {
  const ended = fk(129);
  const tudung = L(f, [4190, 4232], [0, 1], TIBA);
  // Layar tersentak sedikit setiap lempeng mengunci.
  const sentak = PELAT.reduce((n, _, i) => n + (f >= kunciPelat(i) + 12 ? 9 * Math.exp(-(f - kunciPelat(i) - 12) / 3) : 0), 0);
  return (
    <div style={{ ...PENUH, opacity: L(f, [4184, 4200], [0, 1]), transform: `translateY(${sentak}px)` }}>
      <Kanvas>
        <g transform={`translate(${DEKAT.x} ${DEKAT.y + 900 * (1 - tudung)}) scale(${DEKAT.s})`}>
          <Tudung />
        </g>
        <g transform={`translate(${DEKAT.x} ${DEKAT.y}) scale(${DEKAT.s})`}>
          <Topeng pasang={(i) => L(f, [kunciPelat(i), kunciPelat(i) + 12], [0, 1], PERGI)} />
        </g>
        <TeksBesar teks="ENDED" x={540} y={326} ukuran={pas("ENDED", 450)} opacity={L(f, [ended, ended + 12, 4276, 4292], [0, 1, 1, 0])} />
      </Kanvas>
      <div style={{ ...PENUH, background: "#000000", opacity: L(f, [4282, 4295], [0, 1]) }} />
    </div>
  );
};

// ============ 22. Hening ============
const mata = (f: number) => L(f, [4344, 4347, 4352, 4357, 4363, 4370], [0, 1, 1, 0.12, 0.12, 1]);

/** Hitam total mengikuti hening di lagu, lalu dua celah mata menyala. */
export const Hening: React.FC<P> = ({ f }) => (
  <div style={{ ...PENUH, background: "#000000" }}>
    <Kanvas>
      <g transform={`translate(${DEKAT.x} ${DEKAT.y}) scale(${DEKAT.s})`}>
        <CelahMata nyala={f < 4344 ? 0 : mata(f)} />
      </g>
    </Kanvas>
  </div>
);

// ============ 23. Goodbye dari balik besi ============
export const Goodbye: React.FC<P> = ({ f }) => {
  const bye = fk(133);
  const tulis = L(f, [bye, bye + 58], [0, 1], (t) => 1 - (1 - t) ** 1.3);
  const x = campur(170, 910, tulis);
  const pudar = L(f, [4446, 4486], [0, 1], HALUS);
  const topengTulis = `linear-gradient(90deg, #000 ${x - 60}px, transparent ${x + 20}px)`;
  const topengPudar = `radial-gradient(ellipse ${campur(1000, 90, pudar)}px ${campur(620, 50, pudar)}px at 540px 1030px, #000 40%, transparent 100%)`;
  return (
    <div style={{ ...PENUH, opacity: L(f, [4478, 4490], [1, 0]) }}>
      <div style={{ ...PENUH, background: "#000000" }} />
      <Kanvas>
        <g transform={`translate(${DEKAT.x} ${DEKAT.y}) scale(${DEKAT.s})`}>
          <Topeng opacity={0.2 * L(f, [4377, 4430], [0, 1])} />
          <CelahMata nyala={L(f, [4377, 4450, 4480], [1, 0.75, 0.3])} />
        </g>
      </Kanvas>
      {/* uap napas keluar dari celah topeng */}
      <div style={{ ...PENUH, maskImage: topengPudar, WebkitMaskImage: topengPudar }}>
        <div
          style={{
            ...PENUH,
            opacity: 0.5 * L(f, [bye, bye + 40], [0, 1]),
            background: `radial-gradient(ellipse ${campur(200, 560, tulis)}px 230px at 540px 1030px, ${alfa(W.terang, 0.5)}, transparent 100%)`,
          }}
        />
        <Kanvas style={{ maskImage: topengTulis, WebkitMaskImage: topengTulis }}>
          <text
            x={540}
            y={1100}
            textAnchor="middle"
            fontFamily={FONT.serif}
            fontStyle="italic"
            fontSize={260}
            fill={alfa(W.terang, 0.28)}
            stroke={W.terang}
            strokeWidth={2.5}
          >
            goodbye
          </text>
        </Kanvas>
      </div>
    </div>
  );
};

// ============ 24. Takhta ============
export const naik = (f: number) => L(f, [4714, 4764], [0, 1], HALUS);
const LANTAI = 1290;

/** Kursi takhta bersudut tajam. x = tengah, dasar di LANTAI. */
const Takhta: React.FC<{ x: number; w: number; h: number; redup?: number }> = ({ x, w, h, redup = 1 }) => (
  <g transform={`translate(${x} ${LANTAI})`} opacity={redup}>
    <path
      d={`M${-w / 2} 0V${-h * 0.72}L${-w * 0.34} ${-h * 0.95}L${-w * 0.2} ${-h * 0.8}L0 ${-h}L${w * 0.2} ${-h * 0.8}L${w * 0.34} ${-h * 0.95}L${w / 2} ${-h * 0.72}V0Z`}
      fill="#123527"
      stroke="#2F6B4C"
      strokeWidth={5}
      strokeLinejoin="round"
    />
    <path d={`M${-w * 0.34} ${-h * 0.3}V${-h * 0.7}L0 ${-h * 0.86}L${w * 0.34} ${-h * 0.7}V${-h * 0.3}Z`} fill="#0A2016" />
    <rect x={-w * 0.58} y={-h * 0.34} width={w * 0.17} height={h * 0.34} fill="#1A4734" stroke="#2F6B4C" strokeWidth={4} />
    <rect x={w * 0.41} y={-h * 0.34} width={w * 0.17} height={h * 0.34} fill="#1A4734" stroke="#2F6B4C" strokeWidth={4} />
    <rect x={-w * 0.42} y={-h * 0.28} width={w * 0.84} height={h * 0.28} fill="#173E2D" stroke="#2F6B4C" strokeWidth={4} />
  </g>
);

export const RuangTakhta: React.FC<P> = ({ f }) => (
  <div style={{ ...PENUH, opacity: L(f, [4488, 4506], [0, 1]), transform: `translateY(${1700 * naik(f)}px)` }}>
    <Kamera
      f={f}
      easing={(t) => 1 - (1 - t) ** 2}
      kunci={[
        { f: 4488, x: 540, y: 800, z: 2.5 },
        { f: 4520, x: 540, y: 810, z: 2.3 },
        { f: 4764, x: 540, y: 900, z: 0.4 },
      ]}
    >
      <Kanvas>
        {/* pilar berderet tanpa akhir: dunia baru yang megah dan kosong */}
        {Array.from({ length: 14 }, (_, i) => {
          const s = i % 2 ? 1 : -1;
          const n = Math.floor(i / 2);
          const x = 540 + s * (640 + n * 330);
          return (
            <g key={i} opacity={0.95 - n * 0.11}>
              <rect x={x - 62} y={-1300} width={124} height={LANTAI + 1300} fill="#0D2B1E" stroke="#1C5A3C" strokeWidth={4} />
              <rect x={x - 86} y={LANTAI - 46} width={172} height={46} fill="#143C2A" />
              <path d={`M${x - 26} -1300V${LANTAI - 60}M${x + 26} -1300V${LANTAI - 60}`} stroke="#1C5A3C" strokeWidth={5} opacity={0.6} />
            </g>
          );
        })}
        <path d={`M300 -1400H780L1250 ${LANTAI}H-170Z`} fill={W.primer} opacity={0.12} />
        <rect x={-2600} y={LANTAI} width={6280} height={1800} fill="#061A11" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={-120 - i * 130} y={LANTAI + i * 44} width={1320 + i * 260} height={44} fill={["#1A4734", "#143A2A", "#0F2D20"][i]} stroke="#2F6B4C" strokeWidth={3} />
        ))}
        {/* dua takhta kosong: istri dan anaknya */}
        <Takhta x={110} w={250} h={520} redup={L(f, [4560, 4610], [0.2, 1])} />
        <Takhta x={950} w={180} h={340} redup={L(f, [4590, 4640], [0.2, 1])} />
        <Takhta x={540} w={420} h={860} />
        {/* ia duduk: jubah, zirah, topeng */}
        <path d="M418 860Q540 800 662 860L716 1290H364Z" fill="#14603A" stroke="#1FA35C" strokeWidth={4} />
        <path d="M470 880H610L632 1120H448Z" fill="#4E6A5B" stroke="#0B2018" strokeWidth={5} />
        <path d="M540 880V1120M459 1000H621" stroke="#0B2018" strokeWidth={5} />
        <path d="M448 1120H632L646 1290H560L540 1180L520 1290H434Z" fill="#3F594B" stroke="#0B2018" strokeWidth={5} />
        {[-1, 1].map((s) => (
          <path key={s} d={`M${540 + s * 74} 890L${540 + s * 132} 930L${540 + s * 178} 1050L${540 + s * 196} 1006L${540 + s * 152} 876L${540 + s * 92} 852Z`} fill="#557263" stroke="#0B2018" strokeWidth={5} />
        ))}
        <g transform="translate(540 748) scale(.5)">
          <Tudung />
          <Topeng mata={0.75 + 0.25 * denyut(f)} />
        </g>
      </Kanvas>
    </Kamera>
  </div>
);

// ============ 25. Mainan di tangan besi ============
const KALIMAT = ["He didn't want", "to end the world.", "His already had."];
const JARI = [
  { x: -118, h: 150, r: -13 },
  { x: -44, h: 186, r: -4 },
  { x: 34, h: 180, r: 5 },
  { x: 106, h: 140, r: 14 },
];

/** ajakan = versi 70 detik: kredit diganti ajakan menonton versi penuh. */
export const Penutup: React.FC<P & { ajakan?: boolean; akhir?: number }> = ({ f, ajakan = false, akhir = 5025 }) => {
  const teks = L(f, [4932, 4944], [1, 0]);
  const kredit = L(f, [4946, 4960, akhir - 25, akhir - 13], [0, 1, 1, 0]);
  const genggam = L(f, [4760, 4840], [0, 1], HALUS);
  return (
    <div style={{ ...PENUH, transform: `translateY(${-1700 * (1 - naik(f))}px)` }}>
      <Kanvas>
        <defs>
          <radialGradient id="sisa-hangat">
            <stop offset="0%" stopColor={W.keluarga} stopOpacity={0.5} />
            <stop offset="100%" stopColor={W.keluarga} stopOpacity={0} />
          </radialGradient>
        </defs>
        {Array.from({ length: 70 }, (_, i) => (
          <circle key={i} cx={1080 * random(`akhir-x${i}`)} cy={200 + 1300 * random(`akhir-y${i}`)} r={1.2 + 1.8 * random(`akhir-r${i}`)} fill={W.terang} opacity={0.2 + 0.15 * Math.sin(f / 17 + i)} />
        ))}
        <circle cx={540} cy={470} r={330 + 14 * denyut(f)} fill="url(#sisa-hangat)" />
        {/* tangan besi menggenggam pelan satu-satunya benda berwarna hangat */}
        <g transform="translate(540 600)">
          <path d="M-96 190L-70 60H70L96 190L120 330H-120Z" fill="#3F594B" stroke="#0B2018" strokeWidth={6} />
          <path d="M-166 -10L-150 84L-78 128H78L150 84L156 -6L120 -44H-130Z" fill="#557263" stroke="#0B2018" strokeWidth={6} strokeLinejoin="round" />
          {JARI.map((j) => (
            <g key={j.x} transform={`translate(${j.x} -36) rotate(${j.r * (1 - 0.6 * genggam)}) scale(1 ${1 - 0.3 * genggam})`}>
              {[0, 1, 2].map((r) => (
                <path key={r} d={`M${-30 + r * 3} ${-r * j.h * 0.34}V${-(r + 1) * j.h * 0.34 + 5}H${30 - r * 3}V${-r * j.h * 0.34}Z`} fill={["#6B8A79", "#86A593", "#A9C4B3"][r]} stroke="#0B2018" strokeWidth={5} strokeLinejoin="round" />
              ))}
            </g>
          ))}
          <g transform={`translate(0 -30) rotate(${-5 + 3 * Math.sin(f / 30)}) scale(1.75)`}>
            <Mainan />
          </g>
          <path d="M-166 -6L-222 -62L-190 -104L-128 -52L-100 10Z" fill="#86A593" stroke="#0B2018" strokeWidth={6} strokeLinejoin="round" transform={`rotate(${14 * genggam} -150 0)`} />
        </g>
        <path d="M-40 780H1120V2000H-40Z" fill={W.gelap} opacity={0.55} />
        <g opacity={teks} textAnchor="middle" fill={W.terang} fontFamily={FONT.serif} fontStyle="italic">
          {KALIMAT.map((b, i) => {
            const di = i === 2 ? 4862 : 4796 + i * 18;
            const p = L(f, [di, di + 24], [0, 1], TIBA);
            return (
              <text key={b} x={540} y={940 + i * 108 + (i === 2 ? 34 : 0) + 18 * (1 - p)} fontSize={i === 2 ? 120 : 96} opacity={p * (i === 2 ? 1 : 0.8)}>
                {b}
              </text>
            );
          })}
        </g>
        {ajakan ? (
          <g opacity={kredit} textAnchor="middle" fill={W.terang}>
            <text x={540} y={930} fontFamily={FONT.serif} fontStyle="italic" fontSize={84}>
              Full version on Instagram
            </text>
            <text x={540} y={1044} fontFamily={FONT.isi} fontWeight={700} fontSize={100} fill={W.aksen}>
              @tegar.ov
            </text>
            <text x={540} y={1112} fontFamily={FONT.mono} fontSize={38}>
              Stay tuned.
            </text>
            <g fontFamily={FONT.isi} fontWeight={500} fontSize={32} opacity={0.7}>
              <text x={540} y={1216}>The End Of The World, SIENNA SPIRO</text>
              <text x={540} y={1262}>Lyric motion by TV. Tegar Virdan</text>
              <text x={540} y={1308}>Fan-made. Not affiliated with any studio.</text>
            </g>
          </g>
        ) : (
        <g opacity={kredit} textAnchor="middle" fill={W.terang}>
          <text x={540} y={920} fontFamily={FONT.serif} fontStyle="italic" fontSize={72}>
            The End Of The World
          </text>
          <text x={540} y={982} fontFamily={FONT.isi} fontWeight={700} fontSize={44}>
            SIENNA SPIRO
          </text>
          <text x={540} y={1092} fontFamily={FONT.mono} fontSize={30} opacity={0.75}>
            lyric motion by
          </text>
          <text x={540} y={1146} fontFamily={FONT.isi} fontWeight={700} fontSize={48}>
            TV. Tegar Virdan
          </text>
          <text x={540} y={1194} fontFamily={FONT.mono} fontSize={32} opacity={0.75}>
            @tegar.ov
          </text>
          <text x={540} y={1300} fontFamily={FONT.isi} fontWeight={500} fontSize={32} opacity={0.7}>
            Fan-made. Not affiliated with any studio.
          </text>
        </g>
        )}
      </Kanvas>
      <div style={{ ...PENUH, height: 2000, background: "#000000", opacity: L(f, [akhir - 25, akhir - 2], [0, 1]) }} />
    </div>
  );
};

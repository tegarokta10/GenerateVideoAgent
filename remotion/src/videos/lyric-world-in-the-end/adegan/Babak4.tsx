// Babak 4 "Selamat Tinggal" — adegan 20–25: padang abu, rumah gelap, hening, goodbye, lilin, rasi penutup.
import React from "react";
import { random } from "remotion";
import { Abu, topengSapu } from "../bersama/Abu";
import { KURSI, MEJA_Y, Meja } from "../bersama/Meja";
import { Rumah } from "../bersama/Rumah";
import { Sosok } from "../bersama/Sosok";
import { Kanvas, TeksBesar } from "../bersama/Teks";
import { KAKI, RASI } from "../bersama/tata";
import { FONT, HALUS, L, PERGI, TIBA, W, alfa, campur, hurufTerpisah, lebarTeks, type Titik } from "../gaya";
import { KETUK, denyut, fk } from "../waktu";
import { Lanskap } from "./Babak1A";
import { Burung, GARIS_RASI } from "./Babak1B";
import { Mainan } from "./Babak3A";

type P = { f: number };
const PENUH: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1080, height: 1920 };
const pas = (teks: string, lebar: number) => lebar / lebarTeks(teks, 1);

/** Cahaya keluarga yang digambar di dalam adegan (ikut kameranya). */
const Nyala: React.FC<{ x: number; y: number; r?: number; opacity?: number; id: string }> = ({ x, y, r = 8.5, opacity = 1, id }) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} opacity={opacity}>
    <defs>
      <radialGradient id={id}>
        <stop offset="0%" stopColor={W.keluarga} stopOpacity={0.75} />
        <stop offset="35%" stopColor={W.keluarga} stopOpacity={0.24} />
        <stop offset="100%" stopColor={W.keluarga} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle r={r * 8} fill={`url(#${id})`} />
    <circle r={r} fill="#FFF1D6" />
  </g>
);

// ============ 20. Padang abu ============
const BUNGSU = { x: 622, y: 1232, tinggi: 240 };
const LEPAS = 4112;
const ABU_BUNGSU: Titik[] = Array.from({ length: 420 }, (_, i) => {
  const b = random(`bungsu-${i}`);
  const lebar = b > 0.86 ? 0.055 : b > 0.45 ? 0.13 : 0.085;
  return {
    x: BUNGSU.x + (random(`bungsu-x${i}`) * 2 - 1) * lebar * BUNGSU.tinggi,
    y: BUNGSU.y - b * 0.99 * BUNGSU.tinggi,
  };
});

export const PadangAbu: React.FC<P> = ({ f }) => {
  const kata = [
    { teks: "END", di: fk(124), y: 560 },
    { teks: "OF THE", di: fk(125), y: 780 },
    { teks: "WORLD", di: fk(127), y: 1050 },
  ];
  const ukuran = [pas("END", 620), pas("OF THE", 560), pas("WORLD", 900)];
  const s = L(f, [3993, 4188], [1, 1.07]);
  return (
    <div
      style={{
        ...PENUH,
        opacity: L(f, [3993, 4026], [0, 1]) * L(f, [4176, 4194], [1, 0]),
        transform: `scale(${s})`,
        transformOrigin: "556px 1060px",
      }}
    >
      <Kanvas>
        {kata.map((k, i) => (
          <TeksBesar key={k.teks} teks={k.teks} x={540} y={k.y} ukuran={ukuran[i]} warna="#1C5A3C" opacity={0.62 * L(f, [k.di, k.di + 22], [0, 1], TIBA)} />
        ))}
        <path d="M-60 1200Q200 1150 470 1206T900 1190T1160 1210V2000H-60Z" fill="#0A2419" />
        <path d="M-60 1236Q300 1206 560 1236T1160 1228V2000H-60Z" fill="#071A12" stroke={alfa(W.primer, 0.4)} strokeWidth={2} />
        <path d="M-60 1420Q260 1330 640 1410T1160 1380V2000H-60Z" fill="#04110B" />
        <Sosok
          x={480}
          y={1236}
          tinggi={420}
          pose="berdiri"
          warna="#010604"
          garis={alfa(W.terang, 0.35)}
          tunduk={L(f, [4040, 4100, 4150, 4186], [0, 9, 9, 17], HALUS)}
        />
      </Kanvas>
      {f < LEPAS + 40 ? (
        <Kanvas style={f >= LEPAS ? topengSapu(f, "runtuh", LEPAS, 34, 556, 664) : undefined}>
          <Sosok {...BUNGSU} pose="berdiri" warna="#010604" garis={alfa(W.keluarga, 0.6)} tunduk={-7} lambai={{ sisi: -1, ujung: "L-19 -1" }} />
        </Kanvas>
      ) : null}
      <Abu f={f} titik={ABU_BUNGSU} mode="runtuh" mulai={LEPAS} sapuan={34} lama={34} angin={{ x: 320, y: -190 }} ukuran={8} warna="#CFEFC0" benih="bungsu" />
    </div>
  );
};

// ============ 21. Rumah gelap ============
const ENDED = hurufTerpisah("ENDED", 540, pas("ENDED", 640));

export const RumahGelap: React.FC<P> = ({ f }) => {
  const ended = fk(129);
  const kedip = 0.6 + 0.4 * Math.sin(f * 1.1);
  const akhir = L(f, [ended - 6, ended + 12], [1, 0]) * (f > ended - 6 ? kedip : 1);
  return (
    <div style={{ ...PENUH, opacity: L(f, [4184, 4204], [0, 1]) }}>
      <Lanskap terang={false} nyala={[0, 0, 0, akhir]} />
      <Kanvas>
        {ENDED.map((h, i) => {
          const p = L(f, [ended + i * 2, ended + 14 + i * 2], [0, 1], TIBA);
          const mulai = ended + 22 + [2, 0, 4, 1, 3][i] * 9;
          const q = L(f, [mulai, mulai + 34], [0, 1], PERGI);
          return (
            <g key={i} transform={`translate(${h.x + (i - 2) * 16 * q} ${560 + 800 * q}) rotate(${(i % 2 ? 46 : -38) * q})`} opacity={p * (1 - L(q, [0.8, 1], [0, 1]))}>
              <TeksBesar teks={h.huruf} x={0} y={0} ukuran={pas("ENDED", 640)} />
            </g>
          );
        })}
      </Kanvas>
    </div>
  );
};

// ============ 22. Hening ============
const TITIK = { x: 190, y: 880 };

/** Menutup semua lapisan. Hanya satu titik yang berkedip, mengikuti hening di lagu. */
export const Hening: React.FC<P> = ({ f }) => {
  const kedip = L(f, [4344, 4347, 4352, 4357, 4363, 4368], [0, 1, 1, 0.15, 0.15, 1]);
  const pindah = L(f, [4362, 4377], [0, 1], HALUS);
  return (
    <div style={{ ...PENUH, background: "#000000" }}>
      <Kanvas>
        {f >= 4344 ? <Nyala id="titik-hening" x={campur(540, TITIK.x, pindah)} y={TITIK.y} r={7 + 3 * pindah} opacity={kedip} /> : null}
      </Kanvas>
    </div>
  );
};

// ============ 23. Goodbye di kaca ============
export const Goodbye: React.FC<P> = ({ f }) => {
  const bye = fk(133);
  const tulis = L(f, [bye, bye + 58], [0, 1], (t) => 1 - (1 - t) ** 1.3);
  const x = campur(TITIK.x, 900, tulis);
  const pudar = L(f, [4446, 4486], [0, 1], HALUS);
  const topengTulis = `linear-gradient(90deg, #000 ${x - 60}px, transparent ${x + 20}px)`;
  const topengPudar = `radial-gradient(ellipse ${campur(1000, 90, pudar)}px ${campur(620, 50, pudar)}px at 540px 860px, #000 40%, transparent 100%)`;
  return (
    <div style={{ ...PENUH, transform: `scale(${L(f, [4377, 4488], [1, 1.02])})`, opacity: L(f, [4478, 4490], [1, 0]) }}>
      <div style={{ ...PENUH, background: "#000000", opacity: L(f, [4377, 4420], [1, 0]) }} />
      <div style={{ ...PENUH, maskImage: topengPudar, WebkitMaskImage: topengPudar }}>
        {/* embun napas */}
        <div
          style={{
            ...PENUH,
            opacity: 0.34 * L(f, [bye, bye + 40], [0, 1]),
            background: `radial-gradient(ellipse 520px 260px at 540px 850px, ${alfa(W.terang, 0.55)}, transparent 100%)`,
          }}
        />
        <Kanvas style={{ maskImage: topengTulis, WebkitMaskImage: topengTulis }}>
          <text
            x={540}
            y={920}
            textAnchor="middle"
            fontFamily={FONT.serif}
            fontStyle="italic"
            fontSize={260}
            fill={alfa(W.terang, 0.22)}
            stroke={W.terang}
            strokeWidth={2.5}
          >
            goodbye
          </text>
        </Kanvas>
      </div>
      <Kanvas>
        <Nyala id="pena" x={x} y={TITIK.y + 34 * Math.sin(tulis * 22)} r={10} opacity={L(f, [4436, 4462], [1, 0])} />
      </Kanvas>
    </div>
  );
};

// ============ 24. Lilin ============
const LILIN = { x: 440, y: MEJA_Y - 96 };
/** Cahaya yang turun ke kursinya, berjeda satu ketukan. Urutan: Ibu, Ayah, Adik, Si Bungsu. */
const PULANG = [1, 0, 2, 3].map((siapa, i) => {
  const k = KURSI.find((o) => o.siapa === siapa)!;
  return { siapa, x: k.x, y: MEJA_Y - k.tinggi * 0.72, di: Math.round(4532 + i * KETUK) };
});
export const naikAtap = (f: number) => L(f, [4714, 4764], [0, 1], HALUS);

export const Lilin: React.FC<P> = ({ f }) => {
  const api = L(f, [4498, 4514], [0, 1], TIBA) * (0.92 + 0.08 * Math.sin(f / 2.7) * Math.sin(f / 5.3));
  const hangat = api * (0.6 + 0.1 * PULANG.filter((p) => f > p.di + 30).length);
  const putar = L(f, [4488, 4752], [-9, 9]);
  const layang = (i: number) => ({ x: 14 * Math.sin(f / 31 + i * 2), y: 18 * Math.sin(f / 37 + i) });
  const ada = (a: number) => 0.6 * L(f, [a, a + 40], [0, 1]);
  return (
    <div style={{ ...PENUH, perspective: 1700, perspectiveOrigin: "540px 800px", transform: `translateY(${1700 * naikAtap(f)}px)`, opacity: L(f, [4488, 4506], [0, 1]) }}>
      <div
        style={{
          ...PENUH,
          transformOrigin: "540px 850px",
          transform: `scale(${L(f, [4488, 4720], [1.16, 0.98], HALUS)}) rotateY(${putar}deg)`,
        }}
      >
        <div
          style={{
            ...PENUH,
            left: -300,
            width: 1680,
            opacity: hangat,
            background: `radial-gradient(circle at ${LILIN.x + 300}px ${LILIN.y}px, ${alfa(W.keluarga, 0.42)}, ${alfa(W.keluarga, 0.12)} 380px, transparent 780px)`,
          }}
        />
        <Kanvas>
          {/* kenangan kecil dari adegan-adegan lama */}
          <Burung x={215 + layang(0).x} y={420 + layang(0).y} s={0.85} sayap={0.45 + 0.35 * Math.sin(f / 13)} putar={-8} opacity={ada(4590)} />
          <g transform={`translate(${845 + layang(1).x} ${400 + layang(1).y}) rotate(6)`} opacity={ada(4612)}>
            <rect x={-165} y={-42} width={330} height={84} rx={30} fill="#17382A" stroke={alfa(W.terang, 0.3)} strokeWidth={2} />
            <text y={12} textAnchor="middle" fontFamily={FONT.isi} fontWeight={500} fontSize={32} fill={W.terang}>
              Have you eaten yet?
            </text>
          </g>
          <g transform={`translate(${540 + layang(2).x} ${330 + layang(2).y}) rotate(${8 * Math.sin(f / 40)})`} opacity={ada(4634)}>
            <Mainan />
          </g>
          <g>
            <Meja hadir={[0, 0, 1, 0, 0]} kayu="#1F4A34" kursi="#4B7A60" orang="#020A06" piring="#DCE9D8" tunduk={L(f, [4488, 4620, 4700], [13, 10, -4], HALUS)} />
          </g>
          {/* lilin */}
          <rect x={LILIN.x - 13} y={LILIN.y + 16} width={26} height={80} rx={6} fill={W.terang} />
          <path d={`M${LILIN.x} ${LILIN.y + 16}v-14`} stroke={W.gelap} strokeWidth={4} />
          <g transform={`translate(${LILIN.x} ${LILIN.y + 6}) scale(${api.toFixed(3)}) rotate(${(4 * Math.sin(f / 6)).toFixed(2)})`}>
            <path d="M0 -62C22 -30 20 0 0 2C-20 0 -22 -30 0 -62Z" fill={W.keluarga} />
            <path d="M0 -36C10 -18 9 -2 0 -1C-9 -2 -10 -18 0 -36Z" fill="#FFF6E4" />
          </g>
          {PULANG.map((p, i) => {
            const t = L(f, [p.di, p.di + 52], [0, 1], TIBA);
            if (t <= 0) return null;
            const busur = Math.sin(Math.PI * t) * (i % 2 ? 90 : -90);
            return (
              <Nyala
                key={p.siapa}
                id={`pulang-${p.siapa}`}
                x={p.x + busur + 5 * Math.sin(f / 19 + i * 2)}
                y={campur(-80, p.y, t) + 8 * Math.sin(f / 16 + i)}
                r={p.siapa > 1 ? 11 : 14}
                opacity={Math.min(1, t * 2) * (0.82 + 0.18 * denyut(f))}
              />
            );
          })}
        </Kanvas>
      </div>
    </div>
  );
};

// ============ 25. Rasi penutup ============
const PESAN = ["If they're still", "one call away,", "call them tonight."];
const SKALA_RASI = 0.62;

export const Penutup: React.FC<P> = ({ f }) => {
  const teks = L(f, [4932, 4944], [1, 0]);
  const kredit = L(f, [4946, 4960, 5000, 5012], [0, 1, 1, 0]);
  return (
    <div style={{ ...PENUH, transform: `translateY(${-1700 * (1 - naikAtap(f))}px)` }}>
      <Kanvas>
        {Array.from({ length: 110 }, (_, i) => (
          <circle
            key={i}
            cx={1080 * random(`tutup-x${i}`)}
            cy={160 + 1020 * random(`tutup-y${i}`)}
            r={1.4 + 2 * random(`tutup-r${i}`)}
            fill={W.terang}
            opacity={0.3 + 0.22 * Math.sin(f / (15 + (i % 7) * 3) + i)}
          />
        ))}
        <g transform={`translate(${540 - 530 * SKALA_RASI} ${660 - KAKI * SKALA_RASI}) scale(${SKALA_RASI})`}>
          {GARIS_RASI.map((g, i) => {
            const p = L(f, [4752 + g.urut * 7, 4772 + g.urut * 7], [0, 1], HALUS);
            return (
              <g key={i}>
                {p > 0 ? (
                  <line x1={g.a.x} y1={g.a.y} x2={campur(g.a.x, g.b.x, p)} y2={campur(g.a.y, g.b.y, p)} stroke={W.terang} strokeWidth={4} opacity={0.5} />
                ) : null}
                <circle cx={g.b.x} cy={g.b.y} r={6} fill={W.terang} opacity={0.8} />
              </g>
            );
          })}
          {RASI.map((o, i) =>
            o.siapa < 0 ? (
              <circle key={o.siapa} cx={o.x} cy={KAKI - o.tinggi} r={17} fill={W.terang} />
            ) : (
              <Nyala key={o.siapa} id={`bintang-${o.siapa}`} x={o.x} y={KAKI - o.tinggi} r={17 + 2 * Math.sin(f / 12 + i)} />
            ),
          )}
        </g>
        {/* rumah dari jauh: satu jendela menyala */}
        <path d="M-40 1216Q280 1176 540 1212T1120 1196V2000H-40Z" fill="#071D13" stroke={alfa(W.primer, 0.4)} strokeWidth={2} />
        <path d="M-40 1400Q300 1330 620 1392T1120 1370V2000H-40Z" fill="#04110B" />
        <Rumah x={540} y={1214} skala={0.44} nyala={[0, 0, 0.94 + 0.06 * Math.sin(f / 9), 0]} badan="#0A2519" garis={alfa(W.primer, 0.5)} />
        <g opacity={teks}>
          {PESAN.map((b, i) => {
            const p = L(f, [4800 + i * 20, 4824 + i * 20], [0, 1], TIBA);
            return (
              <text
                key={b}
                x={540}
                y={790 + i * 102 + 18 * (1 - p)}
                textAnchor="middle"
                fontFamily={FONT.serif}
                fontStyle="italic"
                fontSize={i === 2 ? 104 : 92}
                fill={W.terang}
                opacity={p * (i === 2 ? 1 : 0.85)}
              >
                {b}
              </text>
            );
          })}
        </g>
        <g opacity={kredit} textAnchor="middle" fill={W.terang}>
          <text x={540} y={790} fontFamily={FONT.serif} fontStyle="italic" fontSize={72}>
            The End Of The World
          </text>
          <text x={540} y={852} fontFamily={FONT.isi} fontWeight={700} fontSize={44}>
            SIENNA SPIRO
          </text>
          <text x={540} y={962} fontFamily={FONT.mono} fontSize={30} opacity={0.75}>
            lyric motion by
          </text>
          <text x={540} y={1016} fontFamily={FONT.isi} fontWeight={700} fontSize={48}>
            TV. Tegar Virdan
          </text>
          <text x={540} y={1064} fontFamily={FONT.mono} fontSize={32} opacity={0.75}>
            @tegar.ov
          </text>
        </g>
      </Kanvas>
      <div style={{ ...PENUH, height: 2000, background: "#000000", opacity: L(f, [5000, 5023], [0, 1]) }} />
    </div>
  );
};

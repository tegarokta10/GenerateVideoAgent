// Babak 2 "Ternyata" — adegan 10–13: pagi, meja lima kursi, pesan tak terkirim, kota yang terus berjalan.
import React from "react";
import { random } from "remotion";
import { Kamera } from "../bersama/Kamera";
import { MEJA_Y, Meja, PONSEL } from "../bersama/Meja";
import { Sosok } from "../bersama/Sosok";
import { Kanvas, TeksBesar } from "../bersama/Teks";
import { FONT, HALUS, L, TIBA, W, alfa, campur, hurufTerpisah, lebarTeks } from "../gaya";
import { denyut, fk } from "../waktu";
import { Mainan } from "./Babak3A";

type P = { f: number };
const PENUH: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1080, height: 1920 };
const TUA = "#0B2A1C";
/** Ukuran font supaya teks tepat selebar `lebar`. */
const pas = (teks: string, lebar: number) => lebar / lebarTeks(teks, 1);

// ============ 10. Bangun ============
const MORNING = hurufTerpisah("MORNING", 540, pas("MORNING", 880));

export const Pagi: React.FC<P> = ({ f }) => {
  const [woke, morning] = [fk(59), fk(63)];
  const tirai = L(f, [morning - 10, morning + 60], [0, 1], HALUS);
  const dering = f >= woke - 24 && f < woke + 14 ? 5 * Math.sin(f * 2.1) : 0;
  const ayun = 7 * Math.sin(f / 23);
  const lebarTirai = campur(292, 96, tirai);
  const napas = 1 + 0.007 * Math.sin(f / 15);
  return (
    <div style={{ ...PENUH, opacity: L(f, [1878, 1900], [0, 1]) }}>
      <Kamera
        f={f}
        kunci={[
          { f: 1878, x: 540, y: 960, z: 1 },
          { f: 2036, x: 540, y: 960, z: 1 },
          { f: 2104, x: 540, y: 930, z: 0.42 },
        ]}
      >
        <Kanvas>
          <rect x={-200} y={1150} width={1480} height={1000} fill="#8FA992" />
          {/* jendela: satu-satunya sumber cahaya */}
          <rect x={246} y={520} width={588} height={560} fill="#F3FAEE" />
          <path d="M246 1080V980Q330 940 410 972T590 950T760 965T834 940V1080Z" fill="#CFE0CC" />
          <path d="M540 520V1080M246 800H834" stroke="#7F9B85" strokeWidth={12} />
          <rect x={246} y={520} width={588} height={560} fill="none" stroke="#6E8B75" strokeWidth={18} />
          {[-1, 1].map((s) => {
            const luar = 540 + s * 330;
            const dalam = luar - s * lebarTirai;
            return (
              <path
                key={s}
                d={`M${luar} 492H${dalam}Q${dalam + s * 26 + ayun} 800 ${dalam + ayun * 2} 1120H${luar}Z`}
                fill="#9DB8A0"
                stroke="#86A38B"
                strokeWidth={3}
              />
            );
          })}
          <rect x={190} y={478} width={700} height={16} rx={8} fill="#5E7B66" />
          {/* garis cahaya menyusuri lantai */}
          <path
            d={`M${540 - 300 * tirai} 1150H${540 + 300 * tirai}L${540 + 620 * tirai + 60} 2000H${540 - 620 * tirai + 60}Z`}
            fill="#F3FAEE"
            opacity={0.5}
          />
          {MORNING.map((h, i) => {
            const p = L(f, [morning + i * 3, morning + 18 + i * 3], [0, 1], TIBA);
            return <TeksBesar key={i} teks={h.huruf} x={h.x} y={446 + 40 * (1 - p)} ukuran={pas("MORNING", 880)} warna={TUA} opacity={p} />;
          })}
          {/* tempat tidur */}
          <rect x={-80} y={1130} width={1240} height={150} rx={40} fill="#5F7F69" />
          <rect x={-80} y={1118} width={1240} height={54} rx={27} fill="#E3EDDF" />
          <rect x={-80} y={1256} width={1240} height={50} fill="#2F4D3C" />
          <g transform={`translate(0 ${1150 * (1 - napas)}) scale(1 ${napas})`}>
            <Sosok x={540} y={1150} tinggi={470} pose="duduk" warna="#0A2016" tunduk={L(f, [woke, woke + 40], [14, 5], HALUS)} />
            {/* perban menutupi kepalanya, ujungnya terurai */}
            <g
              transform={`translate(540 1150) scale(4.7) rotate(${L(f, [woke, woke + 40], [14, 5], HALUS)} 0 -72)`}
              fill="none"
              stroke="#E9F1E5"
              strokeLinecap="round"
            >
              <path d="M-9 -97Q1 -93 10 -97M-12.5 -91Q0 -86 12.5 -92M-13 -85Q0 -79 13 -86M-11.5 -79Q0 -73 11.5 -80" strokeWidth={4.4} />
              <path d="M-12 -94L12 -84M-12.5 -82L11 -94" strokeWidth={1} stroke="#A9BFAC" />
              <path d={`M12 -84Q${22 + 2 * Math.sin(f / 14)} -80 ${19 + 3 * Math.sin(f / 17)} -62T${24 + 4 * Math.sin(f / 15)} ${-62 + 34 * L(f, [morning, morning + 80], [0, 1], HALUS)}`} strokeWidth={3.4} />
            </g>
          </g>
          {/* jam alarm */}
          <g transform={`translate(905 1058) rotate(${dering})`}>
            <rect x={-116} y={-58} width={232} height={116} rx={24} fill={TUA} />
            <text y={25} textAnchor="middle" fontFamily={FONT.mono} fontSize={68} fill={f >= woke - 24 ? W.aksen : W.terang}>
              {f >= woke - 24 ? "06:00" : "05:59"}
            </text>
          </g>
          {/* dinding dan kusen pintu, baru terlihat saat kamera mundur */}
          <path d="M-3000 -3000H4080V5000H-3000ZM-120 -160V2200H1200V-160Z" fillRule="evenodd" fill={W.pagi} />
          <path d="M-120 2200V-160H1200V2200" fill="none" stroke="#5E7B66" strokeWidth={46} />
        </Kanvas>
      </Kamera>
    </div>
  );
};

// ============ 11. Meja untuk tiga orang ============
const HARI = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const RuangMakan: React.FC<{ hari: number; tunduk: number }> = ({ hari, tunduk }) => {
  const geser = hari * 34 - 60; // hanya bayangan jendela yang berbeda tiap hari
  return (
    <>
      <rect x={-600} y={-600} width={2280} height={1780} fill="#C6D8C4" />
      <rect x={-600} y={1176} width={2280} height={1600} fill="#8FA992" />
      <path d={`M${150 + geser} 470H${400 + geser}L${470 + geser} 860H${190 + geser}Z`} fill="#F6FBF2" opacity={0.75} />
      <path d={`M${275 + geser} 470L${330 + geser} 860M${166 + geser} 640H${432 + geser}`} stroke="#C6D8C4" strokeWidth={12} />
      <path d="M540 -600V430" stroke={TUA} strokeWidth={6} />
      <path d="M440 506Q452 424 540 424T640 506Z" fill={TUA} />
      <Meja hadir={[0, 1, 0]} tunduk={tunduk} />
      <g transform={`translate(735 ${MEJA_Y - 18}) scale(.62)`}>
        <Mainan />
      </g>
    </>
  );
};

export const MejaKosong: React.FC<P> = ({ f }) => {
  const same = fk(70);
  // Kamera: satu piring → tiga kursi → masuk ke ponsel.
  const mundur = L(f, [2112, 2162], [0, 1], HALUS);
  const masuk = L(f, [2262, 2298], [0, 1], HALUS);
  const z = campur(campur(2.9, 1.0, mundur), 27, masuk ** 2);
  const cx = campur(540, PONSEL.x, Math.min(1, masuk * 2.2));
  const cy = campur(campur(850, 820, mundur), PONSEL.y, Math.min(1, masuk * 2.2));
  // Layar penuh menyusut menjadi kartu, lalu melebar lagi.
  const kartu = L(f, [same - 6, same + 22, 2254, 2276], [0, 1, 1, 0], HALUS);
  const lebar = campur(1080, 880, kartu);
  const tinggi = campur(1920, 620, kartu);
  const tengahY = campur(960, 950, kartu);
  const tunduk = L(f, [2100, 2200], [4, 13], HALUS);
  const bingkai = (i: number): React.CSSProperties => {
    const buka = L(f, [same + 8 + i * 8, same + 28 + i * 8], [0, 1], TIBA) * kartu;
    const s = 0.94 ** i;
    return {
      left: 540 - lebar / 2,
      top: tengahY - tinggi / 2,
      width: lebar,
      height: tinggi,
      borderRadius: 38 * kartu,
      transformOrigin: "50% 0%",
      transform: i ? `translateY(${-51 * i * buka}px) scale(${campur(1, s, buka)})` : undefined,
      opacity: i ? Math.min(1, buka * 3) : 1,
    };
  };
  const judul = L(f, [fk(69) - 2, fk(69) + 14], [0, 1], TIBA) * L(f, [2250, 2264], [1, 0]);
  return (
    <div style={{ ...PENUH, opacity: L(f, [2076, 2096], [0, 1]) }}>
      <div style={{ ...PENUH, background: W.pagi }} />
      {HARI.map((nama, n) => {
        const i = HARI.length - 1 - n; // yang paling belakang digambar dulu
        if (i > 0 && kartu <= 0) return null;
        const c = i ? { x: 540, y: 820, z: 1 } : { x: cx, y: cy, z };
        const s = campur(1, 0.815, kartu) * c.z;
        return (
          <div
            key={nama}
            style={{
              position: "absolute",
              overflow: "hidden",
              boxShadow: kartu > 0 ? `0 -8px 30px ${alfa(TUA, 0.28 * kartu)}` : undefined,
              ...bingkai(i),
            }}
          >
            <svg width={lebar} height={tinggi} style={{ position: "absolute", left: 0, top: 0 }}>
              <g transform={`translate(${lebar / 2} ${tinggi / 2 + 26 * kartu}) scale(${s}) translate(${-c.x} ${-c.y})`}>
                <RuangMakan hari={i} tunduk={i ? 13 : tunduk} />
              </g>
            </svg>
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 0,
                height: 58,
                padding: "0 34px",
                display: "flex",
                alignItems: "center",
                background: TUA,
                opacity: kartu,
                fontFamily: FONT.mono,
                fontSize: 34,
                color: W.terang,
              }}
            >
              {HARI[i]}
            </div>
          </div>
        );
      })}
      <Kanvas>
        <TeksBesar teks="THE SAME" x={540} y={308} ukuran={175} warna={TUA} opacity={judul} />
      </Kanvas>
    </div>
  );
};

// ============ 12. Rekaman lab ============
const LAYAR = { x: 110, y: 200, w: 860, h: 1080 };

/** Rekaman kamera lab: diputar, dimundurkan, diputar lagi sampai putus. */
const Rekaman: React.FC<P & { putar?: number }> = ({ f, putar }) => {
  const [a, b, c, d, e] = [fk(75), fk(76), fk(77), fk(79), fk(80)];
  // putar = posisi rekaman 0..1 yang diatur dari luar (pembuka versi 70 detik)
  const u = putar ?? L(f, [a, b, c, d, e - 4], [0, 0.72, 0.06, 0.06, 1]);
  const mundur = putar === undefined && f >= b && f < c;
  const celah = L(u, [0.45, 1], [0, 1], (t) => t * t); // celah antarsemesta di belakang mereka
  const putus = putar === undefined ? f >= e - 4 : putar >= 1;
  const ayun = 15 * Math.sin(u * 19);
  let retakan = "";
  for (let i = 0; i <= 12; i++) {
    const y = 300 + i * 46;
    const x = 430 + 46 * (random(`celah-${i}`) - 0.5) * 2;
    retakan += `${i ? "L" : "M"}${(x - celah * 190 * Math.sin((i / 12) * Math.PI)).toFixed(1)} ${y}`;
  }
  for (let i = 12; i >= 0; i--) {
    const x = 430 + 46 * (random(`celah-${i}`) - 0.5) * 2;
    retakan += `L${(x + 3 + celah * 190 * Math.sin((i / 12) * Math.PI)).toFixed(1)} ${300 + i * 46}`;
  }
  const label: React.CSSProperties = { position: "absolute", fontFamily: FONT.mono, fontSize: 34, color: W.terang, whiteSpace: "nowrap" };
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: LAYAR.w, height: LAYAR.h, background: "#0A2016", borderRadius: 54, overflow: "hidden" }}>
      {putus ? null : (
      <svg width={LAYAR.w} height={LAYAR.h} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect width={860} height={1080} fill="#2F6A4B" />
        <path d="M0 850H860V1080H0Z" fill="#1A4632" />
        {[60, 170, 650, 760].map((x) => (
          <g key={x}>
            <rect x={x} y={360} width={80} height={490} fill="#1F523A" stroke="#143A29" strokeWidth={4} />
            {[0, 1, 2, 3, 4].map((r) => (
              <rect key={r} x={x + 14} y={390 + r * 84} width={52} height={12} rx={6} fill={W.aksen} opacity={0.5 + 0.25 * Math.sin(u * 14 + random(`lampu-${x}-${r}`) * 6.28)} />
            ))}
          </g>
        ))}
        {/* mesin berbentuk cincin */}
        <circle cx={430} cy={580} r={290} fill="none" stroke="#143A29" strokeWidth={52} />
        <circle cx={430} cy={580} r={290} fill="none" stroke={W.aksen} strokeWidth={7} strokeDasharray="60 32" strokeDashoffset={-u * 420} opacity={0.75} />
        {celah > 0 ? (
          <>
            <path d={retakan} fill={W.aksen} stroke={W.primer} strokeWidth={34} strokeLinejoin="round" opacity={0.4} />
            <path d={retakan} fill="#F4FFE9" stroke={W.aksen} strokeWidth={8} strokeLinejoin="round" />
          </>
        ) : null}
        <Sosok x={330} y={930} tinggi={540} pose="berdiri" warna="#020A06" lambai={{ sisi: -1, sudut: -ayun }} />
        <Sosok x={535} y={930} tinggi={310} pose="berdiri" warna="#020A06" lambai={{ sisi: 1, sudut: ayun }} />
        <rect width={860} height={1080} fill="#F4FFE9" opacity={L(celah, [0.55, 1], [0, 0.85])} />
      </svg>
      )}
      {putus ? (
        <div style={{ position: "absolute", inset: 0, background: "#07150E", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT.mono, fontSize: 62, color: W.terang }}>
          SIGNAL LOST
        </div>
      ) : null}
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 3px, transparent 3px, transparent 8px)" }} />
      {mundur ? <div style={{ position: "absolute", left: 0, right: 0, top: ((f * 47) % 1000) + 20, height: 46, background: alfa(W.terang, 0.28) }} /> : null}
      <div style={{ ...label, left: 50, top: 48 }}>LAB CAM 02</div>
      <div style={{ ...label, right: 50, top: 48, color: W.aksen }}>{mundur ? "REWIND" : "PLAYBACK"}</div>
      <div style={{ position: "absolute", left: 50, right: 50, bottom: 60, height: 10, borderRadius: 5, background: alfa(W.terang, 0.3) }}>
        <div style={{ width: `${u * 100}%`, height: 10, borderRadius: 5, background: W.terang }} />
      </div>
      <div style={{ ...label, left: 50, bottom: 92 }}>{`00:${String(Math.floor(u * 47)).padStart(2, "0")}`}</div>
    </div>
  );
};

/** Keping kaca: kipas segitiga dari titik retak ke tepi layar. */
const RETAK = { x: 400, y: 800 };
const TEPI = [
  [0, 0], [300, 0], [640, 0], [860, 0], [860, 380], [860, 760], [860, 1080], [520, 1080], [210, 1080], [0, 1080], [0, 700], [0, 330],
];
const KEPING = TEPI.map((a, i) => ({ a, b: TEPI[(i + 1) % TEPI.length] }));

export const Pesan: React.FC<P & { tanpaTeks?: boolean; putar?: number; kemiringan?: string }> = ({ f, tanpaTeks, putar, kemiringan }) => {
  const retak = fk(80);
  const pecah = L(f, [retak + 10, retak + 46], [0, 1], (t) => t * t);
  const buka = L(f, [2296, 2312], [0, 1], TIBA);
  const guncang = f >= retak ? 14 * Math.exp(-(f - retak) / 4) * Math.sin(f * 2.4) : 0;
  const miring = kemiringan ?? `rotateX(${L(f, [2298, 2420], [7, 1], HALUS)}deg) rotateY(${L(f, [2298, 2460], [-9, 7], HALUS)}deg)`;
  const teks = tanpaTeks ? 0 : L(f, [retak + 6, retak + 22], [0, 1], TIBA);
  const ukuran = pas("UNDERSTAND", 940);
  return (
    <div style={{ ...PENUH, opacity: buka * L(f, [2502, 2512], [1, 0]) }}>
      <Kanvas>
        <TeksBesar teks="CAN'T" x={540} y={690} ukuran={330} opacity={teks} />
        <TeksBesar teks="UNDERSTAND" x={540} y={730 + ukuran * 0.8} ukuran={ukuran} warna={W.aksen} opacity={teks} />
      </Kanvas>
      <div style={{ position: "absolute", left: LAYAR.x + guncang, top: LAYAR.y, width: LAYAR.w, height: LAYAR.h, perspective: 1600 }}>
        <div style={{ position: "absolute", inset: 0, transform: `scale(${campur(1.12, 1, buka)}) ${miring}` }}>
          {pecah <= 0 ? (
            <Rekaman f={f} putar={putar} />
          ) : (
            KEPING.map(({ a, b }, i) => {
              const mx = (a[0] + b[0]) / 2 - RETAK.x;
              const my = (a[1] + b[1]) / 2 - RETAK.y;
              const r = random(`keping-${i}`);
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    inset: 0,
                    clipPath: `polygon(${RETAK.x}px ${RETAK.y}px, ${a[0]}px ${a[1]}px, ${b[0]}px ${b[1]}px)`,
                    transformOrigin: `${RETAK.x + mx * 0.6}px ${RETAK.y + my * 0.6}px`,
                    transform: `translate(${mx * pecah * 1.9}px, ${my * pecah * 1.3 + 700 * pecah * (0.4 + r)}px) rotate(${(r - 0.5) * 120 * pecah}deg)`,
                    opacity: 1 - pecah * 0.8,
                  }}
                >
                  <Rekaman f={f} putar={putar} />
                </div>
              );
            })
          )}
          {f >= retak && pecah < 0.2 ? (
            <svg width={LAYAR.w} height={LAYAR.h} style={{ position: "absolute", left: 0, top: 0 }}>
              {TEPI.map((t, i) => {
                const p = L(f, [retak, retak + 8], [0, 1], TIBA);
                const tx = campur(RETAK.x, t[0], 0.5) + 34 * (random(`retak-${i}`) - 0.5);
                const ty = campur(RETAK.y, t[1], 0.5) + 34 * (random(`retak-y${i}`) - 0.5);
                return (
                  <path
                    key={i}
                    d={`M${RETAK.x} ${RETAK.y}L${tx} ${ty}L${t[0]} ${t[1]}`}
                    fill="none"
                    stroke={W.terang}
                    strokeWidth={3.5}
                    pathLength={1}
                    strokeDasharray={`${p} 1`}
                    opacity={0.85}
                  />
                );
              })}
            </svg>
          ) : null}
        </div>
      </div>
    </div>
  );
};

// ============ 13. Irisan waktu ============
const PITA = 9;
const LEBAR_PITA = 1080 / PITA;
const TANAH = 1240;
const GEDUNG = Array.from({ length: 13 }, (_, i) => ({
  x: -40 + i * 90,
  w: 74 + 26 * random(`gedung-w${i}`),
  h: 330 + 430 * random(`gedung-h${i}`),
}));

/** Kota pada jam tertentu. t = waktu kota (frame); diam = irisan milik dia, waktunya berhenti. */
const Kota: React.FC<{ t: number; diam: boolean }> = ({ t, diam }) => {
  const malam = diam ? 0.12 : 0.5 - 0.5 * Math.cos((t / 320) * Math.PI * 2);
  let lampu = "";
  GEDUNG.forEach((g, i) => {
    for (let r = 0; r < Math.floor(g.h / 46) - 1; r++) {
      for (let k = 0; k < 3; k++) {
        // Tiap jendela menyala dan mati menurut jamnya sendiri.
        if (random(`lampu-${i}-${r}-${k}`) < malam * 0.85) {
          lampu += `M${(g.x + 13 + k * 22).toFixed(0)} ${(TANAH - g.h + 26 + r * 46).toFixed(0)}h13v20h-13z`;
        }
      }
    }
  });
  const mobil = (arah: number, y: number, laju: number, jarak: number, w: number) =>
    Array.from({ length: Math.ceil(1400 / jarak) }, (_, i) => {
      const x = (((i * jarak + t * laju * arah) % 1400) + 1400) % 1400 - 160;
      return <rect key={i} x={x} y={y} width={w} height={26} rx={13} />;
    });
  const orbit = (t / 320) * Math.PI * 2;
  return (
    <>
      <rect width={1080} height={1920} fill="#A9C9AE" />
      <rect width={1080} height={1920} fill="#04150C" opacity={malam} />
      {diam ? null : <circle cx={540 - 620 * Math.sin(orbit)} cy={900 - 480 * Math.cos(orbit)} r={54} fill="#F3FFE4" />}
      {GEDUNG.map((g, i) => (
        <rect key={i} x={g.x} y={TANAH - g.h} width={g.w} height={g.h} fill={i % 2 ? "#174A31" : "#0F3A26"} />
      ))}
      <path d={lampu} fill="#DDF7C4" />
      <rect y={TANAH} width={1080} height={700} fill="#071A11" />
      {diam ? null : (
        <>
          <g fill="#E6F0E3">{mobil(1, TANAH + 26, 5.5, 230, 92)}</g>
          <g fill={W.primer}>{mobil(-1, TANAH + 74, 7, 290, 120)}</g>
        </>
      )}
    </>
  );
};

export const KotaBerjalan: React.FC<P> = ({ f }) => {
  const [life, goes, on] = [fk(82), fk(83), fk(84)];
  const waktu = (f - 2496) * 0.9 + 2.4 * L(f, [goes, 2712], [0, 2712 - goes], (t) => t ** 1.25);
  const ukuran = pas("LIFE GOES ON", 960);
  const kata = [
    { teks: "LIFE", di: life },
    { teks: "GOES", di: goes },
    { teks: "ON", di: on },
  ];
  let kiri = 60;
  return (
    <Kamera
      f={f}
      easing={(t) => t * t * t}
      kunci={[
        { f: 2496, x: 540, y: 960, z: 1 },
        { f: 2676, x: 540, y: 960, z: 1 },
        { f: 2711, x: 540, y: 880, z: 17 },
      ]}
    >
      {Array.from({ length: PITA }, (_, i) => {
        const jarak = Math.abs(i - 4);
        const naik = L(f, [2496 + jarak * 3, 2520 + jarak * 3], [1, 0], TIBA);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: i * LEBAR_PITA,
              top: 0,
              width: LEBAR_PITA + 1,
              height: 1920,
              overflow: "hidden",
              transform: `translateY(${(i % 2 ? -1960 : 1960) * naik}px)`,
            }}
          >
            <svg width={1080} height={1920} style={{ position: "absolute", left: -i * LEBAR_PITA, top: 0 }}>
              <Kota t={waktu + i * 38} diam={i === 4} />
            </svg>
            <div style={{ position: "absolute", left: 0, top: 0, width: 2, height: 1920, background: alfa(W.terang, 0.3) }} />
          </div>
        );
      })}
      <div style={{ ...PENUH, height: 620, opacity: L(f, [2506, 2524], [0, 1]), background: `linear-gradient(180deg, ${alfa(W.gelap, 0.92)} 58%, transparent)` }} />
      <Kanvas>
        {kata.map((k) => {
          const l = lebarTeks(k.teks, ukuran);
          const x = kiri + l / 2;
          kiri += l + lebarTeks(" ", ukuran);
          const p = L(f, [k.di - 2, k.di + 12], [0, 1], TIBA);
          return <TeksBesar key={k.teks} teks={k.teks} x={x} y={360 + 36 * (1 - p)} ukuran={ukuran} opacity={p} />;
        })}
        {/* ia berdiri diam; hanya dadanya yang berdenyut */}
        <g opacity={L(f, [2510, 2526], [0, 1])}>
          <Sosok x={540} y={TANAH + 14} tinggi={620} pose="berdiri" tunduk={6} garis={alfa(W.terang, 0.35)} />
          <circle cx={540} cy={820} r={34 + 12 * denyut(f)} fill={W.keluarga} opacity={0.12 * L(f, [2676, 2696], [1, 0])} />
        </g>
      </Kanvas>
    </Kamera>
  );
};

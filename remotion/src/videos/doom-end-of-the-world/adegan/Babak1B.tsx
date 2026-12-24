// Adegan 5–9: panggilan, burung, rasi keluarga, bumi padam, radar.
import React from "react";
import { random } from "remotion";
import { butir, useTitikHuruf } from "../bersama/Abu";
import { Kamera } from "../bersama/Kamera";
import { Kartu3D } from "../bersama/Kartu3D";
import { nyalaJendela } from "../bersama/Kerangka";
import { Rumah } from "../bersama/Rumah";
import { Kanvas, TeksBesar, type Huruf } from "../bersama/Teks";
import {
  HORIZON,
  KAKI,
  NYANYI,
  RADAR,
  RASI,
  apung,
  geserBurung,
  jatuh,
  kartuTelepon,
  putarRadar,
  skalaRadar,
  sudutJarum,
  tengadah,
  yKabel,
} from "../bersama/tata";
import { FONT, HALUS, L, TIBA, W, alfa, campur, hurufTerpisah, lebarTeks, type Titik } from "../gaya";
import { denyut, fk } from "../waktu";

type P = { f: number };
const PENUH: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1080, height: 1920 };
const rad = (d: number) => (d * Math.PI) / 180;

// ============ 5. Panggilan ke "Rumah" ============
/** Dering makin jarang. Dering terakhir rebah menjadi garis cakrawala. */
const DERING = [848, 874, 905];
const DERING_AKHIR = 938;
const ANYMORE = hurufTerpisah("ANYMORE", 540, 230);

export const Panggilan: React.FC<P> = ({ f }) => {
  const anymore = fk(28);
  const { y, skala } = kartuTelepon(f);
  const avatarY = y - 160 * skala;
  const dijawab = f >= anymore;
  const rebah = L(f, [anymore, anymore + 36], [0, 1], HALUS);
  const keluar = L(f, [1034, 1062], [0, 1]);
  const titik = ".".repeat(1 + (Math.floor(f / 13) % 3));
  const rAkhir = L(f, [DERING_AKHIR, anymore], [96, 190], TIBA);
  return (
    <div
      style={{
        ...PENUH,
        opacity: L(f, [826, 846], [0, 1]) * (1 - keluar),
        filter: keluar > 0 ? `blur(${keluar * 20}px)` : undefined,
      }}
    >
      <Kanvas>
        <rect x={-40} y={HORIZON} width={1160} height={700} fill="#020906" opacity={0.75} />
        <rect x={0} y={HORIZON - 1} width={1080} height={2} fill={W.primer} opacity={0.3} />
        <Rumah x={540} y={HORIZON} skala={0.62} nyala={nyalaJendela(f)} badan="#071C12" garis={alfa(W.primer, 0.4)} />
      </Kanvas>
      <Kartu3D
        x={540}
        y={y}
        lebar={620}
        tinggi={780}
        skala={skala}
        rx={L(f, [834, 880, 1030], [14, 4, 2], HALUS)}
        ry={L(f, [834, 940, 1030], [12, -7, 5], HALUS)}
        latar={`linear-gradient(180deg, #123D28, ${W.sekunder} 60%, #081F14)`}
        opacity={1 - 0.45 * L(f, [anymore, anymore + 30], [0, 1])}
      >
        <svg width={620} height={780} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={308} cy={228} r={96} fill={W.gelap} stroke={alfa(W.terang, 0.5)} strokeWidth={3} />
          <path
            d="M258 234L308 186L358 234M272 226V276H344V226M296 276V248H320V276"
            fill="none"
            stroke={W.terang}
            strokeWidth={7}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* tombol panggil */}
          <circle cx={308} cy={658} r={56} fill={dijawab ? "#22352B" : W.primer} />
          <path
            d="M282 644C282 668 298 684 322 684L334 672L318 660L310 667C304 664 300 660 298 654L305 646L294 631Z"
            fill={W.terang}
            opacity={dijawab ? 0.4 : 1}
            transform={`rotate(${dijawab ? 135 : 8 * Math.sin(f * 0.9) * denyut(f)} 308 658)`}
          />
        </svg>
        <div style={{ position: "absolute", left: 0, right: 0, top: 362, textAlign: "center", fontFamily: FONT.isi, fontWeight: 700, fontSize: 82, color: W.terang }}>
          Home
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 478, textAlign: "center", fontFamily: FONT.isi, fontWeight: 500, fontSize: 46, color: alfa(W.terang, 0.7) }}>
          {dijawab ? "No signal" : `Calling${titik}`}
        </div>
      </Kartu3D>
      <Kanvas>
        {DERING.map((d) => {
          const p = L(f, [d, d + 66], [0, 1], TIBA);
          return p > 0 && p < 1 ? (
            <circle key={d} cx={540} cy={avatarY} r={(96 + 560 * p) * skala} fill="none" stroke={W.aksen} strokeWidth={5 - 3 * p} opacity={0.75 * (1 - p)} />
          ) : null;
        })}
        {f >= DERING_AKHIR ? (
          <ellipse
            cx={540}
            cy={campur(avatarY, HORIZON, rebah)}
            rx={campur(rAkhir * skala, 900, rebah)}
            ry={campur(rAkhir * skala, 0.5, rebah)}
            fill="none"
            stroke={W.terang}
            strokeWidth={4}
            opacity={L(f, [DERING_AKHIR, DERING_AKHIR + 5], [0, 0.85])}
          />
        ) : null}
        {ANYMORE.map((h, i) => {
          const p = L(f, [anymore + i * 6, anymore + 18 + i * 6], [0, 1], TIBA);
          return <TeksBesar key={i} teks={h.huruf} x={h.x} y={1010 + 46 * (1 - p)} ukuran={230} opacity={p} />;
        })}
      </Kanvas>
    </div>
  );
};

// ============ 6. Huruf menjadi burung ============
const HURUF_BURUNG = [
  { h: "B", x: 175, n: 3 },
  { h: "I", x: 335, n: 1 },
  { h: "R", x: 500, n: 4 },
  { h: "D", x: 690, n: 2 },
  { h: "S", x: 880, n: 3 },
];
const KAWANAN = [
  { x: 420, n: 0 }, { x: 600, n: 0 }, { x: 792, n: 0 }, { x: 70, n: 1 }, { x: 560, n: 2 }, { x: 250, n: 4 },
  { x: 760, n: 4 }, { x: 1010, n: 1 }, { x: 1080, n: 4 }, { x: 80, n: 4 }, { x: 960, n: 0 }, { x: 385, n: 2 },
].map((b, i) => ({ ...b, s: 0.5 + 0.25 * random(`kawanan-${i}`) }));

/** Burung lipatan kertas. sayap: -0,6 turun .. 1 naik. */
export const Burung: React.FC<{ x: number; y: number; s: number; sayap: number; putar?: number; lebar?: number; opacity?: number }> = ({
  x,
  y,
  s,
  sayap,
  putar = 0,
  lebar = 1,
  opacity = 1,
}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${putar.toFixed(1)}) scale(${(s * lebar).toFixed(3)} ${s})`} opacity={opacity}>
    <path d="M-62 10L-108 -8L-54 26Z" fill="#8FB59A" />
    <path d={`M4 0L-26 ${(-84 * sayap).toFixed(1)}L36 -6Z`} fill="#7BA488" />
    <path d="M-66 12L8 -10L46 -22L72 -10L44 2L2 28Z" fill={W.terang} />
    <path d="M46 -22L72 -10L44 2Z" fill="#B9D3BD" />
    <path d={`M-12 6L-58 ${(-94 * sayap + 4).toFixed(1)}L32 0Z`} fill="#C9DFCB" />
  </g>
);

/** Posisi burung saat terbang; t = frame sejak lepas dari kabel. */
const terbang = (x0: number, y0: number, t: number, benih: string): Titik => {
  const a = random(`${benih}-a`);
  const b = random(`${benih}-b`);
  const p = Math.max(0, t) / 62;
  return {
    x: x0 + (360 + 620 * a) * p ** 1.4,
    y: y0 - (760 + 560 * b) * p ** 1.35 + 16 * Math.sin(t / 6 + a * 6) * Math.min(1, p * 4),
  };
};

export const BurungKabel: React.FC<P> = ({ f }) => {
  const birds = fk(32);
  const masuk = L(f, [1036, 1066], [0, 1]);
  const geser = geserBurung(f);
  const kabel = Array.from({ length: 5 }, (_, n) => {
    let d = "";
    for (let x = -320; x <= 1500; x += 26) d += `${d ? "L" : "M"}${x} ${yKabel(n, x, f).toFixed(1)}`;
    return d;
  });
  const bunyi = L(f, [NYANYI - 4, NYANYI + 4, NYANYI + 50], [0, 1, 0]);
  let abu = "";
  const jejak = (x0: number, y0: number, t: number, benih: string) => {
    for (let k = 1; k <= 12; k++) {
      const tt = t - k * 2.6;
      if (tt < 6) break;
      const p = terbang(x0, y0, tt, benih);
      const r = random(`${benih}-j${k}`);
      abu += butir(p.x + (r - 0.5) * 40, p.y + 16 + k * k * 0.75, 8 * (1 - k / 15) * (0.5 + r));
    }
  };
  const burungKecil = KAWANAN.map((b, i) => {
    const mulai = NYANYI + 2 + i * 1.6;
    const t = f - mulai;
    const y0 = yKabel(b.n, b.x, Math.min(f, mulai)) - 22 * b.s;
    const p = t > 0 ? terbang(b.x, y0, t, `kecil-${i}`) : { x: b.x, y: yKabel(b.n, b.x, f) - 22 * b.s };
    if (t > 0) jejak(b.x, y0, t, `kecil-${i}`);
    return (
      <Burung
        key={`k${i}`}
        {...p}
        s={b.s}
        sayap={t > 0 ? 0.2 + 0.8 * Math.sin(t * 0.75 + i) : 0.1}
        putar={t > 0 ? -22 : 0}
        opacity={0.75 * L(f, [1066 + i * 3, 1080 + i * 3], [0, 1])}
      />
    );
  });
  const besar = HURUF_BURUNG.map((b, i) => {
    const lipat = L(f, [birds + i * 5, birds + 26 + i * 5], [0, 1], HALUS);
    const mulai = NYANYI + i * 4;
    const t = f - mulai;
    const tiba = L(f, [1060 + i * 8, 1084 + i * 8], [0, 1], TIBA);
    const alas = yKabel(b.n, b.x, t > 0 ? mulai : f);
    const y0 = alas - 42;
    if (t > 0) jejak(b.x, y0, t, `besar-${i}`);
    const p = t > 0 ? terbang(b.x, y0, t, `besar-${i}`) : { x: b.x, y: y0 };
    // Huruf menyempit sampai setipis kertas, lalu membuka sebagai burung.
    return lipat < 0.5 ? (
      <TeksBesar
        key={b.h}
        teks={b.h}
        x={0}
        y={0}
        ukuran={210}
        opacity={tiba}
        transform={`translate(${b.x} ${alas - 4 - 120 * (1 - tiba)}) scale(${Math.cos(lipat * Math.PI).toFixed(3)} 1)`}
      />
    ) : (
      <Burung
        key={b.h}
        {...p}
        s={1.45}
        lebar={Math.max(0.02, -Math.cos(lipat * Math.PI))}
        sayap={t > 0 ? 0.2 + 0.8 * Math.sin(t * 0.55 + i) : 0.12 + 0.7 * Math.sin(Math.PI * L(lipat, [0.5, 1], [0, 1]))}
        putar={t > 0 ? -18 : 0}
      />
    );
  });
  return (
    <div
      style={{
        ...PENUH,
        opacity: masuk,
        filter: masuk < 1 ? `blur(${(1 - masuk) * 16}px)` : undefined,
        transform: `translateY(${1920 * tengadah(f)}px)`,
      }}
    >
      <Kanvas>
        <g transform={`translate(${geser.toFixed(1)} 0)`}>
          {kabel.map((d, n) => (
            <path key={n} d={d} fill="none" stroke={W.terang} strokeWidth={3} opacity={0.36 + 0.5 * bunyi} />
          ))}
          <path d={abu} fill={W.terang} opacity={0.55} />
          {burungKecil}
          {besar}
        </g>
      </Kanvas>
    </div>
  );
};

// ============ 7. Rasi keluarga ============
const STARS: Huruf[] = [{ teks: "STARS", x: 540, y: 500, ukuran: 300 }];
const LANGIT = Array.from({ length: 170 }, (_, i) => ({
  x: random(`bintang-x${i}`) * 1080,
  y: random(`bintang-y${i}`) * 2500 - 300,
  s: random(`bintang-s${i}`),
}));

type Garis = { a: Titik; b: Titik; urut: number };
export const GARIS_RASI: Garis[] = (() => {
  const hasil: Garis[] = [];
  const bahu = (o: (typeof RASI)[number], sisi: number): Titik => ({ x: o.x + sisi * o.tinggi * 0.13, y: KAKI - o.tinggi * 0.76 });
  // Mulai dari dia, lalu menjalar ke keluarganya.
  const urutan = [4, 2, 0];
  RASI.forEach((o, i) => {
    const u = urutan[i];
    const leher = { x: o.x, y: KAKI - o.tinggi * 0.82 };
    const pinggul = { x: o.x, y: KAKI - o.tinggi * 0.44 };
    const kaki = (s: number) => ({ x: o.x + s * o.tinggi * 0.1, y: KAKI });
    hasil.push(
      { a: { x: o.x, y: KAKI - o.tinggi }, b: leher, urut: u },
      { a: bahu(o, -1), b: bahu(o, 1), urut: u },
      { a: leher, b: pinggul, urut: u },
      { a: pinggul, b: kaki(-1), urut: u },
      { a: pinggul, b: kaki(1), urut: u },
    );
    const t = RASI[i + 1];
    if (t) {
      const tangan = { x: (o.x + t.x) / 2, y: KAKI - Math.min(o.tinggi, t.tinggi) * 0.56 };
      const uu = Math.max(u, urutan[i + 1]);
      hasil.push({ a: bahu(o, 1), b: tangan, urut: uu }, { a: bahu(t, -1), b: tangan, urut: uu });
    }
  });
  return hasil;
})();

export const Rasi: React.FC<P> = ({ f }) => {
  const titik = useTitikHuruf(STARS, 15);
  const [stars, glow] = [fk(39), fk(40)];
  const j = jatuh(f);
  const laju = (jatuh(f + 1) - jatuh(f - 1)) * 1500;
  const masuk = 1 - tengadah(f);
  const langit = ["", "", ""];
  LANGIT.forEach((b, i) => {
    const y = b.y + apung(f) * (0.3 + 0.7 * b.s);
    langit[i % 3] += `M${b.x.toFixed(1)} ${y.toFixed(1)}v${(0.1 + laju * (0.4 + b.s)).toFixed(1)}`;
  });
  let huruf = "";
  titik.forEach((t, i) => {
    const a = random(`s-a${i}`);
    const p = L(f, [stars - 40 + a * 14, stars - 8 + a * 14], [0, 1], HALUS);
    if (p <= 0) return;
    const x = campur(random(`s-x${i}`) * 1080, t.x, p);
    const y = campur(random(`s-y${i}`) * 1900 - 100, t.y, p);
    huruf += `M${x.toFixed(1)} ${y.toFixed(1)}v${(0.1 + laju * 0.6).toFixed(1)}`;
  });
  const sendi = L(f, [glow - 12, glow + 8], [0, 1]);
  return (
    <div style={{ ...PENUH, transform: `translateY(${-1920 * masuk - 1980 * j}px)` }}>
      <Kanvas>
        {langit.map((d, i) => (
          <path
            key={i}
            d={d}
            stroke={W.terang}
            strokeWidth={3 + i * 1.6}
            strokeLinecap="round"
            opacity={(0.35 + 0.2 * Math.sin(f / (14 + i * 5) + i * 2)) * L(f, [1226, 1250], [0, 1])}
          />
        ))}
        <TeksBesar {...STARS[0]} opacity={0.2 * L(f, [stars - 2, stars + 10], [0, 1])} />
        <path d={huruf} stroke={W.terang} strokeWidth={7.5} strokeLinecap="round" opacity={0.95} />
        <g transform={`translate(0 ${apung(f).toFixed(1)})`}>
          {GARIS_RASI.map((g, i) => {
            const p = L(f, [glow + g.urut * 8, glow + g.urut * 8 + 16], [0, 1], HALUS);
            return (
              <g key={i}>
                {p > 0 ? (
                  <line
                    x1={g.a.x}
                    y1={g.a.y}
                    x2={campur(g.a.x, g.b.x, p)}
                    y2={campur(g.a.y, g.b.y, p)}
                    stroke={W.terang}
                    strokeWidth={3.5}
                    opacity={0.62}
                  />
                ) : null}
                <circle cx={g.b.x} cy={g.b.y} r={5.5} fill={W.terang} opacity={0.85 * sendi} />
              </g>
            );
          })}
          {RASI.map((o) => (
            <circle
              key={o.siapa}
              cx={o.x}
              cy={KAKI - o.tinggi}
              r={o.siapa === -1 ? 15 : 20}
              fill={o.siapa === -1 ? W.terang : W.gelap}
              stroke={W.terang}
              strokeWidth={3.5}
              opacity={sendi}
            />
          ))}
        </g>
      </Kanvas>
    </div>
  );
};

// ============ 8. Bumi padam ============
const BUMI = { x: 540, y: 720, r: 400 };
/** Gugus lampu kota: [lintang, bujur, sebaran lintang, sebaran bujur, jumlah]. Urutan = urutan padam. */
const GUGUS: [number, number, number, number, number][] = [
  [42, -100, 13, 24, 64], [18, -95, 7, 9, 16], [-14, -58, 19, 13, 44], [50, 10, 8, 16, 56], [6, 18, 24, 15, 54],
  [30, 46, 9, 11, 24], [57, 70, 8, 34, 34], [21, 78, 9, 8, 40], [34, 112, 10, 13, 56], [-26, 136, 9, 14, 24], [2, 110, 10, 13, 44],
];
const MULAI_PADAM = 1496;
const KOTA = GUGUS.flatMap(([lat, lon, sl, sb, n], g) =>
  Array.from({ length: n }, (_, i) => {
    const a = random(`kota-a${g}-${i}`) * Math.PI * 2;
    const r = Math.sqrt(random(`kota-r${g}-${i}`));
    return {
      lat: lat + sl * r * Math.sin(a),
      lon: lon + sb * r * Math.cos(a),
      padam: MULAI_PADAM + g * 13.5 + random(`kota-p${g}-${i}`) * 15,
    };
  }),
);
const RUMAH_BUMI = { lat: 46, lon: 24 };

const proyeksi = (lat: number, lon: number, lat0: number, lon0: number) => {
  const [p, p0, d] = [rad(lat), rad(lat0), rad(lon - lon0)];
  return {
    x: BUMI.x + BUMI.r * Math.cos(p) * Math.sin(d),
    y: BUMI.y - BUMI.r * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(d)),
    z: Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(d),
  };
};

const KALIMAT = "END OF THE WORLD · ";
const UKURAN_CINCIN = 120;
/** Huruf yang melingkari bumi: sudut pusatnya dan frame saat katanya dinyanyikan. */
const CINCIN = (() => {
  const penuh = lebarTeks(KALIMAT, UKURAN_CINCIN) * 3;
  const nyanyi = (i: number) => (i < 3 ? fk(47) : i < 7 ? fk(48) : i < 11 ? fk(49) : i < 16 ? fk(50) : 99999);
  let jalan = 0;
  return [0, 1, 2].flatMap((ulang) =>
    [...KALIMAT].map((huruf, i) => {
      const l = lebarTeks(huruf, UKURAN_CINCIN);
      const sudut = ((jalan + l / 2) / penuh) * 360;
      jalan += l;
      return { huruf, sudut, di: nyanyi(i), kunci: `${ulang}-${i}` };
    }),
  );
})();
const pusatKata = (dari: number, sampai: number) => (CINCIN[dari].sudut + CINCIN[sampai].sudut) / 2;

export const BumiPadam: React.FC<P> = ({ f }) => {
  const [end, world] = [fk(47), fk(50)];
  const lon0 = L(f, [1450, 1640], [RUMAH_BUMI.lon - 215, RUMAH_BUMI.lon], (t) => 1 - (1 - t) ** 1.7);
  const lat0 = L(f, [1450, 1640], [20, RUMAH_BUMI.lat], HALUS);
  let nyala = "";
  let mati = "";
  for (const k of KOTA) {
    const p = proyeksi(k.lat, k.lon, lat0, lon0);
    if (p.z < 0.05) continue;
    const s = `M${p.x.toFixed(1)} ${p.y.toFixed(1)}v.1`;
    if (f < k.padam) nyala += s;
    else mati += s;
  }
  let jala = "";
  const garis = (titik: [number, number][]) => {
    let sambung = false;
    for (const [lat, lon] of titik) {
      const p = proyeksi(lat, lon, lat0, lon0);
      if (p.z > 0) jala += `${sambung ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      sambung = p.z > 0;
    }
  };
  for (let lon = 0; lon < 360; lon += 30) garis(Array.from({ length: 19 }, (_, i) => [-81 + i * 9, lon]));
  for (let lat = -60; lat <= 60; lat += 30) garis(Array.from({ length: 61 }, (_, i) => [lat, i * 6]));

  const rumah = proyeksi(RUMAH_BUMI.lat, RUMAH_BUMI.lon, lat0, lon0);
  const putar = L(f, [1450, end, world, 1674], [120, -pusatKata(0, 2), -pusatKata(11, 15), -pusatKata(11, 15) - 30]);
  const bubar = L(f, [world + 5, 1668], [0, 1]);
  const huruf = CINCIN.map((c) => {
    const a = rad(c.sudut + putar);
    const r = 470 + 260 * bubar * bubar;
    return { ...c, x: BUMI.x + r * Math.sin(a), y: BUMI.y + 0.26 * r * Math.cos(a) + 48, c: Math.cos(a) };
  });
  const tulis = (depan: boolean) =>
    huruf
      .filter((h) => h.huruf !== " " && h.c >= 0 === depan)
      .map((h) => (
        <TeksBesar
          key={h.kunci}
          teks={h.huruf}
          x={0}
          y={0}
          ukuran={UKURAN_CINCIN}
          transform={`translate(${h.x.toFixed(1)} ${h.y.toFixed(1)}) scale(${h.c.toFixed(3)} 1)`}
          warna={f >= h.di ? W.aksen : W.terang}
          opacity={(depan ? 1 : 0.2) * (1 - bubar)}
        />
      ));
  return (
    <div style={{ ...PENUH, transform: `translateY(${1920 * (1 - jatuh(f))}px)`, opacity: L(f, [1664, 1676], [1, 0]) }}>
      <Kamera
        f={f}
        easing={(t) => t * t * t}
        kunci={[
          { f: 1450, x: 540, y: 960, z: 1 },
          { f: 1636, x: 540, y: 960, z: 1 },
          { f: 1672, x: 540, y: BUMI.y + (960 - RADAR.y) / 9, z: 9 },
        ]}
      >
        <Kanvas>
          {tulis(false)}
          <defs>
            <radialGradient id="bumi" cx="50%" cy="38%">
              <stop offset="0%" stopColor="#0E3B25" />
              <stop offset="70%" stopColor="#072015" />
              <stop offset="100%" stopColor={W.gelap} />
            </radialGradient>
          </defs>
          <circle cx={BUMI.x} cy={BUMI.y} r={BUMI.r} fill="url(#bumi)" stroke={W.primer} strokeWidth={2.5} />
          <path d={jala} fill="none" stroke={W.primer} strokeWidth={1.4} opacity={0.34} />
          <path d={mati} stroke="#2C5A41" strokeWidth={6} strokeLinecap="round" />
          <path d={nyala} stroke="#DFFFC6" strokeWidth={8.5} strokeLinecap="round" />
          {rumah.z > 0 ? (
            <g transform={`translate(${rumah.x.toFixed(1)} ${rumah.y.toFixed(1)})`} opacity={L(rumah.z, [0, 0.25], [0, 1])}>
              <circle r={L(f, [1636, 1668], [10 + 26 * (1 - denyut(f)), 4])} fill="none" stroke={W.keluarga} strokeWidth={1.6} opacity={0.2 + 0.6 * denyut(f)} />
              <circle r={L(f, [1636, 1668], [8, 2.2])} fill={W.keluarga} />
            </g>
          ) : null}
          {tulis(true)}
        </Kanvas>
      </Kamera>
    </div>
  );
};

// ============ 9. Radar ============
/** Dua titik di radar: istri dan anaknya. Jarak dan sudut dari pusat. */
const SINYAL = [
  { r: 240, a: -58 },
  { r: 190, a: 62 },
];
const LOST = hurufTerpisah("LOST", RADAR.x, 330);

export const Radar: React.FC<P> = ({ f }) => {
  const [ended, lost, love] = [fk(52), fk(55), fk(57)];
  const s = skalaRadar(f);
  const hilang = [lost, lost + 24];
  const huruf = [0, 1, 2, 3].map((i) => lost + i * 12);
  // Ia mencari dari semesta ke semesta, makin lama makin cepat.
  const semesta = 1 + Math.floor(L(f, [1690, 1870], [0, 1], (t) => t ** 2.2) * 9172);
  const tersisa = f < ended ? 0 : SINYAL.filter((_, i) => f >= ended + i * 7 && f < hilang[i]).length;
  const kepala = L(f, [1690, 1708], [0, 1], TIBA);
  const meredup = 1 - 0.45 * L(f, [love, love + 40], [0, 1]);
  const ticks = Array.from({ length: 72 }, (_, i) => {
    const a = rad(i * 5);
    const r0 = i % 6 ? 384 : 368;
    return `M${(r0 * Math.sin(a)).toFixed(1)} ${(-r0 * Math.cos(a)).toFixed(1)}L${(400 * Math.sin(a)).toFixed(1)} ${(-400 * Math.cos(a)).toFixed(1)}`;
  }).join("");
  return (
    <div style={{ ...PENUH, opacity: L(f, [1655, 1666], [0, 1]) }}>
      <div
        style={{
          position: "absolute",
          left: RADAR.x - RADAR.r,
          top: RADAR.y - RADAR.r,
          width: RADAR.r * 2,
          height: RADAR.r * 2,
          transform: `scale(${s}) rotate(${putarRadar(f)}deg)`,
          opacity: meredup,
        }}
      >
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `radial-gradient(circle, ${alfa("#0E3B25", 0.95)}, ${alfa(W.gelap, 0.95)})` }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            transform: `rotate(${sudutJarum(f)}deg)`,
            background: `conic-gradient(from 0deg, transparent 0deg, transparent 265deg, ${alfa(W.primer, 0.6)} 359deg, transparent 360deg)`,
          }}
        />
        <svg width={800} height={800} viewBox="-400 -400 800 800" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {[133, 266, 400].map((r) => (
            <circle key={r} r={r} fill="none" stroke={W.primer} strokeWidth={r === 400 ? 4 : 2} opacity={r === 400 ? 0.9 : 0.45} />
          ))}
          <path d="M-400 0H400M0 -400V400" stroke={W.primer} strokeWidth={2} opacity={0.4} />
          <path d={ticks} stroke={W.terang} strokeWidth={2.5} opacity={0.55} />
          <line x1={0} y1={0} x2={0} y2={-400} stroke={W.aksen} strokeWidth={4} transform={`rotate(${sudutJarum(f)})`} />
          {SINYAL.map((t, i) => {
            const muncul = ended + i * 7;
            if (f < muncul) return null;
            const x = t.r * Math.sin(rad(t.a));
            const y = -t.r * Math.cos(rad(t.a));
            const ada = L(f, [muncul, muncul + 8, hilang[i] - 6, hilang[i] + 6], [0, 1, 1, 0]);
            const ping = L(f, [muncul, muncul + 34], [0, 1], TIBA);
            const pergi = L(f, [hilang[i] - 4, hilang[i] + 26], [0, 1], TIBA);
            return (
              <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
                <circle r={46} fill={W.keluarga} opacity={0.2 * ada * (0.6 + 0.4 * denyut(f))} />
                <circle r={15} fill={W.keluarga} opacity={ada} />
                {ping < 1 ? <circle r={15 + 80 * ping} fill="none" stroke={W.keluarga} strokeWidth={4} opacity={0.8 * (1 - ping)} /> : null}
                {pergi > 0 && pergi < 1 ? (
                  <circle r={15 + 60 * pergi} fill="none" stroke={W.primer} strokeWidth={4} strokeDasharray="8 14" opacity={1 - pergi} />
                ) : null}
              </g>
            );
          })}
        </svg>
      </div>
      <Kanvas>
        {LOST.map((h, i) => {
          const p = L(f, [huruf[i], huruf[i] + 12], [0, 1], TIBA);
          return p > 0 ? (
            <TeksBesar key={i} teks={h.huruf} x={h.x} y={912 + 30 * (1 - p)} ukuran={330} opacity={p} />
          ) : null;
        })}
      </Kanvas>
      <div style={{ position: "absolute", left: 0, right: 0, top: 196 + 16 * (1 - kepala), textAlign: "center", opacity: kepala }}>
        <div style={{ fontFamily: FONT.mono, fontSize: 32, letterSpacing: 4, color: alfa(W.terang, 0.7) }}>SEARCHING EVERY</div>
        <div style={{ fontFamily: FONT.serif, fontStyle: "italic", fontSize: 112, lineHeight: 1.05, color: W.terang }}>{`Universe ${semesta}`}</div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1216,
          textAlign: "center",
          opacity: kepala,
          fontFamily: FONT.mono,
          fontSize: 44,
          color: tersisa ? W.terang : alfa(W.terang, 0.55),
        }}
      >
        {f < ended ? "searching…" : `${tersisa} ${tersisa === 1 ? "signal" : "signals"}`}
      </div>
    </div>
  );
};

// Tujuh stasiun di satu lembar cetak biru + kartu penutup (proyek/naratif-edukatif/gamedev-delta-time/rencana-adegan.md).
import React from "react";
import { Freeze, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { Bintang, Garis, KotakJudul, Narator, TegarPixel, Tulis, klem, maju, mulus } from "./alat";
import { DURASI, FONT, FONT_TEGAR, FONT_UKUR, K, MEOWTROBLAST, NAMA, PENUTUP, SERI, STASIUN, TINGGI_STASIUN, W } from "./gaya";

const KLIP = staticFile(`${NAMA}/aset/meowtroblast-gameplay.mp4`);
const T = TINGGI_STASIUN;

// ---------- kamera menyusuri lembar ----------
export const kameraY = (f: number) => {
  const fr: number[] = [];
  const ys: number[] = [];
  STASIUN.forEach((s, i) => {
    if (i === 0) {
      fr.push(0);
      ys.push(0);
      return;
    }
    fr.push(s, s + 20);
    ys.push((i - 1) * T, i * T);
  });
  return interpolate(f, fr, ys, { ...klem, easing: mulus });
};

const Stasiun: React.FC<{ i: number; children: React.ReactNode }> = ({ i, children }) => {
  const f = useCurrentFrame();
  if (Math.abs(kameraY(f) - i * T) > T * 1.05) return null; // hanya gambar yang dekat kamera
  return <div style={{ position: "absolute", left: 0, top: i * T, width: 1080, height: T }}>{children}</div>;
};

const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1080} height={T} viewBox={`0 0 1080 ${T}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {children}
  </svg>
);

const Layar: React.FC<{ x: number; y: number; w: number; h: number; mulai: number; children?: React.ReactNode }> = ({ x, y, w, h, mulai, children }) => {
  const f = useCurrentFrame();
  if (f < mulai + 6) return null;
  return <div style={{ position: "absolute", left: x + 8, top: y + 8, width: w - 16, height: h - 16, overflow: "hidden", opacity: maju(f, mulai + 6, 6) }}>{children}</div>;
};

const Video: React.FC<{ frame?: number; patah?: number }> = ({ frame, patah }) => {
  const f = useCurrentFrame();
  const gaya = { width: "100%", height: "100%", objectFit: "cover" as const };
  if (frame !== undefined)
    return (
      <Freeze frame={frame}>
        <OffthreadVideo src={KLIP} muted style={gaya} />
      </Freeze>
    );
  if (patah)
    return (
      <Freeze frame={Math.floor(f / patah) * patah}>
        <OffthreadVideo src={KLIP} muted style={gaya} />
      </Freeze>
    );
  return <OffthreadVideo src={KLIP} muted style={gaya} />;
};

const Monitor: React.FC<{ x: number; y: number; w: number; h: number; mulai: number }> = ({ x, y, w, h, mulai }) => (
  <>
    <Garis d={`M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z M ${x + w / 2 - 40} ${y + h} L ${x + w / 2 - 60} ${y + h + 50} L ${x + w / 2 + 60} ${y + h + 50} L ${x + w / 2 + 40} ${y + h}`} mulai={mulai} lama={10} tebal={5} />
    <Garis d={`M ${x - 20} ${y - 18} L ${x + w + 20} ${y - 18}`} mulai={mulai + 4} lama={8} tebal={2} putus />
  </>
);

// ---------- ST 1: hook ----------
const St1: React.FC = () => {
  const f = useCurrentFrame();
  const px = interpolate(f, [K.lari, K.cepat], [150, 850], klem);
  const fps = (sampai: number) => Math.round(interpolate(f, [K.kencang - 8, K.kencang + 10], [0, sampai], klem));
  return (
    <Stasiun i={0}>
      <Svg>
        <Monitor x={80} y={480} w={410} h={300} mulai={0} />
        <Monitor x={530} y={480} w={410} h={300} mulai={4} />
        <Garis d="M 100 960 L 900 960 M 100 1080 L 900 1080" mulai={K.lari - 16} lama={10} tebal={4} />
        <Garis d="M 870 930 L 870 1110" mulai={K.lari - 10} lama={6} tebal={5} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <Garis key={i} d={`M ${120 + i * 100} 960 L ${120 + i * 100} 975 M ${120 + i * 100} 1080 L ${120 + i * 100} 1095`} mulai={K.lari - 10 + i} lama={4} tebal={3} />
        ))}
        <TegarPixel x={px} y={956} tinggi={110} lari={f < K.cepat} mulai={K.lari - 6} />
        <TegarPixel x={px} y={1076} tinggi={110} lari={f < K.cepat} mulai={K.lari - 6} />
      </Svg>
      <Layar x={80} y={480} w={410} h={300} mulai={0}>
        <Video />
      </Layar>
      <Layar x={530} y={480} w={410} h={300} mulai={4}>
        <Video />
      </Layar>
      {f >= K.kencang - 8 ? <Tulis teks={`${fps(60)} FPS`} mulai={K.kencang - 8} x={285} y={410} ukuran={44} rata="center" ukur hurufPerFrame={9} /> : null}
      {f >= K.kencang - 8 ? <Tulis teks={`${fps(120)} FPS`} mulai={K.kencang - 8} x={735} y={410} ukuran={44} rata="center" ukur hurufPerFrame={9} /> : null}
      <Tulis teks="60 FPS" mulai={K.lari} x={110} y={900} ukuran={28} ukur />
      <Tulis teks="120 FPS" mulai={K.lari} x={110} y={1020} ukuran={28} ukur />
      <Tulis teks="!?" mulai={K.cepat} x={880} y={860} ukuran={80} hurufPerFrame={1} />
      <Bintang x={860} y={1000} mulai={K.cepat} />
    </Stasiun>
  );
};

// ---------- ST 2: judul Δt ----------
const St2: React.FC = () => (
  <Stasiun i={1}>
    <Svg>
      <Garis d="M 540 120 L 540 1080" mulai={K.jawabannya + 10} lama={14} tebal={2} putus />
      <Garis d="M 700 470 Q 820 520 800 660" mulai={K.delta + 10} lama={10} tebal={4} />
      <Garis d="M 785 640 L 800 662 L 818 640" mulai={K.delta + 18} lama={4} tebal={4} />
    </Svg>
    <Tulis teks="Δt" mulai={K.delta} x={540} y={170} ukuran={360} warna={W.ungu} rata="center" hurufPerFrame={0.4} />
    <Tulis teks="Δt = waktu antar-frame" mulai={K.delta + 16} x={540} y={680} ukuran={58} warna={W.ungu} rata="center" />
    <Tulis teks="delta time" mulai={K.delta + 6} x={540} y={790} ukuran={44} rata="center" ukur />
    <KotakJudul no={1} judul="DELTA TIME" mulai={K.delta + 10} y={1100} />
    <Narator x={210} bawah={1180} tinggi={300} mulai={K.jawabannya + 8} selesai={STASIUN[2] + 20} />
  </Stasiun>
);

// ---------- ST 3: frame & FPS ----------
const KARTU = [0, 1, 2, 3, 4, 5].map((i) => ({ x: 90 + (i % 3) * 300, y: 180 + Math.floor(i / 3) * 380, f: 30 + i * 15 }));
const St3: React.FC = () => {
  const f = useCurrentFrame();
  const angkat = spring({ frame: f - K.frame, fps: 30, config: { damping: 14 } });
  const hitung = Math.round(interpolate(f, [K.fps, K.fps + 30], [1, 60], klem));
  return (
    <Stasiun i={2}>
      {KARTU.map((k, i) => {
        const mulai = K.menggambar + i * 6;
        if (f < mulai) return null;
        const ini = i === 1 && f >= K.frame;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: k.x,
              top: k.y - (ini ? 40 * angkat : 0),
              width: 250,
              height: 340,
              border: `3px solid ${W.garis}`,
              transform: `rotate(${ini ? -4 * angkat : (i % 2 ? 1.5 : -1.5)}deg) scale(${ini ? 1 + 0.08 * angkat : 1})`,
              boxShadow: ini ? "0 18px 40px rgba(0,0,0,0.4)" : "none",
              background: W.meja,
              overflow: "hidden",
              opacity: maju(f, mulai, 6),
              zIndex: ini ? 5 : 1,
            }}
          >
            <Video frame={k.f} />
          </div>
        );
      })}
      <Tulis teks="← 1 frame" mulai={K.frame + 4} x={650} y={170} ukuran={50} />
      <Tulis teks={`${hitung} frame / detik`} mulai={K.fps} x={540} y={960} ukuran={64} rata="center" ukur hurufPerFrame={9} />
      <Tulis teks="FPS = frames per second" mulai={K.fps + 6} x={540} y={1050} ukuran={44} rata="center" warna={W.ungu} />
      <KotakJudul no={2} judul="FRAME" mulai={K.menggambar + 20} y={1130} />
    </Stasiun>
  );
};

// ---------- ST 4: masalah (penggaris) ----------
const UNIT = 26; // px per langkah
const Penggaris: React.FC<{ y: number; mulai: number }> = ({ y, mulai }) => (
  <>
    <Garis d={`M 80 ${y} L 940 ${y}`} mulai={mulai} lama={10} tebal={4} />
    {Array.from({ length: 34 }, (_, i) => (
      <Garis key={i} d={`M ${80 + i * UNIT} ${y} L ${80 + i * UNIT} ${y + (i % 5 === 0 ? 22 : 12)}`} mulai={mulai + 4 + i * 0.3} lama={3} tebal={2} />
    ))}
  </>
);
const St4: React.FC = () => {
  const f = useCurrentFrame();
  // langkah diskret: 5 unit tiap "frame" (1 frame gambar = 4 frame video, supaya terlihat)
  const langkah60 = Math.min(6, Math.max(0, Math.floor((f - K.lima) / 6)));
  const langkah120 = Math.min(12, Math.max(0, Math.floor((f - K.k120) / 3)));
  return (
    <Stasiun i={3}>
      <Svg>
        <Penggaris y={480} mulai={K.misalnya} />
        <Penggaris y={860} mulai={K.misalnya + 8} />
        {Array.from({ length: langkah60 }, (_, i) => (
          <circle key={`a${i}`} cx={100 + (i + 1) * 5 * UNIT * 0.5} cy={500} r={6} fill={W.garis} />
        ))}
        {Array.from({ length: langkah120 }, (_, i) => (
          <circle key={`b${i}`} cx={100 + (i + 1) * 5 * UNIT * 0.5} cy={880} r={6} fill={W.ungu} />
        ))}
        <TegarPixel x={100 + langkah60 * 5 * UNIT * 0.5} y={476} tinggi={110} mulai={K.misalnya + 6} />
        <TegarPixel x={100 + langkah120 * 5 * UNIT * 0.5} y={856} tinggi={110} lari={f < K.k120 + 36} mulai={K.misalnya + 12} />
      </Svg>
      <Tulis teks="60 FPS" mulai={K.misalnya + 4} x={90} y={300} ukuran={36} ukur />
      <Tulis teks="120 FPS" mulai={K.misalnya + 12} x={90} y={680} ukuran={36} ukur />
      <Tulis teks="5 langkah × 60 = 300" mulai={K.lima + 10} x={90} y={540} ukuran={48} />
      <Tulis teks="5 × 120 = 600 → 2× lebih jauh" mulai={K.k120 + 12} x={90} y={920} ukuran={48} warna={W.ungu} />
      <KotakJudul no={3} judul="MASALAH" mulai={K.misalnya + 10} y={1100} />
    </Stasiun>
  );
};

// ---------- ST 5: contoh nyata (Dark Souls II, teks saja) ----------
const Pedang: React.FC<{ x: number; mulai: number; retak?: number }> = ({ x, mulai, retak }) => (
  <>
    <Garis d={`M ${x} 900 L ${x} 520 L ${x + 14} 470 L ${x + 28} 520 L ${x + 28} 900 Z M ${x - 40} 900 L ${x + 68} 900 M ${x + 6} 900 L ${x + 6} 990 L ${x + 22} 990 L ${x + 22} 900`} mulai={mulai} lama={14} tebal={4} />
    {retak !== undefined ? <Garis d={`M ${x - 2} 620 L ${x + 16} 650 L ${x + 6} 680 L ${x + 30} 720`} mulai={retak} lama={6} tebal={5} /> : null}
  </>
);
const St5: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [K.dark, K.patch], [0, 1], klem);
  const bar30 = 1 - 0.3 * t;
  const bar60 = 1 - 0.6 * t;
  const cap = spring({ frame: f - K.patch, fps: 30, config: { damping: 9, mass: 0.6 } });
  const getar = f >= K.patch && f < K.patch + 6 ? (f % 2 ? 5 : -5) : 0;
  return (
    <Stasiun i={4}>
      <div style={{ position: "absolute", inset: 0, transform: `translate(${getar}px, ${getar}px)` }}>
        <Svg>
          <Garis d="M 80 170 L 940 170 L 940 400 L 80 400 Z" mulai={K.sungguhan} lama={12} tebal={4} />
          <Pedang x={300} mulai={K.dark} />
          <Pedang x={700} mulai={K.dark + 6} retak={K.kerusakannya + 4} />
          <rect x={220} y={1030} width={200} height={26} fill="none" stroke={W.garis} strokeWidth={3} />
          <rect x={222} y={1032} width={196 * bar30} height={22} fill={W.garis} opacity={0.85} />
          <rect x={620} y={1030} width={200} height={26} fill="none" stroke={W.garis} strokeWidth={3} />
          <rect x={622} y={1032} width={196 * bar60} height={22} fill={W.ungu} opacity={0.9} />
        </Svg>
        <Tulis teks="ARSIP · Dark Souls II (2014–2015)" mulai={K.sungguhan + 6} x={110} y={200} ukuran={40} ukur hurufPerFrame={3} />
        <Tulis teks="daya tahan senjata ikut FPS" mulai={K.k60} x={110} y={290} ukuran={52} hurufPerFrame={2} />
        <Tulis teks="30 FPS" mulai={K.dark + 10} x={320} y={1070} ukuran={34} rata="center" ukur />
        <Tulis teks="60 FPS" mulai={K.k60} x={720} y={1070} ukuran={34} rata="center" ukur />
        <Tulis teks="sumber: VideoGamer · Softpedia · PC Gamer" mulai={K.kerusakannya} x={110} y={1140} ukuran={22} ukur hurufPerFrame={6} />
        {f >= K.patch ? (
          <div
            style={{
              position: "absolute",
              left: 540,
              top: 600,
              transform: `translate(-50%, -50%) rotate(-14deg) scale(${2.2 - 1.2 * cap})`,
              opacity: Math.min(1, cap * 1.6),
              border: `8px solid ${W.merah}`,
              outline: `3px solid ${W.merah}`,
              outlineOffset: 6,
              color: W.merah,
              fontFamily: FONT_UKUR,
              fontWeight: 700,
              fontSize: 120,
              letterSpacing: 10,
              padding: "6px 34px",
            }}
          >
            PATCH
          </div>
        ) : null}
      </div>
    </Stasiun>
  );
};

// ---------- ST 6: solusi ----------
const St6: React.FC = () => {
  const f = useCurrentFrame();
  const n120 = Math.min(24, Math.max(0, Math.floor((f - K.cepat2) / 2)));
  const n60 = Math.min(12, Math.max(0, Math.floor((f - K.lambat) / 3)));
  const ujung = 100 + 24 * 31;
  return (
    <Stasiun i={5}>
      <Svg>
        <Garis d="M 100 600 L 860 600 M 100 900 L 860 900" mulai={K.dikali + 6} lama={10} tebal={3} />
        <Garis d={`M ${ujung} 560 L ${ujung} 940`} mulai={K.dikali + 10} lama={8} tebal={3} putus />
        {Array.from({ length: n120 }, (_, i) => (
          <circle key={`a${i}`} cx={100 + (i + 1) * 31} cy={600} r={5} fill={W.ungu} />
        ))}
        {Array.from({ length: n60 }, (_, i) => (
          <circle key={`b${i}`} cx={100 + (i + 1) * 62} cy={900} r={8} fill={W.garis} />
        ))}
        <TegarPixel x={100 + n120 * 31} y={592} tinggi={100} mulai={K.cepat2 - 4} />
        <TegarPixel x={100 + n60 * 62} y={892} tinggi={100} mulai={K.lambat - 4} />
        {f >= K.sama ? <Garis d={`M 100 1000 L ${ujung} 1000 M 100 1030 L ${ujung} 1030`} mulai={K.sama} lama={8} tebal={5} warna={W.ungu} /> : null}
        <Garis d={`M ${ujung + 20} 990 L ${ujung + 40} 1015 L ${ujung + 80} 965`} mulai={K.sama + 6} lama={6} tebal={7} warna={W.ungu} />
      </Svg>
      <Tulis teks="jarak = kecepatan × Δt" mulai={K.dikali} x={540} y={250} ukuran={84} warna={W.ungu} rata="center" hurufPerFrame={1.4} />
      <Tulis teks="120 FPS · Δt = 1/120 dtk" mulai={K.cepat2} x={100} y={500} ukuran={38} ukur />
      <Tulis teks="60 FPS · Δt = 1/60 dtk" mulai={K.lambat} x={100} y={800} ukuran={38} ukur />
      <Tulis teks="sama jauh ✓" mulai={K.sama + 4} x={540} y={1060} ukuran={56} rata="center" warna={W.ungu} />
      <Bintang x={860} y={940} mulai={K.sama + 6} />
    </Stasiun>
  );
};

// ---------- ST 7: kendala 15 FPS ----------
const St7: React.FC = () => {
  const f = useCurrentFrame();
  // pelari patah-patah: posisi hanya berubah tiap 6 frame (±5 FPS terlihat)
  const fq = Math.floor((f - K.lemah) / 6) * 6;
  const px = interpolate(fq, [0, K.patah - K.lemah + 10], [140, 860], klem);
  return (
    <Stasiun i={6}>
      <Svg>
        <Monitor x={210} y={200} w={620} h={420} mulai={K.tapi} />
        <Garis d="M 100 960 L 900 960 M 870 930 L 870 990" mulai={K.lemah - 10} lama={8} tebal={4} />
        <Garis d="M 640 700 L 800 700 L 800 780 L 640 780 Z" mulai={K.menambah - 6} lama={8} tebal={4} />
        <Garis d="M 812 690 L 852 730 M 852 690 L 812 730" mulai={K.menambah + 8} lama={5} tebal={6} warna={W.ungu} />
        {f >= K.lemah ? <TegarPixel x={px} y={956} tinggi={110} mulai={K.lemah} /> : null}
        <Garis d="M 150 1030 L 930 1034 L 926 1160 L 300 1156 L 250 1200 L 256 1156 L 152 1156 Z" mulai={K.berapa} lama={14} tebal={4} />
      </Svg>
      <Layar x={210} y={200} w={620} h={420} mulai={K.tapi}>
        <Sequence from={K.tapi} layout="none">
          <Video patah={2} />
        </Sequence>
      </Layar>
      <Tulis teks="15 FPS" mulai={K.tapi + 6} x={520} y={130} ukuran={52} rata="center" ukur />
      <Tulis teks="+Δt" mulai={K.menambah - 2} x={720} y={708} ukuran={52} rata="center" warna={W.ungu} />
      <Tulis teks="tetap sampai, tapi patah-patah" mulai={K.patah - 10} x={540} y={850} ukuran={50} rata="center" />
      <Tulis teks="Tulis di komentar ↓" mulai={K.berapa + 12} x={540} y={1060} ukuran={56} rata="center" />
    </Stasiun>
  );
};

/** Lembar cetak biru + semua stasiun, digeser kamera. */
export const LembarBiru: React.FC = () => {
  const f = useCurrentFrame();
  const y = kameraY(f);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 1080,
        height: T * 7 + 600,
        transform: `translateY(${-y}px)`,
        backgroundColor: W.kertas,
        backgroundImage: `linear-gradient(rgba(42,88,166,0.55) 2px, transparent 2px), linear-gradient(90deg, rgba(42,88,166,0.55) 2px, transparent 2px), linear-gradient(rgba(42,88,166,0.28) 1px, transparent 1px), linear-gradient(90deg, rgba(42,88,166,0.28) 1px, transparent 1px)`,
        backgroundSize: "120px 120px, 120px 120px, 30px 30px, 30px 30px",
      }}
    >
      <St1 />
      <St2 />
      <St3 />
      <St4 />
      <St5 />
      <St6 />
      <St7 />
    </div>
  );
};

// ---------- Kartu penutup ----------
export const KartuPenutup: React.FC = () => {
  const f = useCurrentFrame();
  if (f < PENUTUP) return null;
  const a = maju(f, PENUTUP, 6);
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 600, background: W.kertas, opacity: a }}>
      <Tulis teks="Frame boleh beda," mulai={PENUTUP + 4} x={540} y={320} ukuran={84} rata="center" hurufPerFrame={2} />
      <Tulis teks="waktunya harus sama." mulai={PENUTUP + 14} x={540} y={430} ukuran={84} rata="center" warna={W.ungu} hurufPerFrame={2} />
      <Bintang x={830} y={420} mulai={PENUTUP + 30} ukuran={40} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 620, textAlign: "center", opacity: maju(f, PENUTUP + 18, 10) }}>
        <div style={{ fontFamily: FONT_TEGAR, fontWeight: 800, fontSize: 120, color: W.garis, lineHeight: 1 }}>
          TV<span style={{ color: W.ungu }}>.</span>
        </div>
        <div style={{ display: "inline-block", marginTop: 24, background: W.unguTegar, color: "#FFFFFF", fontFamily: FONT_TEGAR, fontWeight: 800, fontSize: 46, padding: "10px 34px", borderRadius: 999 }}>
          Tegar Virdan
        </div>
        <div style={{ marginTop: 22, fontFamily: FONT_TEGAR, fontWeight: 600, fontSize: 30, color: W.garis, opacity: 0.8 }}>{SERI}</div>
      </div>
      <Narator x={790} bawah={1240} tinggi={330} mulai={PENUTUP} selesai={DURASI + 20} pose="keren" />
      {/* sumber gameplay: Meowtroblast, game milik Tegar */}
      <div style={{ position: "absolute", left: 80, top: 905, width: 470, opacity: maju(f, PENUTUP + 10, 10), transform: `translateY(${(1 - maju(f, PENUTUP + 10, 10)) * 30}px)` }}>
        <div style={{ fontFamily: FONT_UKUR, fontSize: 22, letterSpacing: 2, color: W.garis, opacity: 0.8 }}>GAMEPLAY DI VIDEO INI</div>
        <Img src={staticFile(`${NAMA}/aset/gambar/logo-meowtroblast.png`)} style={{ width: 300, marginTop: 8 }} />
        <div style={{ fontFamily: FONT, fontSize: 34, color: W.garis, marginTop: 4 }}>
          {MEOWTROBLAST.judul} · {MEOWTROBLAST.oleh}
        </div>
        {MEOWTROBLAST.tautan ? <div style={{ fontFamily: FONT_UKUR, fontSize: 24, color: W.ungu, marginTop: 4 }}>{MEOWTROBLAST.tautan}</div> : null}
      </div>
      <div style={{ position: "absolute", left: 90, top: 1250, fontFamily: FONT, fontSize: 26, color: W.garis, opacity: 0.6 * maju(f, PENUTUP + 20, 10) }}>
        Musik: Juhani Junkala (CC0) · Efek: ElevenLabs
      </div>
    </div>
  );
};

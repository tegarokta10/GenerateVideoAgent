import React from "react";
import { Img, interpolate, Easing, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ASET, BABAK, GAYA, KARTU_PENUTUP_MULAI, f, mulutTerbuka, pegas } from "../gaya";

type Pose = "bicara" | "hook" | "keren";
type Tata = "tengah" | "kiri" | "penutup";

/** Pose karakter (detik mulai). `bicara` = pasangan bicara/diam dengan gerak mulut. */
const JADWAL_POSE: { dari: number; pose: Pose }[] = [
  { dari: 0, pose: "hook" },
  { dari: BABAK.sejarah[0], pose: "bicara" },
  { dari: BABAK.kendala[0], pose: "hook" },
  { dari: 63.7, pose: "bicara" },
  { dari: BABAK.pesan[0], pose: "keren" },
  { dari: 98.2, pose: "bicara" },
  { dari: KARTU_PENUTUP_MULAI, pose: "keren" },
];

/** Posisi karakter (detik mulai). */
const JADWAL_TATA: { dari: number; tata: Tata }[] = [
  { dari: 0, tata: "tengah" },
  { dari: BABAK.sejarah[0], tata: "kiri" },
  { dari: BABAK.pesan[0], tata: "tengah" },
  { dari: BABAK.ajakan[0], tata: "kiri" },
  { dari: KARTU_PENUTUP_MULAI, tata: "penutup" },
];

/** cx = pusat X, atas = Y atas kotak, ukuran = sisi kotak (gambar persegi 1254 px). */
const TATA: Record<Tata, { cx: number; atas: number; ukuran: number }> = {
  tengah: { cx: 540, atas: 500, ukuran: 740 },
  // Jalur karakter Y 860–1310: tidak menabrak kartu (≤800) maupun caption (≥1330)
  kiri: { cx: 540, atas: 860, ukuran: 450 }, // di bawah kartu, di atas caption (bawah ±1310)
  penutup: { cx: 850, atas: 1110, ukuran: 360 },
};

/** Titik loncat kecil 24 px tiap ganti adegan. */
const LONCAT = [
  BABAK.sejarah[0], 8.16, 14.94, 19.38, 24.68, 30.0, 34.18, BABAK.dampak[0], 43.28, 46.58, 51.02,
  54.72, BABAK.kendala[0], 63.8, BABAK.pasar[0], 70.32, 74.84, 78.36, 81.86, BABAK.pesan[0], 91.4,
  95.0, 98.3, 101.72, BABAK.ajakan[0], KARTU_PENUTUP_MULAI,
];

/** Topeng elips area mulut (posisi dari gambar 1254 px: pusat ±597,657). */
const TOPENG_MULUT =
  "radial-gradient(ellipse 7.6% 6.4% at 47.6% 52.4%, #000 65%, transparent 100%)";

const cariIndeks = <T extends { dari: number }>(jadwal: T[], t: number): number => {
  let i = 0;
  jadwal.forEach((j, k) => {
    if (t >= j.dari) i = k;
  });
  return i;
};

const gambar = (src: string, op: number, gaya: React.CSSProperties = {}) => (
  <Img
    src={staticFile(src)}
    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", opacity: op, ...gaya }}
  />
);

export const KarakterTegar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // --- Posisi (diinterpolasi inOut cubic selama 0,5 dtk) ---
  const it = cariIndeks(JADWAL_TATA, t);
  const sekarang = TATA[JADWAL_TATA[it].tata];
  const sebelum = TATA[JADWAL_TATA[Math.max(0, it - 1)].tata];
  const p = interpolate(t, [JADWAL_TATA[it].dari, JADWAL_TATA[it].dari + 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const campur = (a: number, b: number) => a + (b - a) * (it === 0 ? 1 : p);
  const cx = campur(sebelum.cx, sekarang.cx);
  const atas = campur(sebelum.atas, sekarang.atas);
  const ukuran = campur(sebelum.ukuran, sekarang.ukuran);

  // --- Pose (crossfade 0,2 dtk) ---
  const ip = cariIndeks(JADWAL_POSE, t);
  const poseKini = JADWAL_POSE[ip].pose;
  const posePrev = JADWAL_POSE[Math.max(0, ip - 1)].pose;
  const pp = ip === 0 ? 1 : interpolate(t, [JADWAL_POSE[ip].dari, JADWAL_POSE[ip].dari + 0.2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opPose = (pose: Pose) => (pose === poseKini ? pp : 0) + (pose === posePrev && ip > 0 ? 1 - pp : 0);

  // --- Gerak: masuk dari bawah, melayang, miring, loncat ---
  const masuk = pegas(frame, 0);
  const offsetMasuk = (1 - masuk) * 700;
  const melayang = Math.sin(frame / 20) * 8;
  const miring = Math.sin(frame / 30) * 1.5;
  let loncat = 0;
  for (const d of LONCAT) {
    const k = frame - f(d);
    if (k >= 0 && k < 14) loncat = -24 * Math.sin((Math.PI * k) / 14);
  }
  const glow = 0.3 + 0.12 * Math.sin(frame / 15);
  const mulutTutup = !mulutTerbuka(t);

  return (
    <div
      style={{
        position: "absolute",
        left: cx - ukuran / 2,
        top: atas + offsetMasuk + melayang + loncat,
        width: ukuran,
        height: ukuran,
        transform: `rotate(${miring}deg)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -ukuran * 0.08,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${GAYA.primary} 0%, transparent 68%)`,
          opacity: glow,
        }}
      />
      {/* Bawah badan terpotong rata → dipudarkan (tanpa pill nama, permintaan Tegar) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          WebkitMaskImage: "linear-gradient(to bottom, #000 74%, transparent 97%)",
          maskImage: "linear-gradient(to bottom, #000 74%, transparent 97%)",
        }}
      >
        {opPose("bicara") > 0 && (
          <div style={{ position: "absolute", inset: 0, opacity: opPose("bicara") }}>
            {gambar(ASET.bicara, 1)}
            {/* Hanya area mulut dari pose diam yang ditumpuk (goresan lain sedikit beda) */}
            {gambar(ASET.diam, mulutTutup ? 1 : 0, { WebkitMaskImage: TOPENG_MULUT, maskImage: TOPENG_MULUT })}
          </div>
        )}
        {opPose("hook") > 0 && gambar(ASET.hook, opPose("hook"))}
        {opPose("keren") > 0 && gambar(ASET.keren, opPose("keren"))}
      </div>

    </div>
  );
};

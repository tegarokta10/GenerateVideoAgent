// Level platformer doodle (orisinal) dalam koordinat lokal 800 x 460.
// Platform kiri 0–420, jurang berduri 420–560, platform kanan 560–800. Tepi tebing di (420, 300).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Goresan, klem, maju } from "./alat";
import { W } from "./gaya";

export const TEPI = { x: 420, y: 300 };
export const SEBERANG = { x: 560, y: 320 };
export const LEBAR_ZONA = 55;

type Props = {
  mulai: number;
  /** Frame munculnya zona coyote; `null` = tidak ada zona. */
  zona?: number | null;
  /** Frame koin diambil (hilang + "+3"). */
  koinDiambil?: number;
};

const Koin: React.FC<{ x: number; y: number; f: number; mulai: number; diambil?: number }> = ({ x, y, f, mulai, diambil }) => {
  if (f < mulai) return null;
  const hilang = diambil !== undefined ? interpolate(f, [diambil, diambil + 8], [1, 0], klem) : 1;
  if (hilang <= 0) return null;
  const putar = Math.abs(Math.cos(f / 7 + x));
  const naik = diambil !== undefined && f > diambil ? (f - diambil) * 3 : 0;
  return (
    <g transform={`translate(${x} ${y - naik}) scale(${putar * hilang} ${hilang})`}>
      <circle r={16} fill={W.kuning} stroke={W.tinta} strokeWidth={4} />
      <path d="M 0 -8 L 0 8" stroke={W.tinta} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
};

export const LevelGame: React.FC<Props> = ({ mulai, zona = null, koinDiambil }) => {
  const f = useCurrentFrame();
  const geserAwan = ((f * 0.6) % 900) - 100;
  const musuhX = 690 + Math.sin(f / 18) * 55;
  const zonaAlfa = zona !== null ? maju(f, zona, 8) * (0.55 + 0.25 * Math.sin(f / 5)) : 0;
  return (
    <g>
      {/* langit: matahari & awan bergeser (paralaks) */}
      <Goresan d="M 720 70 A 30 30 0 1 1 719.9 70 M 720 22 L 720 8 M 760 36 L 770 26 M 680 36 L 670 26 M 774 70 L 790 70" mulai={mulai} lama={8} tebal={4} />
      {f >= mulai + 4 ? (
        <g transform={`translate(${geserAwan} 0)`} fill="none" stroke={W.tinta} strokeWidth={4} strokeLinecap="round">
          <path d="M 40 110 Q 55 85 85 98 Q 105 75 135 95 Q 160 95 152 118 L 50 118 Q 28 116 40 110" fill="#FFFFFF" />
        </g>
      ) : null}
      {f >= mulai + 4 ? (
        <g transform={`translate(${geserAwan * 0.5 + 300} 30)`} fill="none" stroke={W.tinta} strokeWidth={3.5} strokeLinecap="round">
          <path d="M 40 110 Q 55 90 80 100 Q 98 82 122 98 Q 142 98 136 116 L 48 116 Q 30 114 40 110" fill="#FFFFFF" />
        </g>
      ) : null}
      {/* bukit jauh */}
      <Goresan d="M 0 250 Q 90 170 180 240 Q 260 160 360 235 Q 460 150 560 230 Q 660 170 800 240" mulai={mulai + 2} lama={10} warna="rgba(82,33,230,0.45)" tebal={4} />
      {/* platform kiri: permukaan + badan berpola blok */}
      <Goresan d={`M 0 ${TEPI.y} L ${TEPI.x} ${TEPI.y} L ${TEPI.x} 460`} mulai={mulai + 3} lama={8} warna={W.ungu} tebal={7} />
      {f >= mulai + 8 ? (
        <g stroke="rgba(82,33,230,0.35)" strokeWidth={3} fill="none">
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={`h${i}`} d={`M 0 ${TEPI.y + 32 + i * 32} L ${TEPI.x} ${TEPI.y + 32 + i * 32}`} />
          ))}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={`v${i}`} d={`M ${30 + i * 70 + ((i % 2) * 35)} ${TEPI.y} L ${30 + i * 70 + ((i % 2) * 35)} 460`} />
          ))}
        </g>
      ) : null}
      {/* rumput */}
      <Goresan d="M 40 300 L 46 286 L 52 300 M 150 300 L 156 284 L 162 300 M 290 300 L 296 287 L 302 300 M 380 300 L 386 288 L 392 300" mulai={mulai + 8} lama={6} warna={W.ungu} tebal={4} />
      {/* jurang berduri */}
      <Goresan d="M 420 450 L 437 420 L 455 450 L 472 420 L 490 450 L 507 420 L 525 450 L 542 420 L 560 450" mulai={mulai + 6} lama={8} warna={W.merah} tebal={5} />
      {/* platform kanan */}
      <Goresan d={`M ${SEBERANG.x} 460 L ${SEBERANG.x} ${SEBERANG.y} L 800 ${SEBERANG.y}`} mulai={mulai + 5} lama={8} warna={W.ungu} tebal={7} />
      {f >= mulai + 10 ? (
        <g stroke="rgba(82,33,230,0.35)" strokeWidth={3}>
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M ${SEBERANG.x} ${SEBERANG.y + 34 + i * 34} L 800 ${SEBERANG.y + 34 + i * 34}`} />
          ))}
        </g>
      ) : null}
      {/* bendera finish */}
      <Goresan d="M 775 320 L 775 210 M 775 212 L 735 228 L 775 244" mulai={mulai + 9} lama={8} tebal={5} />
      {/* musuh kecil berjalan */}
      {f >= mulai + 10 ? (
        <g transform={`translate(${musuhX} ${SEBERANG.y - 22})`} stroke={W.tinta} strokeWidth={4} fill="#FFFFFF">
          <path d="M -24 20 Q -26 -20 0 -22 Q 26 -20 24 20 Z" />
          <path d="M -9 -4 L -9 2 M 9 -4 L 9 2" strokeLinecap="round" />
          <path d="M -14 20 L -18 26 M 14 20 L 18 26" strokeLinecap="round" />
        </g>
      ) : null}
      {/* koin di atas jurang */}
      <Koin x={460} y={205} f={f} mulai={mulai + 10} diambil={koinDiambil} />
      <Koin x={492} y={178} f={f} mulai={mulai + 11} diambil={koinDiambil !== undefined ? koinDiambil + 3 : undefined} />
      <Koin x={524} y={205} f={f} mulai={mulai + 12} diambil={koinDiambil !== undefined ? koinDiambil + 6 : undefined} />
      {koinDiambil !== undefined && f > koinDiambil && f < koinDiambil + 30 ? (
        <text x={540} y={150 - (f - koinDiambil)} fontSize={34} fontWeight={700} fill={W.ungu} opacity={1 - (f - koinDiambil) / 30}>
          +3
        </text>
      ) : null}
      {/* zona coyote: area merah di luar tepi, lompat masih diterima */}
      {zonaAlfa > 0 ? (
        <g opacity={zonaAlfa}>
          <rect x={TEPI.x} y={TEPI.y - 120} width={LEBAR_ZONA} height={120} fill="rgba(226,59,46,0.22)" stroke={W.merah} strokeWidth={4} strokeDasharray="10 8" />
          <text x={TEPI.x - 4} y={TEPI.y - 132} fontSize={28} fontWeight={700} fill={W.merah}>
            zona coyote
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Posisi pahlawan: lari ke tepi, masuk zona, lalu melompat ke seberang (atau jatuh). */
export const jalurLompat = (
  f: number,
  w: { mulaiLari: number; diTepi: number; lompat: number; mendarat: number; jatuh?: boolean },
) => {
  if (f < w.diTepi) {
    return { x: interpolate(f, [w.mulaiLari, w.diTepi], [60, TEPI.x], klem), y: TEPI.y, pose: "lari" as const };
  }
  if (f < w.lompat) {
    // lewat tepi, masih di zona coyote (melambat, kaki di udara)
    const p = interpolate(f, [w.diTepi, w.lompat], [0, 1], klem);
    return { x: TEPI.x + LEBAR_ZONA * 0.7 * p, y: TEPI.y + (w.jatuh ? 4 * p : 0), pose: "lari" as const };
  }
  if (w.jatuh) {
    const p = interpolate(f, [w.lompat, w.lompat + 18], [0, 1], { ...klem });
    return { x: TEPI.x + LEBAR_ZONA * 0.7 + 30 * p, y: TEPI.y + 150 * p * p, pose: "jatuh" as const };
  }
  const p = interpolate(f, [w.lompat, w.mendarat], [0, 1], klem);
  const x = TEPI.x + LEBAR_ZONA * 0.7 + (SEBERANG.x + 70 - TEPI.x - LEBAR_ZONA * 0.7) * p;
  const y = TEPI.y + (SEBERANG.y - TEPI.y) * p - Math.sin(Math.PI * p) * 150;
  return { x, y, pose: p < 1 ? ("lompat" as const) : ("diam" as const) };
};

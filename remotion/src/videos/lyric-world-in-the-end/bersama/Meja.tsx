import React from "react";
import { W } from "../gaya";
import { Sosok } from "./Sosok";

/** Tempat duduk kiri ke kanan; siapa: 0 Ayah, 1 Ibu, 2 Adik, 3 Si Bungsu, -1 dia. Urutannya sama dengan rasi di adegan 7. */
export const KURSI = [
  { siapa: 0, x: 150, tinggi: 320 },
  { siapa: 3, x: 345, tinggi: 205 },
  { siapa: -1, x: 540, tinggi: 305 },
  { siapa: 2, x: 735, tinggi: 250 },
  { siapa: 1, x: 930, tinggi: 290 },
];
export const MEJA_Y = 900;
/** Ponsel yang bersandar di gelas, dalam koordinat dunia ruang makan. */
export const PONSEL = { x: 640, y: 852, lebar: 46, tinggi: 84 };

/** Meja makan untuk lima orang, dilihat dari depan. Dipakai di adegan 11, 18, 24. */
export const Meja: React.FC<{
  /** Kehadiran tiap kursi 0..1, urutan KURSI. */
  hadir: number[];
  kayu?: string;
  kursi?: string;
  orang?: string;
  piring?: string;
  tunduk?: number;
  /** Gerak kepala tiap orang (derajat), urutan KURSI. */
  gerak?: number[];
}> = ({ hadir, kayu = "#17402B", kursi = "#3F6B52", orang = W.gelap, piring = "#F1F7EE", tunduk = 0, gerak = [] }) => (
  <g>
    {KURSI.map((k, i) => {
      const h = 130 + k.tinggi * 0.3;
      return (
        <g key={k.siapa}>
          <path
            d={`M${k.x - 62} 1170V${MEJA_Y - h + 18}q0 -18 18 -18h88q18 0 18 18V1170M${k.x - 62} ${MEJA_Y - h + 62}h124M${k.x - 62} ${MEJA_Y - h + 112}h124`}
            fill="none"
            stroke={kursi}
            strokeWidth={13}
            strokeLinecap="round"
          />
          {hadir[i] > 0 ? (
            <Sosok x={k.x} y={MEJA_Y + 10} tinggi={k.tinggi} pose="duduk" warna={orang} opacity={hadir[i]} tunduk={(k.siapa === -1 ? tunduk : 0) + (gerak[i] ?? 0)} />
          ) : null}
        </g>
      );
    })}
    <path d="M104 918V1180M976 918V1180" stroke={kayu} strokeWidth={30} />
    <rect x={44} y={MEJA_Y} width={992} height={34} rx={10} fill={kayu} />
    {KURSI.map((k, i) => (
      <g key={k.siapa} transform={`translate(${k.x} ${MEJA_Y - 7})`}>
        <ellipse rx={56} ry={10} fill={piring} />
        <ellipse cy={-2} rx={38} ry={5} fill={kayu} opacity={0.22} />
        {hadir[i] > 0 ? <path d="M-30 -3Q-18 -26 2 -23Q24 -22 30 -3Z" fill="#7FA58A" opacity={hadir[i]} /> : null}
      </g>
    ))}
    <path d={`M${PONSEL.x + 20} ${MEJA_Y}l-4 -70h44l-4 70z`} fill={piring} opacity={0.5} />
    <rect x={PONSEL.x - PONSEL.lebar / 2} y={PONSEL.y - PONSEL.tinggi / 2} width={PONSEL.lebar} height={PONSEL.tinggi + 6} rx={5} fill={W.gelap} />
  </g>
);

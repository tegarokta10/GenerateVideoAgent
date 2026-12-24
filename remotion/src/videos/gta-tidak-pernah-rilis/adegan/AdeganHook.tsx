import React from "react";
import { AbsoluteFill } from "remotion";
import { KotaSenja } from "../components/Latar";
import { Babak, useDetik } from "../components/Elemen";
import { BABAK, GAYA, antara } from "../gaya";

/** 0–4,7 dtk: kota senja retak jadi wireframe + tanda ✕, lalu memudar (vignette). Di belakang karakter. */
export const AdeganHook: React.FC = () => {
  const { t } = useDetik();
  const wire = antara(t, 0.6, 1.3); // "nggak pernah ada"
  const silang = antara(t, 1.0, 1.6);
  const gelap = antara(t, 2.82, 4.4); // "mungkin ikut hilang"
  return (
    <Babak dari={BABAK.hook[0]} sampai={BABAK.hook[1] + 0.2}>
      <AbsoluteFill style={{ transform: `scale(${1 + 0.06 * antara(t, 0, 4.7)})` }}>
        <KotaSenja wireframe={wire} atas={620} geser={-t * 6} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <g stroke={GAYA.secondary} strokeWidth={34} strokeLinecap="round" opacity={0.9}>
            <line x1={170} y1={560} x2={170 + 740 * silang} y2={560 + 560 * silang} />
            <line x1={910} y1={560} x2={910 - 740 * silang} y2={560 + 560 * silang} />
          </g>
        </svg>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 50%, transparent 30%, ${GAYA.tinta} 85%)`,
          opacity: gelap * 0.9,
        }}
      />
    </Babak>
  );
};

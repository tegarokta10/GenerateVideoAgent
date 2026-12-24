import React from "react";
import { AbsoluteFill } from "remotion";
import { L, W, alfa } from "../gaya";
import { energi } from "../waktu";

/** Cahaya latar tiap adegan: [frame, x, y, kuat]. Satu sumber cahaya hijau, tidak pernah dari semua tepi. */
const CAHAYA: [number, number, number, number][] = [
  [0, 540, 620, 0.75], [64, 540, 620, 0.34], [170, 540, 620, 0.3], [196, 540, 620, 0],
  [222, 540, 420, 0.14], [272, 540, 420, 0.3], [403, 540, 420, 0.3], [437, 540, 700, 0.16],
  [640, 540, 700, 0.1], [834, 540, 1180, 0.1], [949, 540, 1180, 0.1], [990, 540, 1240, 0.24], [1036, 540, 1240, 0.24],
  [1066, 860, 420, 0.3], [1226, 860, 420, 0.3], [1268, 540, 1000, 0.17], [1450, 540, 1000, 0.2],
  [1492, 540, 720, 0.26], [1646, 540, 720, 0.1], [1694, 540, 780, 0.16], [1878, 540, 780, 0.12],
  [2298, 540, 700, 0.2], [2466, 540, 700, 0.3], [2502, 540, 800, 0.2], [2711, 540, 960, 0],
  [2750, 700, 860, 0.24], [2922, 700, 860, 0.2], [3052, 540, 830, 0.22], [3150, 540, 760, 0.24], [3340, 540, 760, 0.1],
  [3366, 540, 800, 0.04], [3780, 540, 770, 0.04], [3812, 540, 770, 0.28], [3992, 540, 900, 0.06],
  [4040, 540, 1120, 0.2], [4180, 540, 1120, 0.1], [4204, 540, 620, 0.14], [4295, 540, 620, 0.04],
  [4440, 540, 860, 0.1], [4488, 540, 860, 0.08], [4570, 540, 820, 0.2], [4714, 540, 820, 0.2], [4764, 540, 480, 0.3], [5025, 540, 480, 0.24],
];
const F = CAHAYA.map((c) => c[0]);

export const Latar: React.FC<{ f: number }> = ({ f }) => {
  const [x, y, kuat] = [1, 2, 3].map((k) => L(f, F, CAHAYA.map((c) => c[k])));
  const a = kuat * (0.82 + 0.3 * energi(f));
  // Adegan 4: dunia berubah hijau penuh, lalu kembali gelap tepat di "world".
  const darurat = f < 642 ? 0 : L(f, [820, 824], [1, 0]);
  return (
    <AbsoluteFill style={{ background: W.gelap }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${x}px ${y}px, ${alfa(W.primer, a)} 0px, ${alfa(W.primer, a * 0.35)} 520px, ${alfa(W.primer, 0)} 1150px)`,
        }}
      />
      {darurat > 0 ? (
        <AbsoluteFill
          style={{
            opacity: darurat,
            background: `radial-gradient(circle at 540px 700px, #36C87B 0px, ${W.primer} 480px, #0C4A2B 1300px)`,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

import React from "react";
import { HALUS, L } from "../gaya";

export type Kunci = { f: number; x: number; y: number; z: number; r?: number };

/** Satu dunia, satu kamera. x/y = titik dunia di tengah layar, z = zoom, r = putaran (derajat). */
export const Kamera: React.FC<{
  f: number;
  kunci: Kunci[];
  easing?: (t: number) => number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ f, kunci, easing = HALUS, style, children }) => {
  const t = kunci.map((k) => k.f);
  const x = L(f, t, kunci.map((k) => k.x), easing);
  const y = L(f, t, kunci.map((k) => k.y), easing);
  const z = L(f, t, kunci.map((k) => k.z), easing);
  const r = L(f, t, kunci.map((k) => k.r ?? 0), easing);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 1080,
        height: 1920,
        transform: `translate(${540 - x}px, ${960 - y}px) rotate(${r}deg) scale(${z})`,
        transformOrigin: `${x}px ${y}px`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "../brand";

type Props = { warna?: string; tinggi?: number; atas?: number };

export const ProgressBar: React.FC<Props> = ({ warna = brand.accent, tinggi = 12, atas = 0 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const persen = Math.min(100, (frame / Math.max(1, durationInFrames - 1)) * 100);
  return (
    <div
      style={{
        position: "absolute",
        top: atas,
        left: 0,
        width: "100%",
        height: tinggi,
        background: "rgba(255,255,255,0.15)",
      }}
    >
      <div style={{ width: `${persen}%`, height: "100%", background: warna }} />
    </div>
  );
};

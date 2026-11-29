import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { brand } from "../brand";

type Props = {
  teks: string;
  warna?: string;
  warnaTeks?: string;
  /** Frame mulai muncul. */
  mulai?: number;
};

export const LabelPill: React.FC<Props> = ({
  teks,
  warna = brand.secondary,
  warnaTeks = brand.light,
  mulai = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - mulai, fps, config: { damping: 12 } });
  const opacity = interpolate(s, [0, 1], [0, 1]);
  return (
    <div
      style={{
        display: "inline-block",
        padding: "14px 36px",
        borderRadius: 999,
        background: warna,
        color: warnaTeks,
        fontFamily: brand.fontJudul,
        fontWeight: 800,
        fontSize: 44,
        letterSpacing: 1,
        opacity,
        transform: `scale(${s})`,
      }}
    >
      {teks}
    </div>
  );
};

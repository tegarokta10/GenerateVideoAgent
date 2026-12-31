import React from "react";
import { GAYA } from "../gaya";

type PixelBoxProps = {
  judul?: string;
  warnaHeader?: string;
  lebar?: number;
  tinggi?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
};

/** Kotak UI bergaya 16-bit Pixel RPG dengan border tegas dan bayangan piksel. */
export const PixelBox: React.FC<PixelBoxProps> = ({
  judul,
  warnaHeader = GAYA.primary,
  lebar = 920,
  tinggi,
  children,
  style,
}) => {
  return (
    <div
      style={{
        width: lebar,
        height: tinggi,
        background: "#120E24",
        border: `4px solid ${GAYA.white}`,
        boxShadow: "0 10px 0 #070511, 0 22px 48px rgba(0,0,0,0.55)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        ...style,
      }}
    >
      {judul && (
        <div
          style={{
            background: warnaHeader,
            borderBottom: `4px solid ${GAYA.white}`,
            padding: "12px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: GAYA.fontPixel,
            fontWeight: 800,
            fontSize: 28,
            color: GAYA.white,
            letterSpacing: 1,
          }}
        >
          <span>{judul}</span>
          <span style={{ color: GAYA.accent }}>■ ■ ■</span>
        </div>
      )}
      <div style={{ flex: 1, position: "relative", padding: 24 }}>{children}</div>
    </div>
  );
};

type BarStatusProps = {
  label: string;
  persen: number; // 0 - 100
  warna?: string;
  teksKanan?: string;
};

/** Bar status RPG (HP GAME / UANG WARUNG) dengan isian bertingkat. */
export const BarStatus: React.FC<BarStatusProps> = ({
  label,
  persen,
  warna = GAYA.green,
  teksKanan,
}) => {
  const clamped = Math.max(0, Math.min(100, persen));
  return (
    <div style={{ width: "100%" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 8,
          fontFamily: GAYA.fontPixel,
          fontWeight: 800,
          fontSize: 26,
          color: GAYA.white,
        }}
      >
        <span>{label}</span>
        <span style={{ color: clamped < 35 ? GAYA.secondary : GAYA.accent }}>
          {teksKanan ?? `${Math.round(clamped)}%`}
        </span>
      </div>
      <div
        style={{
          width: "100%",
          height: 30,
          background: "#090712",
          border: `3px solid ${GAYA.white}`,
          padding: 4,
        }}
      >
        <div
          style={{
            width: `${clamped}%`,
            height: "100%",
            background: warna,
          }}
        />
      </div>
    </div>
  );
};

import React from "react";
import { brand } from "../brand";

type Props = {
  judul?: string;
  lebar?: number;
  tinggi?: number;
  children?: React.ReactNode;
};

/** Jendela aplikasi tiruan (generik, tanpa logo/brand pihak lain). */
export const WindowMock: React.FC<Props> = ({ judul = "Aplikasi", lebar = 880, tinggi = 520, children }) => (
  <div
    style={{
      width: lebar,
      height: tinggi,
      borderRadius: 28,
      overflow: "hidden",
      background: brand.light,
      boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
      fontFamily: brand.fontJudul,
      display: "flex",
      flexDirection: "column",
    }}
  >
    <div
      style={{
        height: 64,
        background: brand.dark,
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        gap: 12,
      }}
    >
      {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
        <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />
      ))}
      <div style={{ color: brand.light, fontWeight: 700, fontSize: 24, marginLeft: 16, opacity: 0.85 }}>
        {judul}
      </div>
    </div>
    <div style={{ flex: 1, padding: 32, color: brand.dark, fontSize: 32, fontWeight: 500 }}>{children}</div>
  </div>
);

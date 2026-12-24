import React from "react";
import { W, alfa } from "../gaya";

/** Kartu antarmuka yang miring di ruang 3D. x/y = tengah kartu di layar. */
export const Kartu3D: React.FC<{
  x: number;
  y: number;
  lebar: number;
  tinggi: number;
  rx?: number;
  ry?: number;
  rz?: number;
  skala?: number;
  opacity?: number;
  latar?: string;
  tepi?: string;
  sumbu?: string;
  sudut?: number;
  luber?: boolean;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}> = ({
  x,
  y,
  lebar,
  tinggi,
  rx = 0,
  ry = 0,
  rz = 0,
  skala = 1,
  opacity = 1,
  latar = W.sekunder,
  tepi = alfa(W.primer, 0.5),
  sumbu = "50% 50%",
  sudut = 54,
  luber = false,
  style,
  children,
}) => (
  <div
    style={{
      position: "absolute",
      left: x - lebar / 2,
      top: y - tinggi / 2,
      width: lebar,
      height: tinggi,
      perspective: 1500,
      opacity,
    }}
  >
    <div
      style={{
        position: "relative",
        boxSizing: "border-box",
        width: "100%",
        height: "100%",
        borderRadius: sudut,
        background: latar,
        border: `2px solid ${tepi}`,
        boxShadow: "0 60px 90px -30px rgba(0,0,0,0.55)",
        overflow: luber ? "visible" : "hidden",
        transformOrigin: sumbu,
        transform: `scale(${skala}) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
        ...style,
      }}
    >
      {children}
    </div>
  </div>
);

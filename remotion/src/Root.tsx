import React from "react";
import { Composition } from "remotion";
import { Contoh, DURASI_CONTOH } from "./videos/contoh/Contoh";

export const FPS = 30;
export const LEBAR = 1080;
export const TINGGI = 1920;

// Tambahkan video Anda di bawah. ID Composition = nama video (sama dengan nama folder proyek).
export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="contoh"
        component={Contoh}
        durationInFrames={Math.ceil(DURASI_CONTOH * FPS)}
        fps={FPS}
        width={LEBAR}
        height={TINGGI}
      />
    </>
  );
};

import React from "react";
import { Composition } from "remotion";
import { FPS, LEBAR, TINGGI } from "../../lib/ukuran";
import { DURASI_CONTOH, Contoh } from "./Contoh";

// Ditemukan otomatis oleh src/Root.tsx. ID Composition = nama video.
const Daftar: React.FC = () => (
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

export default Daftar;

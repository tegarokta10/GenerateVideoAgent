import React from "react";
import { Composition } from "remotion";
import { FPS, LEBAR, TINGGI } from "../../lib/ukuran";
import { BeforeTheMask } from "./BeforeTheMask";
import { FRAME_SIAP } from "./waktu";

// Ditemukan otomatis oleh src/Root.tsx. Durasi mengikuti adegan yang sudah jadi (waktu.ts).
const Daftar: React.FC = () => (
  <Composition
    id="doom-end-of-the-world"
    component={BeforeTheMask}
    durationInFrames={FRAME_SIAP}
    fps={FPS}
    width={LEBAR}
    height={TINGGI}
  />
);

export default Daftar;

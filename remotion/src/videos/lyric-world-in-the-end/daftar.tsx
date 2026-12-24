import React from "react";
import { Composition } from "remotion";
import { FPS, LEBAR, TINGGI } from "../../lib/ukuran";
import { LyricWorldInTheEnd } from "./LyricWorldInTheEnd";
import { FRAME_SIAP } from "./waktu";

// Ditemukan otomatis oleh src/Root.tsx. Durasi mengikuti adegan yang sudah jadi (waktu.ts).
const Daftar: React.FC = () => (
  <Composition
    id="lyric-world-in-the-end"
    component={LyricWorldInTheEnd}
    durationInFrames={FRAME_SIAP}
    fps={FPS}
    width={LEBAR}
    height={TINGGI}
  />
);

export default Daftar;

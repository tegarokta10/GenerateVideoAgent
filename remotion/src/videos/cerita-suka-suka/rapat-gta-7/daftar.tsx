import React from "react";
import { Composition } from "remotion";
import { FPS, LEBAR, TINGGI } from "../../../lib/ukuran";
import { DURASI_RAPAT_GTA_7, RapatGta7 } from "./RapatGta7";

// Ditemukan otomatis oleh src/Root.tsx. ID Composition = nama video.
const Daftar: React.FC = () => (
  <>
    <Composition id="rapat-gta-7" component={RapatGta7} durationInFrames={DURASI_RAPAT_GTA_7} fps={FPS} width={LEBAR} height={TINGGI} />
  </>
);

export default Daftar;

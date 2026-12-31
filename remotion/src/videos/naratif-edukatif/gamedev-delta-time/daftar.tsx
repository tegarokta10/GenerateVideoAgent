import React from "react";
import { Composition } from "remotion";
import { FPS, LEBAR, TINGGI } from "../../../lib/ukuran";
import { DeltaTime } from "./DeltaTime";
import { DURASI } from "./gaya";

// Ditemukan otomatis oleh src/Root.tsx. ID Composition = nama video.
const Daftar: React.FC = () => (
  <Composition id="gamedev-delta-time" component={DeltaTime} durationInFrames={DURASI} fps={FPS} width={LEBAR} height={TINGGI} />
);

export default Daftar;

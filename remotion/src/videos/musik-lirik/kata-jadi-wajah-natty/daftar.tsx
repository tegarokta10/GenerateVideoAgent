import React from "react";
import { Composition } from "remotion";
import { FPS, LEBAR, TINGGI } from "../../../lib/ukuran";
import { DURASI_KATA_JADI_WAJAH, KataJadiWajah } from "./KataJadiWajah";

// Ditemukan otomatis oleh src/Root.tsx. ID Composition = nama video.
const Daftar: React.FC = () => (
  <Composition
    id="kata-jadi-wajah-natty"
    component={KataJadiWajah}
    durationInFrames={DURASI_KATA_JADI_WAJAH}
    fps={FPS}
    width={LEBAR}
    height={TINGGI}
  />
);

export default Daftar;

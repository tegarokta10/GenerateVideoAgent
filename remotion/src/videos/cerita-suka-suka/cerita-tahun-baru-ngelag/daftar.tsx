import React from "react";
import { Composition } from "remotion";
import { FPS, LEBAR, TINGGI } from "../../../lib/ukuran";
import { DURASI_HITUNG_MUNDUR, HitungMundurNgelag } from "./HitungMundurNgelag";

// Ditemukan otomatis oleh src/Root.tsx. ID Composition = nama video.
const Daftar: React.FC = () => (
  <>
    <Composition id="cerita-tahun-baru-ngelag" component={HitungMundurNgelag} durationInFrames={DURASI_HITUNG_MUNDUR} fps={FPS} width={LEBAR} height={TINGGI} />
  </>
);

export default Daftar;

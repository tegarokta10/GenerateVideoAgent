import React from "react";
import { Composition } from "remotion";
import { FPS, LEBAR, TINGGI } from "../../lib/ukuran";
import { BeforeTheMask } from "../doom-end-of-the-world/BeforeTheMask";
import { MULAI_PENDEK, SELESAI_PENDEK } from "../doom-end-of-the-world/waktu";

// Versi 70 detik. Kode adegannya satu sumber dengan versi penuh.
const Daftar: React.FC = () => (
  <Composition
    id="doom-end-of-the-world-70"
    component={BeforeTheMask}
    defaultProps={{ pendek: true }}
    durationInFrames={SELESAI_PENDEK - MULAI_PENDEK}
    fps={FPS}
    width={LEBAR}
    height={TINGGI}
  />
);

export default Daftar;

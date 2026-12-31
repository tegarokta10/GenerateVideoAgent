import React from "react";
import { Composition } from "remotion";
import { FPS, LEBAR, TINGGI } from "../../../lib/ukuran";
import { DURASI_GTA_TIDAK_PERNAH_RILIS, GtaTidakPernahRilis } from "./GtaTidakPernahRilis";

// Ditemukan otomatis oleh src/Root.tsx. ID Composition = nama video.
const Daftar: React.FC = () => (
  <>
    <Composition
      id="gta-tidak-pernah-rilis"
      component={GtaTidakPernahRilis}
      defaultProps={{ versi: "ilustrasi" as const }}
      durationInFrames={Math.ceil(DURASI_GTA_TIDAK_PERNAH_RILIS * FPS)}
      fps={FPS}
      width={LEBAR}
      height={TINGGI}
    />
    {/* Versi cuplikan GTA asli (aset/game-asli/, disediakan Tegar; risiko klaim hak cipta) */}
    <Composition
      id="gta-tidak-pernah-rilis-asli"
      component={GtaTidakPernahRilis}
      defaultProps={{ versi: "asli" as const }}
      durationInFrames={Math.ceil(DURASI_GTA_TIDAK_PERNAH_RILIS * FPS)}
      fps={FPS}
      width={LEBAR}
      height={TINGGI}
    />
  </>
);

export default Daftar;

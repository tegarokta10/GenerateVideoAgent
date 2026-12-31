import React from "react";
import { Composition } from "remotion";
import { FPS, LEBAR, TINGGI } from "../../../lib/ukuran";
import { DURASI_BULLET_POOLING, BulletPooling } from "./BulletPooling";

// Ditemukan otomatis oleh src/Root.tsx. ID Composition = nama video.
const Daftar: React.FC = () => (
  <>
    <Composition
      id="bullet-pooling"
      component={BulletPooling}
      durationInFrames={Math.ceil(DURASI_BULLET_POOLING * FPS)}
      fps={FPS}
      width={LEBAR}
      height={TINGGI}
    />
  </>
);

export default Daftar;

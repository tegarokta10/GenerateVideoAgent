import React from "react";
import { Composition } from "remotion";
import { FPS, LEBAR, TINGGI } from "../../../lib/ukuran";
import { DURASI_NPC, NpcMintaCuti } from "./NpcMintaCuti";

// Ditemukan otomatis oleh src/Root.tsx. ID Composition = nama video.
const Daftar: React.FC = () => (
  <>
    <Composition id="cerita-npc-minta-cuti" component={NpcMintaCuti} durationInFrames={DURASI_NPC} fps={FPS} width={LEBAR} height={TINGGI} />
  </>
);

export default Daftar;

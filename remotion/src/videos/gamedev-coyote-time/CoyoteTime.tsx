// Video "AI Bisa Bikin Game. Kenapa Aku Masih Belajar Ini?" (Coyote Time). Dibuka di Studio, TIDAK dirender oleh agen.
// Naskah: proyek/gamedev-coyote-time/naskah.md (v3.1) · Rencana: rencana-adegan.md · Gaya: karakteristik.md
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { CaptionKertas, Wordmark } from "./alat";
import { NAMA, TRANSKRIP, W } from "./gaya";
import { Lembar1, Lembar2, Lembar3, Lembar4, Lembar5, Lembar6, Lembar7 } from "./lembar";

export const CoyoteTime: React.FC = () => (
  <AbsoluteFill style={{ background: W.kertasBawah }}>
    <Audio src={staticFile(`${NAMA}/vo.mp3`)} />
    <Lembar1 />
    <Lembar2 />
    <Lembar3 />
    <Lembar4 />
    <Lembar5 />
    <Lembar6 />
    <Lembar7 />
    <Wordmark />
    <CaptionKertas kata={TRANSKRIP.kata} />
  </AbsoluteFill>
);

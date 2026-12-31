// Video "Lompat Padahal Sudah Lewat Tepi?" (Coyote Time, Jurnal Belajar Video AI hal. 8). Dibuka di Studio, TIDAK dirender oleh agen.
// Naskah: proyek/naratif-edukatif/gamedev-coyote-time/naskah.md (v4) · Rencana: rencana-adegan.md · Gaya: karakteristik.md
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { CaptionKertas, Wordmark } from "./alat";
import { LEMBAR, NAMA, TRANSKRIP, W } from "./gaya";
import { Suara } from "./suara";
import { KartuPenutup, Lembar1, Lembar2, Lembar3, Lembar4, Lembar5, Lembar6, Lembar7 } from "./lembar";

export const CoyoteTime: React.FC = () => (
  <AbsoluteFill style={{ background: W.kertasBawah }}>
    <Audio src={staticFile(`${NAMA}/vo.mp3`)} />
    <Suara />
    <Lembar1 />
    <Lembar2 />
    <Lembar3 />
    <Lembar4 />
    <Lembar5 />
    <Lembar6 />
    <Lembar7 />
    <KartuPenutup />
    <Wordmark sampai={LEMBAR[7][0] + 6} />
    <CaptionKertas kata={TRANSKRIP.kata} />
  </AbsoluteFill>
);

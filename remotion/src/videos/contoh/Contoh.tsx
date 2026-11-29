import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { brand } from "../../brand";
import { Caption } from "../../components/Caption";
import { LabelPill } from "../../components/LabelPill";
import { ProgressBar } from "../../components/ProgressBar";
import { WindowMock } from "../../components/WindowMock";
import { transkripDariTeks } from "../../lib/transkrip";

// Video contoh: dibuka di `npm run studio`, TIDAK dirender oleh agen.
// Caption memakai transkrip palsu dari teks. Video asli memakai proyek/<nama>/vo-transkrip.json.
const NARASI =
  "Halo! Ini video contoh. Agen menulis kode, laptop Anda yang merender. Hemat token dan waktu.";
const transkrip = transkripDariTeks(NARASI, 0.4);

export const DURASI_CONTOH = transkrip.durasi + 1;

export const Contoh: React.FC = () => {
  const frame = useCurrentFrame();
  const naik = interpolate(frame, [0, 20], [60, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: brand.dark }}>
      <ProgressBar atas={40} />

      <Sequence from={0}>
        <div
          style={{
            position: "absolute",
            top: 220,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            transform: `translateY(${naik}px)`,
          }}
        >
          <LabelPill teks="CONTOH" />
        </div>
      </Sequence>

      <div style={{ position: "absolute", top: 520, width: "100%", display: "flex", justifyContent: "center" }}>
        <WindowMock judul="video-agent-starter">
          <div>1. Naskah</div>
          <div>2. Gaya saya</div>
          <div>3. Suara</div>
          <div>4. Produksi</div>
        </WindowMock>
      </div>

      <Caption kata={transkrip.kata} kataKunci={["kode", "merender", "hemat"]} />
    </AbsoluteFill>
  );
};

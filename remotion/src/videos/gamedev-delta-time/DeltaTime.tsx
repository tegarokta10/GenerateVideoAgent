// Video "PC Kencang, Lari Tetap Sama?" (Delta Time, Jurnal Belajar Video AI hal. 9). Dibuka di Studio, TIDAK dirender oleh agen.
// Naskah: proyek/gamedev-delta-time/naskah.md · Rencana: rencana-adegan.md · Gaya: karakteristik.md
import React from "react";
import { AbsoluteFill, Audio, Sequence, getStaticFiles, interpolate, staticFile } from "remotion";
import { BadgeHook, CaptionCatatan, Wordmark } from "./alat";
import { DURASI, K, NAMA, PENUTUP, STASIUN, TRANSKRIP, W } from "./gaya";
import { KartuPenutup, LembarBiru } from "./stasiun";

const ada = (file: string) => getStaticFiles().some((s) => s.name === `${NAMA}/audio/${file}`);
const Efek: React.FC<{ file: string; di: number; volume?: number }> = ({ file, di, volume = 0.45 }) =>
  ada(file) ? (
    <Sequence from={Math.max(0, di)} durationInFrames={45} layout="none">
      <Audio src={staticFile(`${NAMA}/audio/${file}`)} volume={volume} />
    </Sequence>
  ) : null;

export const DeltaTime: React.FC = () => (
  <AbsoluteFill style={{ background: W.meja }}>
    <Audio src={staticFile(`${NAMA}/vo.mp3`)} />
    {ada("musik.mp3") ? (
      <Audio src={staticFile(`${NAMA}/audio/musik.mp3`)} volume={(f) => interpolate(f, [0, 15, DURASI - 30, DURASI], [0, 0.13, 0.13, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
    ) : null}
    {/* efek: garis digambar tiap stasiun baru, stempel PATCH, sukses */}
    {STASIUN.map((s, i) => (
      <Efek key={i} file="garis.mp3" di={s + (i ? 14 : 0)} volume={0.35} />
    ))}
    <Efek file="sukses.mp3" di={K.cepat} volume={0.35} />
    <Efek file="lompat.mp3" di={K.k120} volume={0.35} />
    <Efek file="stempel.mp3" di={K.patch} volume={0.6} />
    <Efek file="sukses.mp3" di={K.sama + 6} volume={0.4} />
    <Efek file="kertas.mp3" di={PENUTUP - 2} volume={0.45} />
    <Efek file="koin.mp3" di={PENUTUP + 30} volume={0.3} />

    <LembarBiru />
    <BadgeHook teks="PC kencang = lari cepat?" selesai={K.jawabannya - 4} />
    <Wordmark sampai={PENUTUP + 4} />
    <CaptionCatatan kata={TRANSKRIP.kata} />
    <KartuPenutup />
  </AbsoluteFill>
);

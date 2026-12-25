// Musik & efek suara dari ElevenLabs (paket gratis: non-komersial + wajib kredit "ElevenLabs").
// File di proyek/gamedev-coyote-time/audio/ (disalin ke public oleh `npm run siapkan`).
import React from "react";
import { Audio, Sequence, getStaticFiles, interpolate, staticFile } from "remotion";
import { DURASI, H, K, LAMA_KELUPAS, LEMBAR, NAMA } from "./gaya";

const ada = (file: string) => getStaticFiles().some((s) => s.name === `${NAMA}/audio/${file}`);

const Efek: React.FC<{ file: string; di: number; volume?: number; lama?: number }> = ({ file, di, volume = 0.45, lama = 45 }) =>
  ada(file) ? (
    <Sequence from={Math.max(0, di)} durationInFrames={lama} layout="none">
      <Audio src={staticFile(`${NAMA}/audio/${file}`)} volume={volume} />
    </Sequence>
  ) : null;

export const Suara: React.FC = () => {
  // waktu sama dengan lembar.tsx
  const lompatHook = H.tepi + 12;
  const mendaratHook = Math.max(H.tepi + 30, H.anehnya + 6);
  const koinHook = Math.round((lompatHook + mendaratHook) / 2) - 4;
  return (
    <>
      {ada("musik.mp3") ? (
        <Audio src={staticFile(`${NAMA}/audio/musik.mp3`)} volume={(f) => interpolate(f, [0, 15, DURASI - 30, DURASI], [0, 0.12, 0.12, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      ) : null}
      {/* kertas dikelupas di tiap pergantian lembar */}
      {LEMBAR.slice(0, 7).map(([, selesai], i) => (
        <Efek key={`k${i}`} file="kertas.mp3" di={selesai - 2} volume={0.5} lama={LAMA_KELUPAS + 12} />
      ))}
      {/* goresan spidol saat judul & tulisan besar */}
      <Efek file="spidol.mp3" di={2} volume={0.3} />
      <Efek file="spidol.mp3" di={K.namanya} volume={0.35} />
      <Efek file="spidol.mp3" di={K.menyuruh} volume={0.3} />
      <Efek file="spidol.mp3" di={K.tambahkan} volume={0.3} />
      {/* hook: lompat, koin, mendarat sukses */}
      <Efek file="lompat.mp3" di={lompatHook} />
      <Efek file="koin.mp3" di={koinHook} volume={0.4} />
      <Efek file="sukses.mp3" di={H.berhasil} volume={0.4} />
      {/* klip SuperTux: lompat */}
      <Efek file="lompat.mp3" di={K.lompat} volume={0.35} />
      {/* perbandingan: kiri jatuh, kanan berhasil */}
      <Efek file="jatuh.mp3" di={K.tanpa + 24} volume={0.45} />
      <Efek file="lompat.mp3" di={K.pemain + 30} volume={0.4} />
      <Efek file="koin.mp3" di={K.pemain + 36} volume={0.35} />
      <Efek file="sukses.mp3" di={K.merasakannya} volume={0.35} />
      {/* bohlam menyala, prompt berhasil, kartu penutup */}
      <Efek file="sukses.mp3" di={K.paham} volume={0.35} />
      <Efek file="sukses.mp3" di={K.time2 + 8} volume={0.4} />
      <Efek file="koin.mp3" di={LEMBAR[7][0] + 30} volume={0.3} />
    </>
  );
};

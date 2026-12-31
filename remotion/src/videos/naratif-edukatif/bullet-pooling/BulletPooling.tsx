import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Caption } from "../../../components/Caption";
import { LatarRetro } from "./components/LatarRetro";
import { ASET, BABAK, DURASI_VIDEO, GAYA, KATA_KUNCI, TRANSKRIP_KATA, f } from "./gaya";
import { AdeganAnalogi } from "./scenes/AdeganAnalogi";
import { AdeganDiGame } from "./scenes/AdeganDiGame";
import { AdeganGameSaya } from "./scenes/AdeganGameSaya";
import { AdeganHook } from "./scenes/AdeganHook";
import { AdeganJudul } from "./scenes/AdeganJudul";
import { AdeganMasalah } from "./scenes/AdeganMasalah";
import { AdeganPenutup } from "./scenes/AdeganPenutup";

export const DURASI_BULLET_POOLING = DURASI_VIDEO;

export const BulletPooling: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: GAYA.dark }}>
      {/* Latar gelap retro Tegar + ProgressBar + Wordmark TV. */}
      <LatarRetro />

      {/* Suara narasi utama */}
      <Audio src={staticFile(ASET.vo)} volume={1.0} />

      {/* Musik latar retro CC0 dari Openverse (diputar pelan agar narasi jernih) */}
      <Audio src={staticFile(ASET.bgm)} loop volume={0.13} />

      {/* Efek suara retro CC0 (Openverse) pada titik transisi penting */}
      <Sequence from={f(BABAK.judulMulai)} durationInFrames={45}>
        <Audio src={staticFile(ASET.sfxPowerup)} volume={0.25} />
      </Sequence>
      <Sequence from={f(29.0)} durationInFrames={60}>
        <Audio src={staticFile(ASET.sfxFall)} volume={0.26} />
      </Sequence>
      <Sequence from={f(47.8)} durationInFrames={45}>
        <Audio src={staticFile(ASET.sfxPowerup)} volume={0.24} />
      </Sequence>
      <Sequence from={f(57.8)} durationInFrames={24}>
        <Audio src={staticFile(ASET.sfxToink)} volume={0.22} />
      </Sequence>
      <Sequence from={f(62.0)} durationInFrames={24}>
        <Audio src={staticFile(ASET.sfxToink)} volume={0.22} />
      </Sequence>
      <Sequence from={f(BABAK.gameSayaMulai)} durationInFrames={45}>
        <Audio src={staticFile(ASET.sfxHeal)} volume={0.25} />
      </Sequence>
      <Sequence from={f(BABAK.kartuAkhirMulai)} durationInFrames={45}>
        <Audio src={staticFile(ASET.sfxHeal)} volume={0.24} />
      </Sequence>

      {/* Rangkaian babak visual sinkron dengan vo-transkrip.json */}
      <Sequence from={f(BABAK.hookMulai)} durationInFrames={f(BABAK.hookSelesai - BABAK.hookMulai)}>
        <AdeganHook />
      </Sequence>

      <Sequence from={f(BABAK.judulMulai)} durationInFrames={f(BABAK.judulSelesai - BABAK.judulMulai)}>
        <AdeganJudul />
      </Sequence>

      <Sequence from={f(BABAK.masalah1Mulai)} durationInFrames={f(BABAK.masalah2Selesai - BABAK.masalah1Mulai)}>
        <AdeganMasalah />
      </Sequence>

      <Sequence
        from={f(BABAK.analogiMasalahMulai)}
        durationInFrames={f(BABAK.analogiSolusiSelesai - BABAK.analogiMasalahMulai)}
      >
        <AdeganAnalogi />
      </Sequence>

      <Sequence from={f(BABAK.diGameMulai)} durationInFrames={f(BABAK.bossSelesai - BABAK.diGameMulai)}>
        <AdeganDiGame />
      </Sequence>

      <Sequence from={f(BABAK.gameSayaMulai)} durationInFrames={f(BABAK.gameSayaSelesai - BABAK.gameSayaMulai)}>
        <AdeganGameSaya />
      </Sequence>

      <Sequence from={f(BABAK.penutupMulai)}>
        <AdeganPenutup />
      </Sequence>

      {/* Caption sinkron per kata (tepi bawah <= Y 1500, maks 2 baris) */}
      <Caption
        kata={TRANSKRIP_KATA}
        kataKunci={KATA_KUNCI}
        batasBawah={GAYA.captionBatasBawah}
        warnaTeks={GAYA.white}
        warnaSorot={GAYA.accent}
        warnaAktif={GAYA.secondary}
        fontSize={64}
        fontFamily={GAYA.fontJudul}
      />
    </AbsoluteFill>
  );
};

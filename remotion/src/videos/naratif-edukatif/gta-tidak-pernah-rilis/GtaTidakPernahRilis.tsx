/**
 * Video: "Bagaimana Jika Semua Seri GTA Tidak Pernah Rilis?" — Seri GTA ep. 1 (AI Tegar).
 * Naskah: proyek/naratif-edukatif/gta-tidak-pernah-rilis/naskah.md · Rencana: rencana-adegan.md · Gaya: karakteristik.md
 *
 * Sebelum membuka Studio, salin aset: `npm run siapkan -- gta-tidak-pernah-rilis`
 * (ulangi setiap kali menambah gambar di proyek/naratif-edukatif/gta-tidak-pernah-rilis/aset/game atau aset/dokumen).
 * Gambar game/dokumen yang belum ada otomatis diganti ilustrasi cadangan / dilewati.
 */
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { AdeganDampak, AdeganKendala } from "./adegan/AdeganDampak";
import { AdeganHook } from "./adegan/AdeganHook";
import { AdeganPasar } from "./adegan/AdeganPasar";
import { AdeganAjakan, AdeganPesan, KartuPenutup } from "./adegan/AdeganPenutup";
import { AdeganSejarah, LapisanAtasSejarah } from "./adegan/AdeganSejarah";
import { CaptionRapi } from "./components/CaptionRapi";
import { SisipanDokumen, type Sisipan } from "./components/Elemen";
import { KarakterTegar } from "./components/KarakterTegar";
import { Latar } from "./components/Latar";
import { Overlay } from "./components/Overlay";
import { ASET, DURASI_VIDEO, GAYA, KATA_KUNCI, MUSIK, TRANSKRIP_KATA, VOLUME_MUSIK, VersiCtx, f, type Versi } from "./gaya";

export const DURASI_GTA_TIDAK_PERNAH_RILIS = DURASI_VIDEO;

/**
 * Jadwal sisipan tangkapan layar dokumen ASLI (naskah bagian 5B-B). Aturan:
 *  - tiap sisipan tampil ≥ 2 dtk,
 *  - kartu game/grafik di bawahnya sudah tampil bersih ≥ 2 dtk sebelum ditutup sisipan.
 * Tidak dijadwalkan (tidak ada celah ≥ 2 dtk tanpa menutup gambar lain): D1, D2, D5, D6, D8, D9, D12.
 */
const SISIPAN: Sisipan[] = [
  { id: "d3-wiki-ps2-terlaris", dari: 22.6, sampai: 24.65, sumber: "Wikipedia (CC BY-SA)" }, // kartu SA bersih 19,4–22,6
  { id: "d4-take2-1miliar", dari: 26.7, sampai: 29.95, sumber: "Take-Two Interactive, 2013" }, // kartu GTA V bersih 24,7–26,7; stiker di atasnya
  { id: "d7-ap-gta6-rekor", dari: 34.3, sampai: 36.4, sumber: "AP via ABC News, Nov 2026" }, // kartu GTA VI bersih 30,0–34,3
  { id: "d10-budget-gta5", dari: 58.6, sampai: 60.9, sumber: "GameSpot, Sept 2013" }, // bar budget bersih 60,9–67,2
  { id: "d11-newzoo-201m", dari: 70.2, sampai: 72.2, sumber: "GameDev.net (data Newzoo)" }, // kartu angka bersih 72,2–74,8
];

export const GtaTidakPernahRilis: React.FC<{ versi?: Versi }> = ({ versi = "ilustrasi" }) => {
  return (
    <VersiCtx.Provider value={versi}>
    <AbsoluteFill style={{ background: GAYA.dark }}>
      <Latar />

      <Audio src={staticFile(ASET.vo)} volume={1} />
      {MUSIK && (
        <Audio
          src={staticFile(MUSIK)}
          volume={(fr) =>
            VOLUME_MUSIK *
            interpolate(fr, [0, 15, f(DURASI_VIDEO) - 45, f(DURASI_VIDEO)], [0, 1, 1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      )}

      {/* Di belakang karakter */}
      <AdeganHook />
      <KartuPenutup />

      <KarakterTegar />

      {/* Di depan karakter (informasi lebih penting dari tokoh) */}
      <AdeganSejarah />
      <AdeganDampak />
      <AdeganKendala />
      <AdeganPasar />
      <AdeganPesan />
      <AdeganAjakan />

      {SISIPAN.map((s) => (
        <SisipanDokumen key={s.id} s={s} />
      ))}

      {/* Di atas sisipan: stiker "cap" $1 miliar */}
      <LapisanAtasSejarah />

      <CaptionRapi kata={TRANSKRIP_KATA} kataKunci={KATA_KUNCI} ukuran={54} />

      <Overlay />
    </AbsoluteFill>
    </VersiCtx.Provider>
  );
};

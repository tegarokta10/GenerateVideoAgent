// "Before the Mask" (fan-made) — lihat proyek/doom-end-of-the-world/naskah.md
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Gerhana, Laut, MatahariKartu, Siaran } from "./adegan/Babak1A";
import { BumiPadam, BurungKabel, Panggilan, Radar, Rasi } from "./adegan/Babak1B";
import { KotaBerjalan, MejaKosong, Pagi, Pesan } from "./adegan/Babak2";
import { AirMata, Detak, DuniaTerlipat } from "./adegan/Babak3A";
import { Kenangan, Pintu, WaktuMundur } from "./adegan/Babak3B";
import { Goodbye, Hening, Mengunci, PadangAbu, Penutup, RuangTakhta } from "./adegan/Babak4";
import { AbuUdara } from "./bersama/Abu";
import { Cahaya } from "./bersama/Cahaya";
import { Kerangka } from "./bersama/Kerangka";
import { Latar } from "./bersama/Latar";
import { LirikBerjalan } from "./bersama/LirikBerjalan";
import { Watermark } from "./bersama/Watermark";
import { pagi } from "./bersama/tata";
import { W } from "./gaya";
import { HENING, MULAI_PENDEK, PADAM, PADAM_PENDEK, SELESAI_PENDEK } from "./waktu";
import { AirMataPendek, PembukaLab, PenutupPendek } from "./adegan/Pendek";

type Adegan = { nama: string; a: number; b: number; isi: React.FC<{ f: number }> };

/** a..b sengaja sedikit bertumpuk untuk transisi. Yang di bawah daftar tampil di depan. */
const ADEGAN: Adegan[] = [
  { nama: "1 Gerhana", a: 0, b: 204, isi: Gerhana },
  { nama: "2 SUN", a: 204, b: 437, isi: MatahariKartu },
  { nama: "3 SEA", a: 403, b: 642, isi: Laut },
  { nama: "5 ANYMORE", a: 826, b: 1062, isi: Panggilan },
  { nama: "4 END OF THE WORLD (istri)", a: 642, b: 904, isi: Siaran },
  { nama: "6 BIRDS", a: 1036, b: 1268, isi: BurungKabel },
  { nama: "7 STARS", a: 1226, b: 1492, isi: Rasi },
  { nama: "8 END OF THE WORLD (anak)", a: 1450, b: 1676, isi: BumiPadam },
  { nama: "9 LOST", a: 1655, b: 1878, isi: Radar },
  { nama: "10 MORNING", a: 1878, b: 2104, isi: Pagi },
  { nama: "11 THE SAME", a: 2076, b: 2298, isi: MejaKosong },
  { nama: "13 LIFE GOES ON", a: 2496, b: 2712, isi: KotaBerjalan },
  { nama: "12 CAN'T UNDERSTAND", a: 2296, b: 2512, isi: Pesan },
  { nama: "14 HEART", a: 2712, b: 2932, isi: Detak },
  { nama: "15 CRY", a: 2918, b: 3156, isi: AirMata },
  { nama: "16 END OF THE WORLD (wajahnya)", a: 3138, b: 3348, isi: DuniaTerlipat },
  { nama: "17 GOODBYE", a: 3348, b: 3546, isi: Pintu },
  { nama: "18 Waktu mundur", a: 3546, b: 3644, isi: WaktuMundur },
  { nama: "18-19 Kenangan, lalu foto", a: 3630, b: 3993, isi: Kenangan },
  { nama: "20 END OF THE WORLD (dirinya)", a: 3993, b: 4194, isi: PadangAbu },
  { nama: "21 ENDED", a: 4184, b: 4296, isi: Mengunci },
  { nama: "22 Hening", a: 4296, b: 4377, isi: Hening },
  { nama: "23 GOODBYE", a: 4377, b: 4490, isi: Goodbye },
  { nama: "24 Takhta", a: 4488, b: 4764, isi: RuangTakhta },
  { nama: "25 Penutup", a: 4714, b: 5025, isi: Penutup },
];

/** Versi 70 detik: adegan 15 sampai akhir, dengan pembuka rekaman lab. */
const ADEGAN_PENDEK: Adegan[] = [
  { nama: "Air mata", a: 2990, b: 3156, isi: AirMataPendek },
  { nama: "Pembuka: rekaman lab", a: MULAI_PENDEK, b: 3031, isi: PembukaLab },
  ...ADEGAN.filter((s) => s.a >= 3138 && s.isi !== Penutup),
  { nama: "Penutup + ajakan", a: 4714, b: SELESAI_PENDEK, isi: PenutupPendek },
];

/** Meneruskan frame video (bukan frame lokal Sequence) ke adegan. */
const Isi: React.FC<{ adegan: Adegan }> = ({ adegan }) => {
  const f = useCurrentFrame() + adegan.a;
  return <adegan.isi f={f} />;
};

/** pendek = versi 70 detik: lagu dan adegan mulai dari MULAI_PENDEK, dibuka dengan rekaman lab. */
export const BeforeTheMask: React.FC<{ pendek?: boolean }> = ({ pendek = false }) => {
  const mulai = pendek ? MULAI_PENDEK : 0;
  const padam = pendek ? PADAM_PENDEK : PADAM;
  const f = useCurrentFrame() + mulai;
  const adegan = pendek ? ADEGAN_PENDEK : ADEGAN;
  return (
    <AbsoluteFill style={{ background: W.gelap, overflow: "hidden" }}>
      <Audio src={staticFile("doom-end-of-the-world/vo.mp3")} trimBefore={mulai} />
      <Latar f={f} />
      {/* Fajar berkabut: menutup adegan 9, lalu menjadi latar adegan 10 */}
      {f >= 1878 ? <AbsoluteFill style={{ background: W.pagi, opacity: pagi(f) }} /> : null}
      {adegan.map((s) => (
        <Sequence key={s.nama} name={s.nama} from={s.a - mulai} durationInFrames={s.b - s.a}>
          <Isi adegan={s} />
        </Sequence>
      ))}
      {f < 1878 ? <AbsoluteFill style={{ background: W.pagi, opacity: pagi(f) }} /> : null}
      {f >= HENING[0] && f < HENING[1] ? null : <AbuUdara f={f} warna={pagi(f) > 0.5 ? W.primer : W.terang} />}
      <Cahaya f={f} padam={padam} />
      <Kerangka f={f} mulai={mulai} padam={padam} />
      <Watermark f={f} />
      <LirikBerjalan f={f} />
    </AbsoluteFill>
  );
};

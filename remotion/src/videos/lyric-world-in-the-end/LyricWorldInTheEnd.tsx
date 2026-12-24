// "The End Of The World" — lihat proyek/lyric-world-in-the-end/rencana-adegan.md
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Gerhana, Laut, MatahariKartu, Siaran } from "./adegan/Babak1A";
import { BumiPadam, BurungKabel, Panggilan, Radar, Rasi } from "./adegan/Babak1B";
import { KotaBerjalan, MejaKosong, Pagi, Pesan } from "./adegan/Babak2";
import { AirMata, Detak, DuniaTerlipat } from "./adegan/Babak3A";
import { Kenangan, Pintu, WaktuMundur } from "./adegan/Babak3B";
import { Goodbye, Hening, Lilin, PadangAbu, Penutup, RumahGelap } from "./adegan/Babak4";
import { AbuUdara } from "./bersama/Abu";
import { Cahaya } from "./bersama/Cahaya";
import { Kerangka } from "./bersama/Kerangka";
import { Latar } from "./bersama/Latar";
import { LirikBerjalan } from "./bersama/LirikBerjalan";
import { Watermark } from "./bersama/Watermark";
import { pagi } from "./bersama/tata";
import { W } from "./gaya";
import { HENING } from "./waktu";

type Adegan = { nama: string; a: number; b: number; isi: React.FC<{ f: number }> };

/** a..b sengaja sedikit bertumpuk untuk transisi. Yang di bawah daftar tampil di depan. */
const ADEGAN: Adegan[] = [
  { nama: "1 Gerhana", a: 0, b: 204, isi: Gerhana },
  { nama: "2 SUN", a: 204, b: 437, isi: MatahariKartu },
  { nama: "3 SEA", a: 403, b: 642, isi: Laut },
  { nama: "5 ANYMORE", a: 826, b: 1062, isi: Panggilan },
  { nama: "4 END OF THE WORLD (Ayah)", a: 642, b: 904, isi: Siaran },
  { nama: "6 BIRDS", a: 1036, b: 1268, isi: BurungKabel },
  { nama: "7 STARS", a: 1226, b: 1492, isi: Rasi },
  { nama: "8 END OF THE WORLD (Ibu)", a: 1450, b: 1676, isi: BumiPadam },
  { nama: "9 LOST", a: 1655, b: 1878, isi: Radar },
  { nama: "10 MORNING", a: 1878, b: 2104, isi: Pagi },
  { nama: "11 THE SAME", a: 2076, b: 2298, isi: MejaKosong },
  { nama: "13 LIFE GOES ON", a: 2496, b: 2712, isi: KotaBerjalan },
  { nama: "12 CAN'T UNDERSTAND", a: 2296, b: 2512, isi: Pesan },
  { nama: "14 HEART", a: 2712, b: 2932, isi: Detak },
  { nama: "15 CRY", a: 2918, b: 3156, isi: AirMata },
  { nama: "16 END OF THE WORLD (Adik)", a: 3138, b: 3348, isi: DuniaTerlipat },
  { nama: "17 GOODBYE", a: 3348, b: 3546, isi: Pintu },
  { nama: "18 Waktu mundur", a: 3546, b: 3644, isi: WaktuMundur },
  { nama: "18-19 Kenangan, lalu foto", a: 3630, b: 3993, isi: Kenangan },
  { nama: "20 END OF THE WORLD (Si Bungsu)", a: 3993, b: 4194, isi: PadangAbu },
  { nama: "21 ENDED", a: 4184, b: 4296, isi: RumahGelap },
  { nama: "22 Hening", a: 4296, b: 4377, isi: Hening },
  { nama: "23 GOODBYE", a: 4377, b: 4490, isi: Goodbye },
  { nama: "24 Lilin", a: 4488, b: 4764, isi: Lilin },
  { nama: "25 Penutup", a: 4714, b: 5025, isi: Penutup },
];

/** Meneruskan frame video (bukan frame lokal Sequence) ke adegan. */
const Isi: React.FC<{ adegan: Adegan }> = ({ adegan }) => {
  const f = useCurrentFrame() + adegan.a;
  return <adegan.isi f={f} />;
};

export const LyricWorldInTheEnd: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: W.gelap, overflow: "hidden" }}>
      <Audio src={staticFile("lyric-world-in-the-end/vo.mp3")} />
      <Latar f={f} />
      {/* Fajar berkabut: menutup adegan 9, lalu menjadi latar adegan 10 */}
      {f >= 1878 ? <AbsoluteFill style={{ background: W.pagi, opacity: pagi(f) }} /> : null}
      {ADEGAN.map((s) => (
        <Sequence key={s.nama} name={s.nama} from={s.a} durationInFrames={s.b - s.a}>
          <Isi adegan={s} />
        </Sequence>
      ))}
      {f < 1878 ? <AbsoluteFill style={{ background: W.pagi, opacity: pagi(f) }} /> : null}
      {f >= HENING[0] && f < HENING[1] ? null : <AbuUdara f={f} warna={pagi(f) > 0.5 ? W.primer : W.terang} />}
      <Cahaya f={f} />
      <Kerangka f={f} />
      <Watermark f={f} />
      <LirikBerjalan f={f} />
    </AbsoluteFill>
  );
};

// Tujuh lembar sesuai proyek/gamedev-coyote-time/rencana-adegan.md.
import React from "react";
import { Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Goresan, Kanvas, KartuSelotip, Lembar, TegarDoodle, Tulis, klem, maju, mulus } from "./alat";
import { K, LEMBAR, NAMA, W } from "./gaya";

const KLIP = staticFile(`${NAMA}/aset/referensi/supertux-lompat-celah.mp4`);
const SCREENSHOT = staticFile(`${NAMA}/aset/referensi/supertux-bonus-island.png`);
const KREDIT_KLIP = "SuperTux (GPL) · video: Dabmasterars / Wikimedia Commons";
const KREDIT_SS = "SuperTux · Wikimedia Commons (Brmbrmcar)";

const Kredit: React.FC<{ teks: string; y: number; mulai: number }> = ({ teks, y, mulai }) => (
  <Tulis teks={teks} mulai={mulai} x={90} y={y} ukuran={26} tebal={400} warna="rgba(27,28,32,0.6)" hurufPerFrame={6} />
);

const KotakPrompt: React.FC<{ mulai: number }> = ({ mulai }) => (
  <Goresan d="M 90 200 L 890 204 L 886 330 L 92 326 Z" mulai={mulai} lama={16} warna={W.ungu} tebal={6} />
);

// ---------- LEMBAR 1: AI bikin game ----------
export const Lembar1: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [K.zoom, K.zoom + 28], [1, 2.2], { ...klem, easing: mulus });
  const jarum = Math.min(360, Math.max(0, (f - K.menit) * 24));
  return (
    <Lembar mulai={LEMBAR[0][0]} selesai={LEMBAR[0][1]} urutan={0}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${z})`, transformOrigin: "560px 700px" }}>
        <Kanvas kunci="l1">
          <KotakPrompt mulai={0} />
          {/* jam "1 menit" */}
          <Goresan d="M 835 235 A 30 30 0 1 1 834.9 235" mulai={K.menit} lama={8} tebal={5} />
          {f >= K.menit ? (
            <line x1={835} y1={265} x2={835 + 22 * Math.sin((jarum * Math.PI) / 180)} y2={265 - 22 * Math.cos((jarum * Math.PI) / 180)} stroke={W.tinta} strokeWidth={5} strokeLinecap="round" />
          ) : null}
          {/* layar game doodle */}
          <Goresan d="M 90 400 L 890 404 L 888 900 L 92 896 Z" mulai={K.game} lama={8} tebal={6} />
          <Goresan d="M 92 850 L 250 850 L 250 760 L 400 760 L 400 700 L 560 700 L 560 850 L 700 850 L 700 740 L 888 740" mulai={K.game + 4} lama={12} tebal={6} warna={W.ungu} />
          <Goresan d="M 650 480 Q 680 450 715 470 Q 745 440 780 470 Q 810 470 800 500 L 660 500 Q 630 495 650 480" mulai={K.game + 10} lama={8} tebal={5} />
          <TegarDoodle x={470} y={690} skala={0.32} mulai={K.game + 14} />
          {/* tepi tebing dilingkari merah */}
          <Goresan d="M 560 640 C 650 640 650 760 560 760 C 470 760 470 640 565 642" mulai={K.sekecil - 4} lama={10} warna={W.merah} tebal={6} />
        </Kanvas>
        <Tulis teks="buatkan game lompat" mulai={K.ai} x={120} y={232} ukuran={60} warna={W.ungu} />
        {f >= K.menit + 15 ? <Tulis teks="1 menit ✓" mulai={K.menit + 15} x={700} y={340} ukuran={36} /> : null}
        <Tulis teks="!?" mulai={K.sekecil} x={610} y={590} ukuran={44} warna={W.merah} hurufPerFrame={1} />
      </div>
    </Lembar>
  );
};

// ---------- LEMBAR 2: Coyote time + klip SuperTux ----------
export const Lembar2: React.FC = () => {
  const f = useCurrentFrame();
  const pasir = interpolate(f, [K.tepi - 24, K.tepi + 12], [1, 0], klem);
  const jamPasir = f >= K.tepi - 24 && f <= K.tepi + 30;
  return (
    <Lembar mulai={LEMBAR[1][0]} selesai={LEMBAR[1][1]} urutan={1}>
      <Tulis teks="COYOTE TIME" mulai={K.namanya} x={90} y={150} ukuran={112} warna={W.merah} hurufPerFrame={0.9} />
      <KartuSelotip x={90} y={380} w={900} h={506} masuk={K.klipMulai - 6}>
        {/* 0–0,4 dtk normal → 0,4–0,7 dtk diperlambat 0,25× (Tux di tepi) → lanjut normal */}
        <Sequence from={K.klipMulai} durationInFrames={12} layout="none">
          <OffthreadVideo src={KLIP} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Sequence>
        <Sequence from={K.klipMulai + 12} durationInFrames={36} layout="none">
          <OffthreadVideo src={KLIP} muted trimBefore={12} playbackRate={0.25} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Sequence>
        <Sequence from={K.klipMulai + 48} durationInFrames={80} layout="none">
          <OffthreadVideo src={KLIP} muted trimBefore={21} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Sequence>
      </KartuSelotip>
      <Kanvas kunci="l2">
        <Goresan d="M 90 292 L 780 286" mulai={K.time} lama={8} warna={W.merah} tebal={6} />
        <Goresan d="M 110 310 L 730 304" mulai={K.time + 6} lama={8} warna={W.merah} tebal={5} />
        {jamPasir ? (
          <g>
            <Goresan d="M 470 440 L 534 440 L 502 480 L 534 520 L 470 520 L 502 480 Z" mulai={K.tepi - 24} lama={8} warna={W.merah} tebal={6} />
            <path d={`M ${502 - 24 * pasir} ${452 + 26 * (1 - pasir)} L ${502 + 24 * pasir} ${452 + 26 * (1 - pasir)} L 502 478 Z`} fill={W.merah} opacity={0.85} />
            <path d={`M 480 516 L 524 516 L 502 ${516 - 30 * (1 - pasir)} Z`} fill={W.merah} opacity={0.85} />
          </g>
        ) : null}
        <Goresan d="M 520 600 Q 640 470 760 590 M 742 568 L 760 590 L 734 596" mulai={K.lompat} lama={10} />
        <Goresan d="M 860 400 L 885 428 L 935 372" mulai={K.sekejap} lama={6} warna={W.merah} tebal={8} />
      </Kanvas>
      <Kredit teks={KREDIT_KLIP} y={902} mulai={K.klipMulai} />
    </Lembar>
  );
};

// ---------- LEMBAR 3: tanpa jeda vs dengan jeda ----------
export const Lembar3: React.FC = () => {
  const f = useCurrentFrame();
  // kiri: lari ke tepi lalu jatuh
  const kx = interpolate(f, [K.tanpa + 4, K.tanpa + 30], [150, 375], klem);
  const ky = interpolate(f, [K.tanpa + 30, K.tanpa + 50], [700, 1010], { ...klem, easing: Easing.in(Easing.quad) });
  const poseKiri = f < K.tanpa + 30 ? "lari" : f < K.curang ? "jatuh" : "kesal";
  // kanan: lari ke tepi lalu melompat ke seberang
  const lx = interpolate(f, [K.pemain + 2, K.pemain + 24, K.pemain + 44], [610, 755, 885], klem);
  const ly = f < K.pemain + 24 ? 700 : 760 - 60 * Math.sin(Math.PI * Math.min(1, (f - K.pemain - 24) / 20)) - (f < K.pemain + 44 ? 0 : 0);
  const poseKanan = f < K.pemain + 24 ? "lari" : f < K.pemain + 44 ? "lompat" : "diam";
  return (
    <Lembar mulai={LEMBAR[2][0]} selesai={LEMBAR[2][1]} urutan={2} cara="dorong">
      <Kanvas kunci="l3">
        <Goresan d="M 540 180 L 538 1080" mulai={K.tanpa} lama={10} tebal={5} />
        <Goresan d="M 90 700 L 380 700 L 380 1060" mulai={K.tanpa} lama={10} warna={W.ungu} tebal={6} />
        <TegarDoodle x={kx} y={poseKiri === "lari" ? 700 : ky} skala={0.45} pose={poseKiri} mulai={K.tanpa + 4} />
        <Goresan d="M 140 520 Q 120 470 170 470 Q 180 430 230 450 Q 270 420 300 460 Q 350 460 330 510 Q 330 550 280 540 Q 240 570 200 545 Q 150 560 140 520" mulai={K.curang} lama={10} warna={W.merah} tebal={5} />
        {f >= K.pemain ? <Goresan d="M 580 700 L 760 700 L 760 1060 M 860 760 L 940 760 L 940 1060" mulai={K.pemain} lama={10} warna={W.ungu} tebal={6} /> : null}
        <TegarDoodle x={lx} y={ly} skala={0.45} pose={poseKanan} mulai={K.pemain + 2} />
        <Goresan d="M 905 700 L 925 722 L 965 676" mulai={K.pemain + 46} lama={6} warna={W.merah} tebal={7} />
        <Goresan d="M 740 560 Q 740 470 830 470 Q 920 470 920 545 Q 920 610 830 610 Q 790 610 770 600 L 740 630 L 752 590 Q 740 578 740 560" mulai={K.merasakannya - 20} lama={10} tebal={5} />
        {f >= K.merasakannya ? <Goresan d="M 790 545 L 880 525" mulai={K.merasakannya} lama={5} warna={W.merah} tebal={6} /> : null}
      </Kanvas>
      <Tulis teks="tanpa jeda" mulai={K.tanpa + 2} x={110} y={190} ukuran={50} />
      <Tulis teks="dengan jeda" mulai={K.pemain} x={580} y={190} ukuran={50} />
      <Tulis teks="curang!" mulai={K.curang + 6} x={168} y={470} ukuran={54} warna={W.merah} />
      <Tulis teks="??" mulai={K.merasakannya - 12} x={800} y={500} ukuran={56} />
      <Tulis teks="enak!" mulai={K.merasakannya + 4} x={790} y={545} ukuran={46} warna={W.merah} />
      <Tulis teks="Dipakai juga di Celeste (2018)" mulai={K.merasakannya + 6} x={540} y={1090} ukuran={34} tebal={400} rata="center" hurufPerFrame={3} />
    </Lembar>
  );
};

// ---------- LEMBAR 4: AI menulis kode, tidak memegang stik ----------
export const Lembar4: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [K.stiknya, K.stiknya + 23], [1, 1.25], { ...klem, easing: mulus });
  const baris = [0, 1, 2, 3, 4, 5];
  return (
    <Lembar mulai={LEMBAR[3][0]} selesai={LEMBAR[3][1]} urutan={3}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${z})`, transformOrigin: "700px 790px" }}>
        <Kanvas kunci="l4">
          {/* robot */}
          <Goresan d="M 220 420 L 380 420 L 380 540 L 220 540 Z M 300 420 L 300 370 M 290 362 L 310 362 M 255 470 L 255 485 M 345 470 L 345 485 M 265 515 L 335 515" mulai={K.ai2 - 10} lama={12} warna={W.ungu} tebal={6} />
          <Goresan d="M 200 560 L 400 560 L 410 800 L 190 800 Z" mulai={K.ai2 - 2} lama={10} warna={W.ungu} tebal={6} />
          <Goresan d="M 400 610 L 500 690 L 530 680" mulai={K.ai2 + 4} lama={8} warna={W.ungu} tebal={6} />
          {/* layar kode */}
          <Goresan d="M 520 300 L 900 300 L 900 560 L 520 560 Z" mulai={K.ai2} lama={10} tebal={6} />
          {baris.map((i) => (
            <Goresan key={i} d={`M 545 ${335 + i * 36} L ${600 + ((i * 97) % 240)} ${335 + i * 36}`} mulai={K.ai2 + 10 + i * 6} lama={5} warna={i % 2 ? W.ungu : W.tinta} tebal={6} />
          ))}
          <Goresan d="M 850 520 L 868 540 L 895 505" mulai={K.kodenya} lama={6} warna={W.merah} tebal={7} />
          {/* meja & stik */}
          <Goresan d="M 470 830 L 940 826" mulai={K.ai3 - 10} lama={8} tebal={6} />
          {f < K.aneh ? <Goresan d="M 650 770 Q 650 750 680 750 L 740 750 Q 770 750 770 770 L 775 805 Q 775 820 755 815 L 735 800 L 685 800 L 665 815 Q 645 820 645 805 Z M 680 768 L 680 782 M 673 775 L 687 775 M 740 772 L 742 774" mulai={K.ai3} lama={12} tebal={5} /> : null}
          <Goresan d="M 560 735 L 600 775 M 600 735 L 560 775" mulai={K.stiknya} lama={6} warna={W.merah} tebal={6} />
          <TegarDoodle x={800} y={790} skala={0.55} pose={f >= K.aneh + 6 ? "pegang" : "diam"} mulai={K.aneh - 8} arah={-1} />
          <Goresan d="M 470 610 Q 560 580 690 640 M 668 620 L 690 640 L 664 652" mulai={K.kamu} lama={8} warna={W.merah} tebal={7} />
        </Kanvas>
        <Tulis teks="kok aneh?" mulai={K.aneh + 4} x={700} y={560} ukuran={48} />
        <Tulis teks="kamu" mulai={K.kamu + 4} x={420} y={560} ukuran={56} warna={W.merah} />
      </div>
    </Lembar>
  );
};

// ---------- LEMBAR 5: studi Anthropic ----------
export const Lembar5: React.FC = () => {
  const f = useCurrentFrame();
  const geser = interpolate(f, [K.bertanya - 12, K.bertanya + 8], [0, -220], { ...klem, easing: mulus });
  const b1 = maju(f, K.menyuruh, 16) * 330;
  const b2 = maju(f, K.menyuruh + 14, 16) * 246;
  const terang = maju(f, K.paham, 8);
  return (
    <Lembar mulai={LEMBAR[4][0]} selesai={LEMBAR[4][1]} urutan={4}>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${geser}px)` }}>
        <KartuSelotip x={90} y={160} w={900} h={210} masuk={K.studi - 6}>
          <Tulis teks="Anthropic · Jan 2026" mulai={K.studi} x={30} y={24} ukuran={58} hurufPerFrame={2} />
          <Tulis teks="uji acak · 52 developer" mulai={K.studi + 12} x={30} y={104} ukuran={44} tebal={400} hurufPerFrame={2} />
        </KartuSelotip>
        <Kanvas kunci="l5">
          <Goresan d="M 160 820 L 900 816" mulai={K.menyuruh - 6} lama={8} tebal={6} />
          {b1 > 0 ? <rect x={230} y={820 - b1} width={160} height={b1} fill={W.ungu} opacity={0.85} stroke={W.tinta} strokeWidth={5} /> : null}
          {b2 > 0 ? <rect x={560} y={820 - b2} width={160} height={b2} fill={W.merah} opacity={0.85} stroke={W.tinta} strokeWidth={5} /> : null}
          {/* bohlam */}
          <Goresan d="M 270 1180 L 430 1180 L 425 1240 L 275 1240 Z" mulai={K.bertanya} lama={8} tebal={5} />
          <Goresan d="M 350 1120 A 45 45 0 1 1 349.9 1120 M 330 1215 L 370 1215" mulai={K.bertanya + 6} lama={8} warna="rgba(27,28,32,0.35)" tebal={5} />
          <Goresan d="M 720 1120 A 45 45 0 1 1 719.9 1120 M 700 1215 L 740 1215" mulai={K.kenapa + 4} lama={8} tebal={5} />
          {terang > 0 ? (
            <g opacity={terang} stroke={W.merah} strokeWidth={6} strokeLinecap="round">
              <circle cx={720} cy={1165} r={38} fill="rgba(255,214,90,0.6)" stroke="none" />
              <path d="M 720 1090 L 720 1060 M 790 1110 L 812 1088 M 650 1110 L 628 1088 M 805 1165 L 835 1165 M 635 1165 L 605 1165" />
            </g>
          ) : null}
        </Kanvas>
        <Tulis teks="67%" mulai={K.menyuruh + 14} x={310} y={420} ukuran={64} warna={W.ungu} rata="center" hurufPerFrame={1} />
        <Tulis teks="50%" mulai={K.menyuruh + 28} x={640} y={505} ukuran={64} warna={W.merah} rata="center" hurufPerFrame={1} />
        <Tulis teks="tanpa AI" mulai={K.menyuruh} x={310} y={835} ukuran={40} rata="center" />
        <Tulis teks="dengan AI" mulai={K.menyuruh + 14} x={640} y={835} ukuran={40} rata="center" />
        <Tulis teks="skor kuis pemahaman" mulai={K.kodenya2} x={540} y={900} ukuran={36} tebal={400} rata="center" />
        <Tulis teks="anthropic.com/research/AI-assistance-coding-skills" mulai={K.menyuruh} x={540} y={955} ukuran={24} tebal={400} warna="rgba(27,28,32,0.6)" rata="center" hurufPerFrame={6} />
        <Tulis teks="buatkan" mulai={K.bertanya + 2} x={350} y={1188} ukuran={36} rata="center" />
        <Tulis teks="kenapa?" mulai={K.kenapa} x={720} y={1232} ukuran={50} warna={W.merah} rata="center" />
        <Tulis teks="bertanya = tetap paham" mulai={K.paham + 4} x={540} y={1300} ukuran={44} rata="center" />
      </div>
    </Lembar>
  );
};

// ---------- LEMBAR 6: belajar lebih lambat ----------
export const Lembar6: React.FC = () => {
  const f = useCurrentFrame();
  const sudut = Math.max(0, f - K.lambat) * 14;
  const jam = (sudut * Math.PI) / 180;
  return (
    <Lembar mulai={LEMBAR[5][0]} selesai={LEMBAR[5][1]} urutan={5}>
      <Kanvas kunci="l6">
        <Goresan d="M 540 330 A 220 220 0 1 1 539.9 330" mulai={K.lambat - 50} lama={14} tebal={7} />
        <Goresan d="M 540 350 L 540 375 M 740 550 L 715 550 M 540 750 L 540 725 M 340 550 L 365 550" mulai={K.lambat - 36} lama={8} tebal={6} />
        {f >= K.lambat - 30 ? (
          <g stroke={W.tinta} strokeWidth={8} strokeLinecap="round">
            <line x1={540} y1={550} x2={540 + 150 * Math.sin(jam)} y2={550 - 150 * Math.cos(jam)} />
            <line x1={540} y1={550} x2={540 + 95 * Math.sin(jam / 12)} y2={550 - 95 * Math.cos(jam / 12)} />
          </g>
        ) : null}
        <TegarDoodle x={230} y={1040} skala={0.5} mulai={K.lambat} />
        <Goresan d="M 300 1000 L 380 990 M 300 1020 L 360 1012" mulai={K.lambat + 8} lama={6} tebal={4} />
        <Goresan d="M 650 900 L 910 904 L 906 990 L 652 986 Z" mulai={K.menyuruh2} lama={8} warna={W.ungu} tebal={6} />
      </Kanvas>
      <Tulis teks="lambat" mulai={K.lambat + 6} x={540} y={790} ukuran={56} warna={W.merah} rata="center" />
      <Tulis teks="buatkan ⚡" mulai={K.menyuruh2 + 4} x={780} y={915} ukuran={46} warna={W.ungu} rata="center" />
      <Tulis teks="cepat" mulai={K.menyuruh2 + 10} x={780} y={1000} ukuran={40} rata="center" />
    </Lembar>
  );
};

// ---------- LEMBAR 7: minta dengan tepat + ajakan ----------
export const Lembar7: React.FC = () => {
  const f = useCurrentFrame();
  const kecil = interpolate(f, [K.trik, K.trik + 14], [1, 0.62], { ...klem, easing: mulus });
  const naik = interpolate(f, [K.trik, K.trik + 14], [0, -110], { ...klem, easing: mulus });
  return (
    <Lembar mulai={LEMBAR[6][0]} selesai={LEMBAR[6][1]} urutan={6}>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${naik}px) scale(${kecil})`, transformOrigin: "540px 200px" }}>
        <Kanvas kunci="l7">
          <KotakPrompt mulai={K.tahu - 10} />
        </Kanvas>
        <Tulis teks="tambahkan" mulai={K.tambahkan} x={120} y={232} ukuran={60} warna={W.tinta} />
        <Tulis teks="coyote time" mulai={K.tambahkan + 8} x={410} y={232} ukuran={60} warna={W.merah} />
        <KartuSelotip x={90} y={400} w={900} h={506} masuk={K.time2}>
          <Img src={SCREENSHOT} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </KartuSelotip>
        <Kanvas kunci="l7b">
          <Goresan d="M 850 420 L 875 448 L 925 392" mulai={K.time2 + 8} lama={6} warna={W.merah} tebal={9} />
        </Kanvas>
        <Kredit teks={KREDIT_SS} y={922} mulai={K.time2} />
      </div>
      <Kanvas kunci="l7c">
        <Goresan d="M 150 880 L 930 884 L 926 1050 L 300 1046 L 250 1095 L 255 1046 L 152 1046 Z" mulai={K.trik + 6} lama={14} tebal={6} />
      </Kanvas>
      <Tulis teks="Tulis di komentar ↓" mulai={K.trik + 16} x={540} y={930} ukuran={60} rata="center" />
    </Lembar>
  );
};

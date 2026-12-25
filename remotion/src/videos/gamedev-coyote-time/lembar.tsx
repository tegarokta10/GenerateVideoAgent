// Delapan lembar sesuai proyek/gamedev-coyote-time/rencana-adegan.md (v4: hook B + ciri khas Tegar).
// Semua waktu dari gaya.ts (dibaca otomatis dari vo-transkrip.json).
import React from "react";
import { Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BadgeHook, BintangDi, Goresan, Kanvas, KartuSelotip, Lembar, Narator, TegarDoodle, Tulis, klem, maju, mulus } from "./alat";
import { DURASI, FONT, FONT_TEGAR, H, K, LEMBAR, NAMA, SERI, W } from "./gaya";
import { LevelGame, SEBERANG, TEPI, jalurLompat } from "./level";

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

// ---------- LEMBAR 1: hook B — "Kamu pernah lompat padahal kaki sudah lewat tepi?" ----------
const L1 = { x: 100, y: 450 }; // posisi level di layar
export const Lembar1: React.FC = () => {
  const f = useCurrentFrame();
  const jalur = { mulaiLari: 10, diTepi: H.tepi, lompat: H.tepi + 12, mendarat: Math.max(H.tepi + 30, H.anehnya + 6) };
  const p = jalurLompat(f, jalur);
  const koin = Math.round((jalur.lompat + jalur.mendarat) / 2) - 4;
  const dorong = interpolate(f, [H.tepi - 10, H.tepi + 10], [1, 1.12], { ...klem, easing: mulus });
  return (
    <Lembar mulai={LEMBAR[0][0]} selesai={LEMBAR[0][1]} urutan={0}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${dorong})`, transformOrigin: `${L1.x + TEPI.x}px ${L1.y + TEPI.y}px` }}>
        <Kanvas kunci="l1">
          <g transform={`translate(${L1.x} ${L1.y})`}>
            <LevelGame mulai={0} zona={H.tepi - 4} koinDiambil={koin} />
            <TegarDoodle x={p.x} y={p.y} skala={0.5} pose={p.pose} mulai={jalur.mulaiLari} />
          </g>
        </Kanvas>
        <Tulis teks="!?" mulai={jalur.lompat} x={L1.x + TEPI.x + 40} y={L1.y + 70} ukuran={64} warna={W.merah} hurufPerFrame={1} />
        <Kanvas kunci="l1b">
          <Goresan d={`M ${L1.x + SEBERANG.x + 90} ${L1.y + 250} L ${L1.x + SEBERANG.x + 112} ${L1.y + 275} L ${L1.x + SEBERANG.x + 150} ${L1.y + 228}`} mulai={H.berhasil} lama={6} warna={W.merah} tebal={9} />
        </Kanvas>
        <BintangDi x={L1.x + SEBERANG.x + 40} y={L1.y + 170} mulai={H.berhasil} ukuran={40} />
      </div>
      <BadgeHook teks="Kok bisa lompat?!" selesai={LEMBAR[0][1]} />
      <Narator x={210} bawah={1235} tinggi={320} mulai={4} selesai={LEMBAR[0][1] + 10} />
    </Lembar>
  );
};

// ---------- LEMBAR 2: Coyote time + klip SuperTux ----------
export const Lembar2: React.FC = () => {
  const f = useCurrentFrame();
  const pasir = interpolate(f, [K.tepi - 24, K.tepi + 12], [1, 0], klem);
  const jamPasir = f >= K.tepi - 24 && f <= K.tepi + 30;
  const m = K.klipMulai;
  return (
    <Lembar mulai={LEMBAR[1][0]} selesai={LEMBAR[1][1]} urutan={1}>
      <Tulis teks="COYOTE TIME" mulai={K.namanya} x={90} y={170} ukuran={112} warna={W.merah} hurufPerFrame={0.9} />
      <KartuSelotip x={90} y={390} w={900} h={506} masuk={m - 6}>
        {/* 0–0,4 dtk normal → 0,4–0,7 dtk diperlambat 0,25× (Tux di tepi) → lanjut normal */}
        <Sequence from={m} durationInFrames={12} layout="none">
          <OffthreadVideo src={KLIP} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Sequence>
        <Sequence from={m + 12} durationInFrames={36} layout="none">
          <OffthreadVideo src={KLIP} muted trimBefore={12} playbackRate={0.25} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Sequence>
        <Sequence from={m + 48} durationInFrames={80} layout="none">
          <OffthreadVideo src={KLIP} muted trimBefore={21} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </Sequence>
      </KartuSelotip>
      <Kanvas kunci="l2">
        <Goresan d="M 90 312 L 780 306" mulai={K.time} lama={8} warna={W.merah} tebal={6} />
        <Goresan d="M 110 330 L 730 324" mulai={K.time + 6} lama={8} warna={W.merah} tebal={5} />
        {jamPasir ? (
          <g>
            <Goresan d="M 470 450 L 534 450 L 502 490 L 534 530 L 470 530 L 502 490 Z" mulai={K.tepi - 24} lama={8} warna={W.merah} tebal={6} />
            <path d={`M ${502 - 24 * pasir} ${462 + 26 * (1 - pasir)} L ${502 + 24 * pasir} ${462 + 26 * (1 - pasir)} L 502 488 Z`} fill={W.merah} opacity={0.85} />
            <path d={`M 480 526 L 524 526 L 502 ${526 - 30 * (1 - pasir)} Z`} fill={W.merah} opacity={0.85} />
          </g>
        ) : null}
        <Goresan d="M 520 610 Q 640 480 760 600 M 742 578 L 760 600 L 734 606" mulai={K.lompat} lama={10} />
        <Goresan d="M 860 410 L 885 438 L 935 382" mulai={K.lompat + 8} lama={6} warna={W.merah} tebal={8} />
      </Kanvas>
      <Kredit teks={KREDIT_KLIP} y={912} mulai={m} />
      <Tulis teks="jeda sekejap = zona coyote" mulai={K.sekejap} x={540} y={980} ukuran={44} rata="center" warna={W.merah} hurufPerFrame={2} />
    </Lembar>
  );
};

// ---------- LEMBAR 3: tanpa jeda vs dengan jeda (dua level mini) ----------
const MINI = 0.5;
const KIRI = { x: 70, y: 560 };
const KANAN = { x: 545, y: 560 };
export const Lembar3: React.FC = () => {
  const f = useCurrentFrame();
  const kiri = jalurLompat(f, { mulaiLari: K.tanpa + 2, diTepi: K.tanpa + 24, lompat: K.tanpa + 26, mendarat: 0, jatuh: true });
  const kanan = jalurLompat(f, { mulaiLari: K.pemain, diTepi: K.pemain + 20, lompat: K.pemain + 30, mendarat: K.pemain + 46 });
  const poseKiri = f >= K.curang ? "kesal" : kiri.pose;
  return (
    <Lembar mulai={LEMBAR[2][0]} selesai={LEMBAR[2][1]} urutan={2} cara="dorong">
      <Kanvas kunci="l3">
        <Goresan d="M 525 440 L 523 1080" mulai={K.tanpa} lama={10} tebal={5} />
        <g transform={`translate(${KIRI.x} ${KIRI.y}) scale(${MINI})`}>
          <LevelGame mulai={K.tanpa - 6} zona={null} />
          <TegarDoodle x={kiri.x} y={kiri.y} skala={0.8} pose={poseKiri} mulai={K.tanpa + 2} />
        </g>
        {f >= K.pemain - 8 ? (
          <g transform={`translate(${KANAN.x} ${KANAN.y}) scale(${MINI})`}>
            <LevelGame mulai={K.pemain - 8} zona={K.pemain + 10} koinDiambil={K.pemain + 36} />
            <TegarDoodle x={kanan.x} y={kanan.y} skala={0.8} pose={kanan.pose} mulai={K.pemain} />
          </g>
        ) : null}
        <Goresan d="M 150 870 Q 130 830 175 828 Q 185 795 230 810 Q 265 785 295 815 Q 340 815 322 855 Q 322 890 278 882 Q 240 905 205 885 Q 160 900 150 870" mulai={K.curang} lama={10} warna={W.merah} tebal={5} />
        <Goresan d="M 700 900 Q 700 840 790 840 Q 880 840 880 890 Q 880 940 790 940 Q 750 940 730 932 L 700 960 L 712 925 Q 700 915 700 900" mulai={K.merasakannya - 20} lama={10} tebal={5} />
        {f >= K.merasakannya ? <Goresan d="M 745 890 L 835 872" mulai={K.merasakannya} lama={5} warna={W.merah} tebal={6} /> : null}
      </Kanvas>
      <Tulis teks="tanpa jeda" mulai={K.tanpa + 2} x={90} y={450} ukuran={50} />
      <Tulis teks="dengan jeda" mulai={K.pemain} x={560} y={450} ukuran={50} />
      <Tulis teks="curang!" mulai={K.curang + 6} x={178} y={826} ukuran={50} warna={W.merah} />
      <Tulis teks="??" mulai={K.merasakannya - 12} x={760} y={850} ukuran={52} />
      <Tulis teks="enak!" mulai={K.merasakannya + 4} x={745} y={880} ukuran={44} warna={W.merah} />
      <BintangDi x={800} y={780} mulai={K.merasakannya + 4} />
      <Tulis teks="Dipakai juga di Celeste (2018)" mulai={K.merasakannya + 6} x={540} y={1060} ukuran={34} tebal={400} rata="center" hurufPerFrame={3} />
    </Lembar>
  );
};

// ---------- LEMBAR 4: AI menulis kode, tidak memegang stik ----------
export const Lembar4: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [K.stiknya, K.stiknya + 23], [1, 1.2], { ...klem, easing: mulus });
  const baris = [0, 1, 2, 3, 4, 5];
  return (
    <Lembar mulai={LEMBAR[3][0]} selesai={LEMBAR[3][1]} urutan={3}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${z})`, transformOrigin: "700px 790px" }}>
        <Kanvas kunci="l4">
          <Goresan d="M 220 420 L 380 420 L 380 540 L 220 540 Z M 300 420 L 300 370 M 290 362 L 310 362 M 255 470 L 255 485 M 345 470 L 345 485 M 265 515 L 335 515" mulai={K.ai2 - 10} lama={12} warna={W.ungu} tebal={6} />
          <Goresan d="M 200 560 L 400 560 L 410 800 L 190 800 Z" mulai={K.ai2 - 2} lama={10} warna={W.ungu} tebal={6} />
          <Goresan d="M 400 610 L 500 690 L 530 680" mulai={K.ai2 + 4} lama={8} warna={W.ungu} tebal={6} />
          <Goresan d="M 520 300 L 900 300 L 900 560 L 520 560 Z" mulai={K.ai2} lama={10} tebal={6} />
          {baris.map((i) => (
            <Goresan key={i} d={`M 545 ${335 + i * 36} L ${600 + ((i * 97) % 240)} ${335 + i * 36}`} mulai={K.ai2 + 10 + i * 6} lama={5} warna={i % 2 ? W.ungu : W.tinta} tebal={6} />
          ))}
          <Goresan d="M 850 520 L 868 540 L 895 505" mulai={K.kodenya} lama={6} warna={W.merah} tebal={7} />
          <Goresan d="M 470 830 L 940 826" mulai={K.ai3 - 10} lama={8} tebal={6} />
          {f < K.aneh ? (
            <Goresan d="M 650 770 Q 650 750 680 750 L 740 750 Q 770 750 770 770 L 775 805 Q 775 820 755 815 L 735 800 L 685 800 L 665 815 Q 645 820 645 805 Z M 680 768 L 680 782 M 673 775 L 687 775 M 740 772 L 742 774" mulai={K.ai3} lama={12} tebal={5} />
          ) : null}
          <Goresan d="M 560 735 L 600 775 M 600 735 L 560 775" mulai={K.stiknya} lama={6} warna={W.merah} tebal={6} />
          <TegarDoodle x={800} y={790} skala={0.55} pose={f >= K.aneh + 6 ? "pegang" : "diam"} mulai={K.aneh - 8} arah={-1} />
          <Goresan d="M 470 610 Q 560 580 690 640 M 668 620 L 690 640 L 664 652" mulai={K.kamu} lama={8} warna={W.merah} tebal={7} />
        </Kanvas>
        <Tulis teks="kok aneh?" mulai={K.aneh + 4} x={700} y={560} ukuran={48} />
        <Tulis teks="kamu" mulai={K.kamu + 4} x={420} y={560} ukuran={56} warna={W.merah} />
        <BintangDi x={400} y={520} mulai={K.kamu + 4} />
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
        <KartuSelotip x={90} y={180} w={900} h={210} masuk={K.studi - 6}>
          <Tulis teks="Anthropic · Jan 2026" mulai={K.studi} x={30} y={24} ukuran={58} hurufPerFrame={2} />
          <Tulis teks="uji acak · 52 developer" mulai={K.studi + 12} x={30} y={104} ukuran={44} tebal={400} hurufPerFrame={2} />
        </KartuSelotip>
        <Kanvas kunci="l5">
          <Goresan d="M 160 820 L 900 816" mulai={K.menyuruh - 6} lama={8} tebal={6} />
          {b1 > 0 ? <rect x={230} y={820 - b1} width={160} height={b1} fill={W.ungu} opacity={0.85} stroke={W.tinta} strokeWidth={5} /> : null}
          {b2 > 0 ? <rect x={560} y={820 - b2} width={160} height={b2} fill={W.merah} opacity={0.85} stroke={W.tinta} strokeWidth={5} /> : null}
          <Goresan d="M 270 1180 L 430 1180 L 425 1240 L 275 1240 Z" mulai={K.bertanya} lama={8} tebal={5} />
          <Goresan d="M 350 1120 A 45 45 0 1 1 349.9 1120 M 330 1215 L 370 1215" mulai={K.bertanya + 6} lama={8} warna="rgba(27,28,32,0.35)" tebal={5} />
          <Goresan d="M 720 1120 A 45 45 0 1 1 719.9 1120 M 700 1215 L 740 1215" mulai={K.kenapa + 4} lama={8} tebal={5} />
          {terang > 0 ? (
            <g opacity={terang} stroke={W.merah} strokeWidth={6} strokeLinecap="round">
              <circle cx={720} cy={1165} r={38} fill="rgba(255,200,61,0.7)" stroke="none" />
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
        <BintangDi x={760} y={1040} mulai={K.paham} ukuran={36} />
      </div>
    </Lembar>
  );
};

// ---------- LEMBAR 6: belajar lebih lambat ----------
export const Lembar6: React.FC = () => {
  const f = useCurrentFrame();
  const jam = ((Math.max(0, f - K.lambat) * 14) * Math.PI) / 180;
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
        <BintangDi x={820} y={350} mulai={K.time2 + 8} ukuran={40} />
        <Kredit teks={KREDIT_SS} y={922} mulai={K.time2} />
      </div>
      <Kanvas kunci="l7c">
        <Goresan d="M 150 880 L 930 884 L 926 1050 L 300 1046 L 250 1095 L 255 1046 L 152 1046 Z" mulai={K.trik + 6} lama={14} tebal={6} />
      </Kanvas>
      <Tulis teks="Tulis di komentar ↓" mulai={K.trik + 16} x={540} y={930} ukuran={60} rata="center" />
    </Lembar>
  );
};

// ---------- LEMBAR 8: kartu penutup 2,5 dtk (ciri khas Tegar) ----------
export const KartuPenutup: React.FC = () => {
  const [mulai] = LEMBAR[7];
  const f = useCurrentFrame();
  return (
    <Lembar mulai={mulai} selesai={DURASI + 20} urutan={7}>
      <Tulis teks="AI yang nulis," mulai={mulai + 4} x={540} y={330} ukuran={84} rata="center" hurufPerFrame={2} />
      <Tulis teks="kamu yang ngerasain." mulai={mulai + 14} x={540} y={440} ukuran={84} rata="center" warna={W.merah} hurufPerFrame={2} />
      <Kanvas kunci="l8">
        <Goresan d="M 230 560 L 850 552" mulai={mulai + 26} lama={10} warna={W.merah} tebal={6} />
      </Kanvas>
      <BintangDi x={820} y={420} mulai={mulai + 30} ukuran={40} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", opacity: maju(f, mulai + 18, 10) }}>
        <div style={{ fontFamily: FONT_TEGAR, fontWeight: 800, fontSize: 120, color: W.tinta, lineHeight: 1 }}>
          TV<span style={{ color: W.ungu }}>.</span>
        </div>
        <div style={{ display: "inline-block", marginTop: 24, background: W.ungu, color: "#FFFFFF", fontFamily: FONT_TEGAR, fontWeight: 800, fontSize: 46, padding: "10px 34px", borderRadius: 999 }}>
          Tegar Virdan
        </div>
        <div style={{ marginTop: 22, fontFamily: FONT_TEGAR, fontWeight: 600, fontSize: 30, color: W.tinta, opacity: 0.7 }}>{SERI}</div>
      </div>
      <Narator x={790} bawah={1240} tinggi={300} mulai={mulai} selesai={DURASI + 20} nama="Tegar" />
      <div style={{ position: "absolute", left: 90, top: 1100, fontFamily: FONT, fontSize: 30, color: "rgba(27,28,32,0.55)", opacity: maju(f, mulai + 20, 10) }}>
        Klip & gambar: SuperTux (GPL), Wikimedia Commons
      </div>
    </Lembar>
  );
};


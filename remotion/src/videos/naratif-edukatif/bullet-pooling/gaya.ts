/** Konstanta gaya & timing untuk video bullet-pooling (dibaca dari karakteristik.md). */
import transkripJson from "../../../../../proyek/naratif-edukatif/bullet-pooling/vo-transkrip.json";
import type { Kata } from "../../../lib/transkrip";

export const GAYA = {
  primary: "#5221E6",
  secondary: "#FF4F7B",
  accent: "#FFC83D",
  dark: "#181823",
  dark2: "#241A4A",
  light: "#FBE4FF",
  white: "#FFFFFF",
  green: "#3CE88B",
  fontJudul: "Poppins, system-ui, sans-serif",
  fontIsi: "Poppins, system-ui, sans-serif",
  fontPixel: "'Courier New', Consolas, monospace",
  captionBatasBawah: 1500,
} as const;

export const FPS_VIDEO = 30;
export const TRANSKRIP_KATA: Kata[] = transkripJson.kata;
export const DURASI_VO = transkripJson.durasi; // 83.902 dtk
export const DURASI_VIDEO = DURASI_VO + 1.6; // ±85.5 dtk (memberi ruang kartu penutup)

/** Kata kunci yang disorot warna accent pada caption. */
export const KATA_KUNCI = [
  "vampire",
  "survivors",
  "holocure",
  "bullet",
  "hell",
  "peluru",
  "ngelag",
  "pooling",
  "membuat",
  "dibuang",
  "ribuan",
  "sampah",
  "lag",
  "warung",
  "piring",
  "rak",
  "pakai",
  "ulang",
  "500",
  "disembunyikan",
  "dikembalikan",
  "meowtroblast",
  "lancar",
  "mulus",
  "membuang-buang",
];

/** Batas waktu tiap babak (dalam detik, sinkron dengan vo-transkrip.json). */
export const BABAK = {
  hookMulai: 0,
  hookSelesai: 9.7,
  judulMulai: 9.7,
  judulSelesai: 14.0,
  masalah1Mulai: 14.0,
  masalah1Selesai: 21.8,
  masalah2Mulai: 21.8,
  masalah2Selesai: 33.0,
  analogiMasalahMulai: 33.0,
  analogiMasalahSelesai: 41.1,
  analogiSolusiMulai: 41.1,
  analogiSolusiSelesai: 51.6,
  diGameMulai: 51.6,
  diGameSelesai: 63.0,
  bossMulai: 63.0,
  bossSelesai: 71.9,
  gameSayaMulai: 71.9,
  gameSayaSelesai: 76.4,
  penutupMulai: 76.4,
  kartuAkhirMulai: 81.2,
} as const;

/** Generator angka deterministik (pengganti Math.random() agar render Remotion konsisten). */
export const rnd = (benih: number): number => {
  const x = Math.sin(benih * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/** Mengubah detik menjadi jumlah frame bulat. */
export const f = (detik: number): number => Math.round(detik * FPS_VIDEO);

export const ASET = {
  vo: "bullet-pooling/vo.mp3",
  bgm: "bullet-pooling/audio/e7eef74c-0c4b-438e-8600-a9f7fa77d8cc.mp3",
  sfxPowerup: "bullet-pooling/audio/9765f0d7-b4bd-4289-9545-3c22324debd8.mp3",
  sfxFall: "bullet-pooling/audio/f91f29af-d4d6-4420-a706-f3d84a8ffe2d.mp3",
  sfxToink: "bullet-pooling/audio/4cb7a0f5-b40a-41a5-910b-94b1f02ff386.mp3",
  sfxHeal: "bullet-pooling/audio/f256a7ae-5a93-4c4b-961f-292921be7538.mp3",
  tegarDiam: "bullet-pooling/aset/karakter/tegar-1-diam.png",
  tegarBicara: "bullet-pooling/aset/karakter/tegar-2-bicara.png",
  tegarPixel: "bullet-pooling/aset/karakter/Pixel Art Tegar.png",
  tegarPixelTight: "bullet-pooling/aset/karakter/Pixel Art Tegar-tight.png",
  tegarPixelDiam: "bullet-pooling/aset/karakter/tegar-pixel-diam.png",
  tegarPixelBicara: "bullet-pooling/aset/karakter/tegar-pixel-bicara.png",
  tegarPixelMulutBicara: "bullet-pooling/aset/karakter/tegar-pixel-mulut-bicara.png",
  meowChar: "bullet-pooling/aset/gambar/KarakterUtama.png",
  meowCharSingle: "bullet-pooling/aset/gambar/KarakterUtama-single.png",
  meowBullet: "bullet-pooling/aset/gambar/BulletgameMeow.png",
  meowMonster: "bullet-pooling/aset/gambar/MonsterMeow.png",
  meowMonsterSingle: "bullet-pooling/aset/gambar/MonsterMeow-single.png",
  meowLogo: "bullet-pooling/aset/gambar/Logo meow.png",
  meowScreenshot: "bullet-pooling/aset/gambar/meowtroblast-gameplay.png",
  vidVampire: "bullet-pooling/aset/video/Vampire sur real.mp4",
  vidHolocure: "bullet-pooling/aset/video/Holocure.mp4",
  vidBrotato: "bullet-pooling/aset/video/Brotato.mp4",
  vidMeow: "bullet-pooling/aset/video/Meowtroblast game saya.mp4",
} as const;

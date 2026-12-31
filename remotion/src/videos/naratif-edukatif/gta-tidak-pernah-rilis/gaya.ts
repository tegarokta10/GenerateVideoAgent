/**
 * Gaya & waktu video gta-tidak-pernah-rilis.
 * Warna/font/batas caption dibaca dari proyek/naratif-edukatif/gta-tidak-pernah-rilis/karakteristik.md.
 * Waktu babak dari vo-transkrip.json (lihat proyek/naratif-edukatif/gta-tidak-pernah-rilis/rencana-adegan.md).
 */
import { loadFont as muatMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as muatPoppins } from "@remotion/google-fonts/Poppins";
import { createContext } from "react";
import { Easing, getStaticFiles, interpolate, spring } from "remotion";
import transkripJson from "../../../../../proyek/naratif-edukatif/gta-tidak-pernah-rilis/vo-transkrip.json";
import type { Kata } from "../../../lib/transkrip";

export const NAMA = "gta-tidak-pernah-rilis";

/**
 * Dua versi dari video yang sama:
 *  - "ilustrasi": kartu game memakai ilustrasi orisinal (aset/game/ atau gambar vektor cadangan). Aman hak cipta.
 *  - "asli": kartu game memakai cuplikan/gambar GTA ASLI yang disediakan Tegar di aset/game-asli/.
 *    Risiko klaim hak cipta ditanggung Tegar (keputusan 15 Des 2026). Kalau file belum ada → kembali ke ilustrasi.
 */
export type Versi = "ilustrasi" | "asli";
export const VersiCtx = createContext<Versi>("ilustrasi");

export const FONT = {
  poppins: muatPoppins("normal", { weights: ["500", "700", "800"], subsets: ["latin"] }).fontFamily,
  mono: muatMono("normal", { weights: ["700"], subsets: ["latin"] }).fontFamily,
};

export const GAYA = {
  primary: "#5221E6",
  secondary: "#FF4F7B",
  accent: "#FFC83D",
  dark: "#181823",
  dark2: "#241A4A",
  light: "#FBE4FF",
  white: "#FFFFFF",
  info: "#38BDF8",
  tinta: "#0B0B12",
  captionBatasBawah: 1500,
} as const;

export const FPS_VIDEO = 30;
export const TRANSKRIP_KATA: Kata[] = transkripJson.kata;
export const DURASI_VO = transkripJson.durasi; // 109,55 dtk
export const KARTU_PENUTUP_MULAI = DURASI_VO + 0.45; // ±110,0 dtk
export const DURASI_VIDEO = KARTU_PENUTUP_MULAI + 2.5; // ±112,5 dtk

/** Batas babak (detik), sinkron dengan rekaman. */
export const BABAK = {
  hook: [0, 4.7],
  sejarah: [4.7, 39.0],
  dampak: [39.0, 58.3],
  kendala: [58.3, 67.2],
  pasar: [67.2, 87.4],
  pesan: [87.4, 105.5],
  ajakan: [105.5, KARTU_PENUTUP_MULAI],
  penutup: [KARTU_PENUTUP_MULAI, DURASI_VIDEO],
} as const;

/** Kata kunci caption (warna accent). Huruf kecil, tanpa tanda baca. */
export const KATA_KUNCI = [
  "hilang", "1997", "2d", "bebasnya", "2001", "3d", "andreas", "275", "juta", "kopi",
  "2013", "1", "miliar", "3", "2026", "vi", "379", "dampaknya", "openworld", "standar",
  "antarkota", "loading", "liveservice", "budget", "265", "dev", "kecil", "berat", "newzoo",
  "2016", "mobile", "setengahnya", "taketwo", "fenomenal", "teknologi", "ai", "lompatan",
  "programmer", "konten", "video", "bersaing", "adaptasi", "komentar",
];

/**
 * Musik latar: "2020-03-18 Synthwave" oleh Doctor_Dreamchip (Freesound), CC BY 4.0 → wajib kredit
 * di layar (kartu penutup) dan di deskripsi video. Lihat proyek/naratif-edukatif/gta-tidak-pernah-rilis/kredit-audio.md.
 */
export const MUSIK: string | null = `${NAMA}/audio/9b9c078f-2a48-4e34-b353-3808a6ce7ce6.mp3`;
export const KREDIT_MUSIK = "Musik: \u201c2020-03-18 Synthwave\u201d \u2014 Doctor_Dreamchip (CC BY 4.0)";
export const VOLUME_MUSIK = 0.12;

export const ASET = {
  vo: `${NAMA}/vo.mp3`,
  bicara: `${NAMA}/aset/karakter/tegar-gtasa-bicara.png`,
  diam: `${NAMA}/aset/karakter/tegar-gtasa-diam.png`,
  hook: `${NAMA}/aset/karakter/tegar-gtasa-hook.png`,
  keren: `${NAMA}/aset/karakter/tegar-gtasa-keren.png`,
  game: (id: string) => `${NAMA}/aset/game/${id}.png`,
  /** Cuplikan GTA asli: dicari berurutan .mp4, .webm, .png, .jpg, .jpeg, .webp */
  gameAsli: (id: string) => ["mp4", "webm", "png", "jpg", "jpeg", "webp"].map((e) => `${NAMA}/aset/game-asli/${id}.${e}`),
  dokumen: (id: string) => `${NAMA}/aset/dokumen/${id}.png`,
};

/** True kalau file ada di remotion/public (disalin lewat `npm run siapkan -- gta-tidak-pernah-rilis`). */
export const adaFile = (path: string): boolean => getStaticFiles().some((f) => f.name === path);

export const f = (detik: number): number => Math.round(detik * FPS_VIDEO);

/** Angka acak deterministik (pengganti Math.random). */
export const rnd = (benih: number): number => {
  const x = Math.sin(benih * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/** 0→1 dengan spring mulai dari detik `dari` (frame absolut). */
export const pegas = (frame: number, dari: number, damping = 200, fps = FPS_VIDEO): number =>
  spring({ frame: frame - f(dari), fps, config: { damping } });

/** 0→1 linear-ease antara dua detik. */
export const antara = (t: number, a: number, b: number): number =>
  interpolate(t, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

/** Opasitas muncul-hilang sebuah elemen dalam rentang [dari, sampai]. */
export const tampil = (t: number, dari: number, sampai: number, fade = 0.25): number =>
  Math.min(antara(t, dari, dari + fade), 1 - antara(t, sampai - fade, sampai));

/**
 * Mulut terbuka? Aturan Tegar: buka selama kata, tutup 3 frame terakhir;
 * kata > 14 frame berganti buka/tutup tiap ±11 frame.
 */
export const mulutTerbuka = (t: number, fps = FPS_VIDEO): boolean => {
  for (const k of TRANSKRIP_KATA) {
    if (t < k.mulai || t >= k.selesai) continue;
    const panjang = (k.selesai - k.mulai) * fps;
    const di = (t - k.mulai) * fps;
    if (panjang > 5 && di > panjang - 3) return false;
    if (panjang > 14 && Math.floor(di) % 11 >= 8) return false;
    return true;
  }
  return false;
};

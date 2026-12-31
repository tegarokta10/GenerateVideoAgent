// Gaya & waktu: TegarVideo/musik-lirik/VideoSoryy/karakteristik.md, naskah.md (v2: tema "sorry", semua teks bahasa Inggris)
// dan proyek/musik-lirik/kata-jadi-wajah-natty/rencana-adegan.md.
// Lagu: Pamungkas — "Berapa Kali Kita Akan Saling Memaafkan", potongan reff 58,0–82,0 dtk (±94 BPM).
import { loadFont as muatFraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as muatMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as muatSerif } from "@remotion/google-fonts/NotoSerif";
import { loadFont as muatPoppins } from "@remotion/google-fonts/Poppins";

export const NAMA = "kata-jadi-wajah-natty";
export const DURASI = 720; // 24,0 dtk @30 fps

export const LAGU = {
  file: "audio/lagu-penuh.mp3",
  mulaiDetik: 58.0, // potongan lagu yang dipakai: 58,0–82,0 dtk
  // Ketukan hasil analisis: t = 0,62 + k × 0,6385 dtk (dihitung dari awal potongan)
  fase: 0.62,
  periode: 0.6385,
};
/** Frame ketukan ke-k (dari awal video). */
export const ketukan = (k: number) => Math.round((LAGU.fase + k * LAGU.periode) * 30);

export const W = {
  emas: "#FFC83D",
  ungu: "#5221E6",
  unguMuda: "#B9A6FF",
  oranye: "#FF7A59",
  langit: "#0B1026",
  langitBawah: "#050714",
  krem: "#F3E9D2",
  editor: "#0E1330",
  nomorBaris: "#4A5280",
  komentar: "#7C86B8",
};

const serif = muatSerif("normal", { weights: ["700"], subsets: ["latin"] });
export const SERIF_SIAP = serif.waitUntilDone;

export const FONT = {
  kata: serif.fontFamily,
  pov: muatPoppins("normal", { weights: ["700"], subsets: ["latin"] }).fontFamily,
  miring: muatFraunces("italic", { weights: ["600"], subsets: ["latin"] }).fontFamily,
  mono: muatMono("normal", { weights: ["400", "700"], subsets: ["latin"] }).fontFamily,
};

// Mozaik: dunia 1080x1130, tengah layar mozaik = (540, 565).
export const MOZAIK = { lebar: 1080, tinggi: 1130, tengahX: 540, tengahY: 565 };
// Foto 1299x1211 diskalakan ×0,831 dan diletakkan mulai Y 80.
export const FOTO = { skala: 1080 / 1299, atas: 80 };
// Kalimat disusun rapat per baris (seperti halaman teks). Huruf menjadi "jendela" yang memperlihatkan nada foto.
export const BARIS = { tinggi: 10, ukuran: 10, jarak: 4 };
// Nada foto: kontras lokal, gamma, dan lapisan foto tipis di sela huruf agar wajah terbaca.
export const NADA = { kontrasLokal: 0.3, gamma: 1.4, lapisanBawah: 0.12, dasar: 0.05 };

export const DAHI = { x: 515, y: 329 };
export const KATA_PAHLAWAN = "I'm sorry";

// Titik wajah yang dikunjungi kursor (koordinat dunia) + kalimat maaf di label.
export type Titik = { nama: string; x: number; y: number; tiba: number; kalimat: string; arahLabel: "atas" | "bawah" };
export const TITIK: Titik[] = [
  { nama: "GLASSES", x: 274, y: 512, tiba: ketukan(18), kalimat: "sorry I didn't see it sooner", arahLabel: "atas" },
  { nama: "EYES", x: 582, y: 433, tiba: ketukan(20), kalimat: "sorry for every tear", arahLabel: "atas" },
  { nama: "BROOCH", x: 790, y: 458, tiba: ketukan(22), kalimat: "sorry for the little things", arahLabel: "bawah" },
  { nama: "SMILE", x: 532, y: 662, tiba: ketukan(24), kalimat: "sorry I ever made it fade", arahLabel: "bawah" },
];

// Waktu utama (semua jatuh di ketukan).
export const T = {
  mundur: ketukan(4), // "Oh" di lagu ±2,9 dtk → kamera mundur
  gelombang: [ketukan(7), ketukan(9), ketukan(11)],
  kursorMasuk: ketukan(17),
  selesaiTitik: ketukan(26),
  kalimat: ketukan(27),
  kilau: ketukan(29),
  kembali: ketukan(33),
};

// Kamera: dua kunci berurutan yang sama = diam.
export type Kunci = { frame: number; x: number; y: number; z: number };
export const KAMERA: Kunci[] = [
  { frame: 0, x: DAHI.x, y: DAHI.y, z: 3.2 },
  { frame: T.mundur, x: DAHI.x, y: DAHI.y, z: 3.2 },
  { frame: T.gelombang[0], x: 540, y: 565, z: 1 },
  { frame: T.selesaiTitik, x: 540, y: 565, z: 1 },
  { frame: T.kalimat, x: 540, y: 500, z: 1.12 },
  { frame: T.kembali, x: 540, y: 500, z: 1.12 },
  { frame: 705, x: DAHI.x, y: DAHI.y, z: 3.2 },
  { frame: 720, x: DAHI.x, y: DAHI.y, z: 3.2 },
];

export const KALIMAT = { teks: "I'm sorry, Natty", y: 930 };

// Baris kode: [frame mulai diketik, teks].
export const KODE: { mulai: number; teks: string; tambah?: { mulai: number; teks: string } }[] = [
  { mulai: 4, teks: '// typed "sorry" until it looked like you' },
  { mulai: 50, teks: "const lines = apologies(JUMLAH)" },
  { mulai: T.mundur, teks: 'camera.pullBack(from: "I\'m sorry")' },
  { mulai: T.gelombang[0], teks: "lines.arrangeInto(photo)", tambah: { mulai: T.gelombang[2], teks: ".grayscale()" } },
  { mulai: T.kursorMasuk, teks: "cursor.visit(glasses, eyes, brooch, smile)" },
  { mulai: T.selesaiTitik, teks: "spot.glow().bloom().drift()" },
  { mulai: T.kalimat, teks: 'whisper("I\'m sorry, Natty")' },
  { mulai: T.kembali, teks: 'camera.pushIn(to: "I\'m sorry") // loop' },
];
export const KODE_HAPUS = 690;

export const TEKS_MIRING = [
  { mulai: T.mundur + 6, selesai: T.gelombang[1] + 20, teks: "every line, another way to say sorry…" },
  { mulai: T.gelombang[2] + 10, selesai: T.kursorMasuk - 6, teks: "…and every one of them is for you." },
];

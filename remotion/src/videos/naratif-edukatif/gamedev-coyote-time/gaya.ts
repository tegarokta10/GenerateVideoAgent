// Gaya: proyek/naratif-edukatif/gamedev-coyote-time/karakteristik.md (marker-paper versi Tegar)
// + ciri khas pribadi Tegar (TegarVideo/naratif-edukatif/VideoPooling/SKILL.md): AI Tegar, badge hook, label seri, TV., kartu penutup.
// Waktu dihitung OTOMATIS dari vo-transkrip.json, jadi tetap pas setelah hook direkam ulang.
import { loadFont as muatKalam } from "@remotion/google-fonts/Kalam";
import { loadFont as muatPoppins } from "@remotion/google-fonts/Poppins";
import transkrip from "../../../../../proyek/naratif-edukatif/gamedev-coyote-time/vo-transkrip.json";

export const NAMA = "gamedev-coyote-time";
export const TRANSKRIP = transkrip;
export const SERI = "Jurnal Belajar Video AI · hal. 8";

export const W = {
  tinta: "#1B1C20",
  ungu: "#5221E6",
  merah: "#E23B2E",
  pink: "#FF4F7B", // badge hook (secondary Tegar)
  kuning: "#FFC83D", // stabilo kata kunci, koin, titik tanda tangan (accent Tegar)
  kertas: "#FAF9F5",
  kertasBawah: "#F1EEE6",
  bayang: "rgba(27,28,32,0.18)",
};

export const FONT = muatKalam("normal", { weights: ["400", "700"], subsets: ["latin"] }).fontFamily;
export const FONT_TEGAR = muatPoppins("normal", { weights: ["600", "800"], subsets: ["latin"] }).fontFamily;

// ---------- Waktu dari transkrip ----------
const bersih = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const KATA = transkrip.kata.map((k) => ({ ...k, b: bersih(k.kata), f: Math.round(k.mulai * 30) }));

/** Frame kata `teks` pertama yang mulai setelah frame `setelah`. */
const cari = (teks: string, setelah = -1, cadangan = 0) => {
  const t = bersih(teks);
  const k = KATA.find((x) => x.b === t && x.f > setelah);
  return k ? k.f : cadangan;
};

export const DURASI_VO = Math.round(transkrip.durasi * 30);
export const LAMA_PENUTUP = 75; // kartu penutup 2,5 dtk
export const DURASI = DURASI_VO + LAMA_PENUTUP;

const namanya = cari("namanya", -1, 234);
// Hook B: "Kamu pernah lompat padahal kaki sudah lewat tepi? Anehnya tetap berhasil."
// Cadangan (sebelum hook direkam ulang): proporsi dari panjang hook.
const hTepi = cari("tepi", -1, 99999);
export const H = {
  akhir: namanya,
  tepi: hTepi < namanya ? hTepi : Math.round(namanya * 0.45),
  anehnya: cari("anehnya", -1, Math.round(namanya * 0.62)),
  berhasil: cari("berhasil", -1, Math.round(namanya * 0.8)),
};

const time = cari("time", namanya);
const tepi = cari("tepi", namanya);
const tanpa = cari("tanpa", namanya);
const pemain = cari("pemain", tanpa);
const ai2 = cari("ai", pemain);
const stiknya = cari("stiknya", ai2);
const studi = cari("studi", stiknya);
const menyuruh = cari("menyuruh", studi);
const bertanya = cari("bertanya", menyuruh);
const memang = cari("memang", bertanya);
const tahu = cari("tahu", memang);
const tambahkan = cari("tambahkan", tahu);

export const K = {
  namanya,
  time,
  klipMulai: cari("lepas", time, time + 40) - 6,
  tepi,
  lompat: cari("lompat", tepi - 60),
  sekejap: cari("sekejap", tepi),
  tanpa,
  curang: cari("curang", tanpa),
  pemain,
  merasakannya: cari("merasakannya", pemain),
  ai2,
  kodenya: cari("kodenya", ai2),
  ai3: cari("ai", ai2 + 10),
  stiknya,
  aneh: cari("aneh", stiknya),
  kamu: cari("kamu", stiknya),
  studi,
  menyuruh,
  kodenya2: cari("kodenya", menyuruh),
  bertanya,
  kenapa: cari("kenapa", bertanya),
  paham: cari("paham", bertanya + 10),
  lambat: cari("lambat", memang),
  menyuruh2: cari("menyuruh", memang),
  tahu,
  tambahkan,
  time2: cari("time", tambahkan),
  trik: cari("trik", tambahkan),
};

/** Lembar: [mulai, selesai] dalam frame. Lembar dikelupas mulai `selesai` (±14 frame). */
export const LEMBAR: [number, number][] = [
  [0, namanya - 15],
  [namanya - 15, tanpa - 10],
  [tanpa - 10, ai2 - 13],
  [ai2 - 13, studi - 23],
  [studi - 23, memang - 8],
  [memang - 8, tahu - 27],
  [tahu - 27, DURASI_VO + 4],
  [DURASI_VO + 4, DURASI + 20],
];
export const LAMA_KELUPAS = 14;

// Kata caption yang diwarnai (huruf kecil tanpa tanda baca).
export const KATA_UNGU = ["ai", "game", "kodenya", "menyuruh", "lompat"];
export const KATA_MERAH = ["coyote", "time", "curang", "kamu", "anthropic", "paham", "kenapa", "tepat", "lambat", "enak", "tepi"];
/** Kata penegas: diberi stabilo kuning + percikan bintang saat diucapkan. */
export const KATA_BINTANG = ["berhasil", "kamu", "paham", "rasa"];

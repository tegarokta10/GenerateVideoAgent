// Gaya: proyek/naratif-edukatif/gamedev-delta-time/karakteristik.md (blueprint versi Tegar) + ciri khas Tegar.
// Rencana: proyek/naratif-edukatif/gamedev-delta-time/rencana-adegan.md. Waktu dibaca OTOMATIS dari vo-transkrip.json.
import { loadFont as muatArsitek } from "@remotion/google-fonts/ArchitectsDaughter";
import { loadFont as muatB612 } from "@remotion/google-fonts/B612";
import { loadFont as muatPoppins } from "@remotion/google-fonts/Poppins";
import transkrip from "../../../../../proyek/naratif-edukatif/gamedev-delta-time/vo-transkrip.json";

export const NAMA = "gamedev-delta-time";
export const TRANSKRIP = transkrip;
export const SERI = "Jurnal Belajar Video AI · hal. 9";
/** Sumber gameplay di kartu penutup. Isi `tautan` (mis. itch.io / Play Store) bila sudah ada; kosong = tidak ditampilkan. */
export const MEOWTROBLAST = { judul: "Meowtroblast", oleh: "game buatan Tegar", tautan: "" };

export const W = {
  kertas: "#18336B",
  grid: "#2A58A6",
  garis: "#E7F0F9",
  ungu: "#B9A6FF", // hanya Δt & rumus
  merah: "#C8342B", // hanya stempel PATCH
  meja: "#0D1116",
  pink: "#FF4F7B", // badge hook (ciri khas Tegar)
  unguTegar: "#5221E6",
  kuning: "#FFC83D",
};

export const FONT = muatArsitek("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const FONT_UKUR = muatB612("normal", { weights: ["400", "700"], subsets: ["latin"] }).fontFamily;
export const FONT_TEGAR = muatPoppins("normal", { weights: ["600", "800"], subsets: ["latin"] }).fontFamily;

const bersih = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const KATA = transkrip.kata.map((k) => ({ b: bersih(k.kata), f: Math.round(k.mulai * 30) }));
const cari = (teks: string, setelah = -1, cadangan = 0) => {
  const t = bersih(teks);
  const k = KATA.find((x) => x.b === t && x.f > setelah);
  return k ? k.f : cadangan;
};

export const DURASI_VO = Math.round(transkrip.durasi * 30);
export const LAMA_PENUTUP = 75;
export const DURASI = DURASI_VO + LAMA_PENUTUP;

const jawabannya = cari("jawabannya");
const menggambar = cari("menggambar", jawabannya);
const misalnya = cari("misalnya", menggambar);
const sungguhan = cari("sungguhan", misalnya);
const solusinya = cari("solusinya", sungguhan);
const tapi = cari("tapi", solusinya);

export const K = {
  kencang: cari("kencang"),
  lari: cari("lari"),
  cepat: cari("cepat"),
  jawabannya,
  delta: cari("delta", jawabannya - 1),
  menggambar,
  frame: cari("frame", menggambar),
  fps: cari("fps", menggambar),
  misalnya,
  lima: cari("lima", misalnya),
  k120: cari("120", misalnya),
  jauh: cari("jauh", misalnya),
  sungguhan,
  dark: cari("dark", sungguhan),
  k60: cari("60", sungguhan),
  rusak: cari("rusak", sungguhan),
  kerusakannya: cari("kerusakannya", sungguhan),
  patch: cari("patch", sungguhan),
  solusinya,
  dikali: cari("dikali", solusinya),
  cepat2: cari("cepat", solusinya),
  lambat: cari("lambat", solusinya),
  hasilnya: cari("hasilnya", solusinya),
  sama: cari("sama", solusinya),
  tapi,
  menambah: cari("menambah", tapi),
  lemah: cari("lemah", tapi),
  patah: cari("patahpatah", tapi),
  berapa: cari("berapa", tapi),
};

/** Stasiun di lembar cetak biru: [frame kamera mulai turun]. Tinggi tiap stasiun 1200 px. */
export const TINGGI_STASIUN = 1200;
export const STASIUN = [0, jawabannya, menggambar - 10, misalnya - 9, sungguhan - 10, solusinya - 10, tapi - 8];
export const PENUTUP = DURASI_VO + 2;

export const KATA_UNGU = ["delta", "time", "frame", "fps", "dikali", "sama", "120", "60", "patch", "lemah", "patahpatah"];
export const KATA_BINTANG = ["kencang", "sama", "patahpatah"];

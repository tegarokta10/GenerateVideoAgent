// Gaya video cerita-tahun-baru-ngelag ("Hitung Mundur Ngelag"), dibaca dari TegarVideo/cerita-suka-suka/karakteristik.md
// (seri Cerita Suka-Suka) + rencana proyek/cerita-suka-suka/cerita-tahun-baru-ngelag/rencana-adegan.md. Warna tidak ditulis mati di komponen lain.
import { loadFont } from "@remotion/google-fonts/Poppins";
import transkripJson from "../../../../../proyek/cerita-suka-suka/cerita-tahun-baru-ngelag/vo-transkrip.json";
import susunanJson from "../../../../../proyek/cerita-suka-suka/cerita-tahun-baru-ngelag/vo-susunan.json";
import type { Transkrip } from "../../../lib/transkrip";

const { fontFamily } = loadFont("normal", { weights: ["600", "800"], subsets: ["latin"] });

export const GAYA = {
  primary: "#FF5A36",
  secondary: "#5221E6",
  accent: "#FFD23F",
  dark: "#1E1B2E",
  light: "#FFF8EC",
  font: fontFamily,
  // caption (karakteristik: tepi bawah Y 1500, 2 baris, ±26 karakter, 60 px, garis tepi 8 px)
  captionBawah: 1500,
  captionUkuran: 60,
  captionPerBaris: 26,
  captionGaris: 8,
  // dunia malam
  langitAtas: "#0d1240",
  langitBawah: "#4a2f7a",
  daun: "#3f8f48",
  kayu: "#B5763A",
  stkKuning: "#F7C52B",
  stkHitam: "#1C1C1C",
  stkMerah: "#D7262E",
  hijauBar: "#3ddc6a",
  labelSeri: "Cerita Suka-Suka · ep. 2",
};

export const TRANSKRIP = transkripJson as Transkrip;
type Potongan = { baris: number; siapa: string; mulai: number; selesai: number };
export const SUSUNAN = (susunanJson as { durasi: number; potongan: Potongan[] }).potongan;
export const FPS = 30;
/** tanpa ekor: frame terakhir menyambung ke frame 0 (suara "Sepuluh…" di akhir -> "sembilan…" di awal) */
export const DURASI_FRAME = Math.round(TRANSKRIP.durasi * FPS);
export const DURASI_DETIK = DURASI_FRAME / FPS;
export const F = (detik: number) => Math.round(detik * FPS);

/** waktu mulai kata ke-n yang cocok (huruf kecil, tanpa tanda baca), dicari setelah detik `setelah`.
 *  Dengan ini adegan tetap pas walau VO disusun ulang. */
const bersih = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
export const kata = (teks: string, setelah = 0): number => {
  const k = TRANSKRIP.kata.find((w) => w.mulai >= setelah - 0.01 && bersih(w.kata) === bersih(teks));
  if (!k) throw new Error(`kata "${teks}" tidak ada di transkrip setelah ${setelah}`);
  return k.mulai;
};
/** waktu potongan baris naskah (dari vo-susunan.json) */
export const baris = (n: number) => SUSUNAN.find((p) => p.baris === n)!;

/** cap waktu adegan (detik VO), semuanya diturunkan dari transkrip */
export const T = (() => {
  const ngelag = kata("ngelag");
  const macet = kata("macet");
  const tulisan = kata("muncul", ngelag);
  const unduh = kata("mengunduh");
  const p99 = kata("99", unduh);
  const pateni = kata("pateni"), uripno = kata("uripno");
  const mati = kata("dimatikan"), hidup = kata("dihidupkan");
  const masih = kata("masih"), masih99 = kata("99", masih);
  const pesan = kata("pesan"), penuh = kata("penyimpanan"), hapusKenangan = kata("kenangan");
  const utang = kata("utangku"), ae = kata("ae", utang), ditolak = kata("ditolak");
  const hapusFile = kata("aku", ditolak), begadang = kata("begadang");
  const p100 = kata("100");
  const selamat = kata("selamat");
  const catatan = kata("catatan"), perbaikan = kata("perbaikan"), senin = kata("senin");
  const sopo = kata("sopo"), iku = kata("iku", sopo);
  const yaWis = kata("ya", iku), sepuluh = kata("sepuluh", yaWis);
  return { ngelag, macet, tulisan, unduh, p99, pateni, uripno, mati, hidup, masih, masih99, pesan, penuh, hapusKenangan,
    utang, ae, ditolak, hapusFile, begadang, p100, selamat, catatan, perbaikan, senin, sopo, iku, yaWis, sepuluh };
})();

/** kata lucu/penting yang menyala kuning di caption (huruf kecil, tanpa tanda baca) */
export const KATA_KUNCI = ["ngelag", "macet", "99", "pateni", "uripno", "penyimpanan", "penuh", "utangku", "ditolak",
  "jadwal", "begadang", "100", "senin", "jaluk"];

/** segmen bicara tiap tokoh (detik) untuk gerak mulut, dari vo-susunan.json */
const bagian = (siapa: string) => SUSUNAN.filter((p) => p.siapa === siapa).map((p): [number, number] => [p.mulai, p.selesai]);
export const DIALOG: Record<string, [number, number][]> = {
  warkop: bagian("warkop"),
  pakrt: bagian("pakrt"),
  warga: bagian("warga"),
};

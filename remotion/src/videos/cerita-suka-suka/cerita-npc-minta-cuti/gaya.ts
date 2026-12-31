// Gaya video cerita-npc-minta-cuti ("NPC Minta Cuti"), dibaca dari proyek/cerita-suka-suka/cerita-npc-minta-cuti/karakteristik.md
// + rencana proyek/cerita-suka-suka/cerita-npc-minta-cuti/rencana-adegan.md. Warna tidak ditulis mati di komponen lain.
import { loadFont } from "@remotion/google-fonts/Poppins";
import { loadFont as loadPiksel } from "@remotion/google-fonts/PressStart2P";
import transkripJson from "../../../../../proyek/cerita-suka-suka/cerita-npc-minta-cuti/vo-transkrip.json";
import susunanJson from "../../../../../proyek/cerita-suka-suka/cerita-npc-minta-cuti/vo-susunan.json";
import type { Transkrip } from "../../../lib/transkrip";

const { fontFamily } = loadFont("normal", { weights: ["600", "800"], subsets: ["latin"] });
const { fontFamily: piksel } = loadPiksel("normal", { weights: ["400"], subsets: ["latin"] });

export const GAYA = {
  primary: "#FF5A36",
  secondary: "#5221E6",
  accent: "#FFD23F",
  dark: "#1E1B2E",
  light: "#FFF8EC",
  font: fontFamily,
  piksel,
  captionBawah: 1500,
  captionUkuran: 60,
  captionPerBaris: 26,
  captionGaris: 8,
  // Meowtroblast (aset game Tegar)
  peluru: "#F5A54A",
  peluruTepi: "#8E4A3A",
  meow: "#141414",
  game: "#22393D",
  hp: "#E53935",
  logo: "#FF6A1F",
  // kamar
  kayu: "#A86B3C",
  dinding: "#EFE3CF",
  lantai: "#C9B8A0",
  kabel: "#2A2A2A",
  langitMalam: "#0e1440",
  labelSeri: "Cerita Suka-Suka · ep. 3",
};

export const TRANSKRIP = transkripJson as Transkrip;
type Potongan = { baris: number; siapa: string; mulai: number; selesai: number };
export const SUSUNAN = (susunanJson as { durasi: number; potongan: Potongan[] }).potongan;
export const FPS = 30;
/** tanpa ekor: frame terakhir (laptop tertutup) menyambung ke frame 0 (laptop dibuka) */
export const DURASI_FRAME = Math.round(TRANSKRIP.durasi * FPS);
export const DURASI_DETIK = DURASI_FRAME / FPS;
export const F = (detik: number) => Math.round(detik * FPS);

const bersih = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
/** waktu mulai kata pertama yang cocok setelah detik `setelah` (diturunkan dari transkrip) */
export const kata = (teks: string, setelah = 0): number => {
  const k = TRANSKRIP.kata.find((w) => w.mulai >= setelah - 0.01 && bersih(w.kata) === bersih(teks));
  if (!k) throw new Error(`kata "${teks}" tidak ada di transkrip setelah ${setelah}`);
  return k.mulai;
};
const baris = (n: number) => SUSUNAN.find((p) => p.baris === n)!;

/** cap waktu adegan (detik VO) */
export const T = (() => {
  const cuti = kata("cuti");
  const meow = baris(2).mulai, meowSelesai = baris(2).selesai;
  const kutembak = kata("kutembak");
  const peluruMulai = baris(4).mulai, tembak1 = kata("ditembakno"), disimpen = kata("disimpen"), tembak2 = kata("ditembakno", disimpen);
  const pooling = kata("object"), mulih = baris(6).mulai;
  const xp = kata("xp"), dobel = kata("dobel"), skin = kata("skin"), bonus = kata("bonus"), bonusSelesai = baris(9).selesai;
  const iku = baris(10).mulai, dompete = kata("dompete");
  const yaWis = kata("ya", dompete), monsternya = kata("monsternya");
  const jalanku = kata("jalanku"), terus = kata("terus", jalanku), lembur = kata("lembur");
  const sepurane = kata("sepurane"), tugas = kata("tugas");
  const ayo = kata("ayo"), busnya = kata("busnya"), charger = kata("charger");
  const tulung = baris(17).mulai, surungen = kata("surungen");
  const lalu = kata("lalu", surungen), npc = kata("npc");
  const lha = kata("lha"), cutine = kata("cutine"), punchSelesai = baris(19).selesai;
  return { cuti, meow, meowSelesai, kutembak, peluruMulai, tembak1, disimpen, tembak2, pooling, mulih, xp, dobel, skin, bonus, bonusSelesai,
    iku, dompete, yaWis, monsternya, jalanku, terus, lembur, sepurane, tugas, ayo, busnya, charger, tulung, surungen, lalu, npc, lha, cutine, punchSelesai };
})();

/** kata lucu/penting yang menyala kuning di caption */
export const KATA_KUNCI = ["cuti", "kutembak", "pooling", "xp", "dobel", "dompete", "lembur", "tugas", "charger", "surungen", "npc", "cutine"];

const bagian = (siapa: string) => SUSUNAN.filter((p) => p.siapa === siapa).map((p): [number, number] => [p.mulai, p.selesai]);
/** segmen bicara tiap tokoh (detik) untuk gerak mulut */
export const DIALOG: Record<string, [number, number][]> = { meow: bagian("meow"), peluru: bagian("peluru"), lembur: bagian("lembur") };

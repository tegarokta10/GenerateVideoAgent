// Gaya & linimasa: proyek/recap/recap-run-2026/karakteristik.md + rencana-adegan.md
import { staticFile } from "remotion";

export const NAMA = "recap-run-2026";

export const WARNA = {
  oranye: "#FC6412",
  ungu: "#5221E6",
  gelap: "#14110F",
  krem: "#FCF8EE",
  aprikot: "#FAD8BA",
  oranyeTeks: "#B8430A",
  pendukung: "#6B5A4E",
  // Tegar mini, dari foto aslinya
  kaus: "#6F6078",
  hitam: "#1B1A20",
  kulit: "#B97B56",
  sepatu: "#F1DFC6",
} as const;

/** Teks layar per bahasa. Video Tegar = en, template recap-lari = id. */
export const TEKS = {
  id: {
    judul: "SETAHUN LARI", hook: "Semua lariku setahun, jadi satu bola",
    lari: "LARI", waktu: "WAKTU LARI", tanjakan: "TANJAKAN", kali: "×", jam: "j",
    desimal: ",", ribuan: ".", naik: (m: string) => `naik ${m} m`,
    bulan: ["JAN", "FEB", "MAR", "APR", "MEI", "JUN", "JUL", "AGU", "SEP", "OKT", "NOV", "DES"],
  },
  en: {
    judul: "MY RUNS IN", hook: "A whole year of runs, in one globe",
    lari: "RUNS", waktu: "TIME", tanjakan: "ELEVATION", kali: "", jam: "h",
    desimal: ".", ribuan: ",", naik: (m: string) => `${m} m climb`,
    bulan: ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"],
  },
};
export type Bahasa = keyof typeof TEKS;

/** false = video tanpa Tegar mini di atas bola */
export const PAKAI_PELARI = true;

export const TEPI = 72;
export const HURUF = "ArchivoLebar";

/** Identitas di layar. Template "recap-lari" menimpanya lewat lari.json (scripts/buat-recap.py). */
export type Profil = {
  akun: string;
  label: string;
  /** relatif terhadap folder publik video; null = huruf awal akun */
  foto: string | null;
  ajakan: string;
  sorotan: string;
  detail: "tanjakan" | "waktu";
  ungu: string;
  /** kosong = id */
  bahasa?: Bahasa;
};
export const PROFIL_TEGAR: Profil = {
  akun: "@tegar.ov",
  label: "Beginner Runner",
  foto: "aset/profil.jpg",
  ajakan: "How many km did you run this year?",
  sorotan: "BIGGEST CLIMB",
  detail: "tanjakan",
  ungu: WARNA.ungu,
  bahasa: "en",
};

const sudahDimuat = new Map<string, Promise<unknown>>();
/** Huruf lokal (OFL) di remotion/public/<folder>/aset/font/. */
export const muatHuruf = (folder: string) => {
  const ada = sudahDimuat.get(HURUF);
  if (ada) return ada;
  const janji = Promise.all(
    [500, 800, 900].map((berat) =>
      new FontFace(HURUF, `url(${staticFile(`${folder}/aset/font/ArchivoLebar-${berat}.ttf`)})`, { weight: String(berat) })
        .load()
        .then((f) => document.fonts.add(f)),
    ),
  ).catch((e) => {
    sudahDimuat.delete(HURUF);
    console.error(`Huruf gagal dimuat dari public/${folder}/aset/font`, e);
  });
  sudahDimuat.set(HURUF, janji);
  return janji;
};

/** Musik video Tegar (file lokal, tidak ikut ke GitHub). Tanpa file ini video tetap jalan, tanpa suara. */
export const MUSIK = { file: "audio/negoro-angin.mp3", mulai: 3, volume: 0.8 } as const;

/**
 * Linimasa mengikuti musik (birama 1,97 dtk, dihitung dari detik ke-3 lagu):
 * lepas = birama ke-6, sorotan = musik mengecil, denyut = bass masuk lagi, total = akhir baris lagu.
 */
const WAKTU_MUSIK = {
  hookSelesai: 2.5, kalenderSelesai: 9.2, lepas: 9.83, bolaUtuh: 11.4, sorotan: 12.8,
  sorotanPulang: 15.15, denyut: 15.74, ajakan: 16.7, total: 20,
};

/** Linimasa dalam detik. Kurang dari 25 lari: kalender dipersingkat 3 detik. */
export const buatWaktu = (jumlahLari: number, musik = false) => {
  if (musik) return WAKTU_MUSIK;
  const g = jumlahLari < 25 ? 3 : 0;
  return {
    hookSelesai: 2.5,
    kalenderSelesai: 8.9 - g,
    lepas: 9.5 - g,
    bolaUtuh: 11 - g,
    sorotan: 12 - g,
    sorotanPulang: 14.05 - g,
    denyut: 14.5 - g,
    ajakan: 15.5 - g,
    total: 18 - g,
  };
};
export type Waktu = ReturnType<typeof buatWaktu>;

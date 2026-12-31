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

export const TEKS = {
  judul: "SETAHUN LARI",
  hook: "Semua lariku setahun, jadi satu bola",
} as const;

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
};
export const PROFIL_TEGAR: Profil = {
  akun: "@tegar.ov",
  label: "Pelari Pemula",
  foto: "aset/profil.jpg",
  ajakan: "Kamu lari berapa km tahun ini?",
  sorotan: "PALING NANJAK",
  detail: "tanjakan",
  ungu: WARNA.ungu,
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

/** Linimasa dalam detik. Kurang dari 25 lari: kalender dipersingkat 3 detik. */
export const buatWaktu = (jumlahLari: number) => {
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

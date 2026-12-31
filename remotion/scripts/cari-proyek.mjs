// Mencari folder video berdasarkan namanya: proyek/<kategori>/<nama>/ (atau proyek/<nama>/ tanpa kategori).
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

export const cariProyek = (akar, nama) => {
  const induk = join(akar, "proyek");
  const kategori = readdirSync(induk, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => join(induk, d.name, nama));
  return [join(induk, nama), ...kategori].find((p) => existsSync(p)) ?? null;
};

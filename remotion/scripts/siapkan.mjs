// Menyalin vo.mp3 (dan aset lain) dari proyek/<kategori>/<nama>/ ke remotion/public/<nama>/
// agar bisa dipakai lewat staticFile("<nama>/vo.mp3").
// Pemakaian: npm run siapkan -- <nama>
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { cariProyek } from "./cari-proyek.mjs";

const nama = process.argv[2];
if (!nama) {
  console.error("Pemakaian: npm run siapkan -- <nama-video>");
  process.exit(1);
}

const akar = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const sumber = cariProyek(akar, nama);
if (!sumber) {
  console.error(`Folder tidak ada: proyek/<kategori>/${nama}`);
  process.exit(1);
}

const tujuan = join(akar, "remotion", "public", nama);
mkdirSync(tujuan, { recursive: true });
for (const f of ["vo.mp3"]) {
  const dari = join(sumber, f);
  if (existsSync(dari)) {
    cpSync(dari, join(tujuan, f));
    console.log(`Disalin: ${f}`);
  }
}
if (existsSync(join(sumber, "aset"))) {
  cpSync(join(sumber, "aset"), join(tujuan, "aset"), { recursive: true });
  console.log("Disalin: aset/");
}
if (existsSync(join(sumber, "audio"))) {
  cpSync(join(sumber, "audio"), join(tujuan, "audio"), { recursive: true });
  console.log("Disalin: audio/ (musik & efek suara dari Openverse)");
}
console.log(`Siap: remotion/public/${nama}/`);

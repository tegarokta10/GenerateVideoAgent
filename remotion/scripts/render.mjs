// DIJALANKAN OLEH PENGGUNA, BUKAN AGEN.
// Pemakaian: npm run render -- <nama>
// Hasil: ../proyek/<nama>/out/<nama>.mp4 (H.264, yuv420p)
import { spawnSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const nama = process.argv[2];
if (!nama) {
  console.error("Pemakaian: npm run render -- <nama-video>");
  process.exit(1);
}

const akarRemotion = join(dirname(fileURLToPath(import.meta.url)), "..");
const keluarDir = join(akarRemotion, "..", "proyek", nama, "out");
mkdirSync(keluarDir, { recursive: true });
const keluar = join(keluarDir, `${nama}.mp4`);

const jalan = (args) =>
  spawnSync("npx", args, { cwd: akarRemotion, stdio: "inherit", shell: true }).status ?? 1;

// Salin vo.mp3 dulu (kalau ada), lalu render.
spawnSync("node", ["scripts/siapkan.mjs", nama], { cwd: akarRemotion, stdio: "inherit", shell: true });

const kode = jalan([
  "remotion", "render", "src/index.ts", nama, `"${keluar}"`,
  "--codec=h264", "--pixel-format=yuv420p",
  "--gl=angle", "--concurrency=2", "--timeout=120000",
]);
if (kode === 0) console.log(`\nSelesai: ${keluar}`);
process.exit(kode);

// Menyalin skills/ ke .claude/skills/ agar Claude Code otomatis mengenali skill.
// Jalankan dari akar repo: node scripts/sinkron-skills.mjs
import { cpSync, rmSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const akar = join(dirname(fileURLToPath(import.meta.url)), "..");
const tujuan = join(akar, ".claude", "skills");
rmSync(tujuan, { recursive: true, force: true });
mkdirSync(tujuan, { recursive: true });
cpSync(join(akar, "skills"), tujuan, { recursive: true });
console.log("Skill disalin ke .claude/skills/");

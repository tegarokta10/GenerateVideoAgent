// Linimasa adegan "NPC Minta Cuti" (dari proyek/cerita-npc-minta-cuti/rencana-adegan.md): kamera, posisi & akting tokoh.
// Semua waktu = detik vo.mp3, diturunkan dari transkrip lewat T (gaya.ts). Semua gerak dihitung dari frame (tanpa acak).
import * as THREE from "three";
import type { Expr, FrontOpts } from "./toon";
import type { PoseMeow, PosePeluru } from "./meow";
import { DIALOG, DURASI_DETIK, T } from "./gaya";
import { LAPTOP, MEJA_Y, X_GAME } from "./dunia";

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
export const io = (x: number) => x * x * (3 - 2 * x);
export const eo = (x: number) => 1 - Math.pow(1 - x, 3);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const pop = (t: number, a: number, dur = 0.35) => { const k = seg(t, a, a + dur); return k <= 0 ? 0 : 1 + Math.sin(k * Math.PI) * 0.25 * (1 - k) + (eo(k) - 1); };
const urutan = <X,>(t: number, daftar: [number, X][]) => { let e = daftar[0][1]; for (const [at, x] of daftar) if (t >= at) e = x; return e; };
const kedip = (f: number, p: number, s: number) => ((f + s) % p > p - 4 ? 1 : 0);
const hop = (t: number, a: number, d: number, h: number) => (t >= a && t < a + d ? Math.sin(Math.PI * seg(t, a, a + d)) * h : 0);
const bicara = (t: number, siapa: string, f: number) => {
  for (const [a, b] of DIALOG[siapa] ?? []) if (t >= a && t <= b) return clamp01(0.55 + 0.45 * Math.sin(f * 1.25)) * (Math.sin(f * 0.23) > -0.6 ? 1 : 0.15);
  return 0;
};

// ---------------- tata letak ----------------
export const AKU: [number, number] = [-0.6, 0.55];                 // duduk di bantal, kiri depan meja
export const LAYAR: [number, number, number] = [LAPTOP[0], LAPTOP[1] + 0.14, LAPTOP[2] - 0.13]; // tengah layar laptop (terbuka)
export const MEOW_DARAT: [number, number] = [0.3, 0.04];
export const POOL: [number, number] = [-0.12, 0.22];
/** barisan peluru di meja (x, z) */
export const BARIS: [number, number][] = Array.from({ length: 6 }, (_, i) => [-0.36 + i * 0.055, 0.1 + (i % 2) * 0.03]);
export const BUS_DATANG: [number, number] = [0.95, 0.25];
export const BUS_NYANGKUT: [number, number] = [0.12, 0.25];
/** di dunia game */
export const AKU_GAME0: [number, number] = [X_GAME - 0.9, 0.2];
export const AKU_GAME1: [number, number] = [X_GAME + 0.15, 0.2];
export const LEMBUR_GAME: [number, number] = [X_GAME + 1.15, 0.0];
export const DALAM_GAME: [number, number] = [T.jalanku - 0.35, T.ayo - 0.15];

/** laptop: 0 = tertutup, 1 = terbuka. Dibuka di awal, menutup sendiri di akhir (loop) */
export const tutupLaptop = DURASI_DETIK - 0.85;
export const bukaLaptop = (t: number) => (t < tutupLaptop ? eo(seg(t, 0.15, 1.1)) : 1 - io(seg(t, tutupLaptop, tutupLaptop + 0.28)));
/** layar gelap sesaat di akhir (kardus dilepas dalam gelap) supaya frame terakhir sama dengan frame 0 */
export const gelapAkhir = (t: number) => Math.sin(Math.PI * seg(t, tutupLaptop + 0.2, DURASI_DETIK - 0.02)) * 0.85;
export const pakaiKardus = (t: number) => t >= T.monsternya + 0.1 && t < tutupLaptop + 0.5;

// ---------------- kamera ----------------
type V3 = [number, number, number];
type Kunci = { t: number; pos: V3; look: V3; fov: number; cut?: boolean };
const K = (t: number, pos: V3, look: V3, fov: number, cut = false): Kunci => ({ t, pos, look, fov, cut });
const BUKA_POS: V3 = [0.28, 0.78, 1.45], BUKA_LOOK: V3 = [-0.08, 0.5, -0.05], BUKA_FOV = 40;
const DEKAT_LAYAR = (z = 0.58): [V3, V3] => [[LAYAR[0] + 0.04, LAYAR[1] + 0.06, z], [LAYAR[0], LAYAR[1] - 0.01, LAYAR[2]]];

const KAMERA: Kunci[] = [
  K(0, BUKA_POS, BUKA_LOOK, BUKA_FOV),                                   // cold_open: aku & laptop di meja
  K(1.0, BUKA_POS, BUKA_LOOK, BUKA_FOV),
  K(T.cuti - 0.2, ...DEKAT_LAYAR(0.62), 36),                            // dorong pelan ke layar "LAGI CUTI"
  K(T.meow - 0.3, ...DEKAT_LAYAR(0.6), 35),
  K(T.meow + 0.6, [0.32, 0.64, 1.0], [0.18, 0.5, -0.05], 40),           // mundur: Monster Meow memanjat keluar
  K(T.meowSelesai + 0.2, [0.38, 0.6, 0.72], [0.28, 0.52, 0.02], 36),    // sorong ke Monster Meow + surat
  K(T.peluruMulai - 0.2, [0.4, 0.58, 0.66], [0.28, 0.52, 0.02], 35),
  K(T.peluruMulai + 0.1, [-0.1, 0.56, 0.72], [-0.18, 0.44, 0.1], 42, true), // group_tableau makro: peluru antre
  K(T.pooling - 0.5, [-0.08, 0.57, 0.7], [-0.18, 0.44, 0.1], 41),
  K(T.pooling - 0.2, [-0.12, 0.76, 0.62], [-0.13, 0.42, 0.2], 40),      // turun ke kolam POOL, sedikit dari atas
  K(T.mulih - 0.2, [-0.12, 0.74, 0.6], [-0.13, 0.42, 0.2], 39),
  K(T.mulih + 0.1, [-0.06, 0.48, 0.38], [-0.11, 0.45, 0.11], 34, true), // dekat: peluru berhanduk
  K(T.xp - 0.45, [-0.06, 0.48, 0.37], [-0.11, 0.45, 0.11], 33),
  K(T.xp - 0.3, [-0.05, 0.72, 1.45], [-0.18, 0.52, 0.15], 40, true),    // dua tokoh: aku & Monster Meow
  K(T.bonus - 0.1, [-0.03, 0.72, 1.42], [-0.16, 0.52, 0.15], 40),
  K(T.bonus + 0.1, [0.05, 0.74, 1.55], [-0.12, 0.5, 0.0], 44),          // tahan lebar: semua diam, jangkrik
  K(T.iku - 0.2, [0.05, 0.74, 1.55], [-0.12, 0.5, 0.0], 44),
  K(T.dompete - 0.4, [-0.38, 0.62, 0.98], [-0.45, 0.45, 0.55], 36),     // sorong ke dompet
  K(T.dompete + 0.5, [-0.4, 0.65, 0.95], [-0.5, 0.62, 0.2], 38),        // ikuti ngengat ke lampu meja
  K(T.yaWis - 0.1, [-0.42, 0.66, 0.95], [-0.6, 0.72, -0.1], 38),
  K(T.yaWis + 0.15, [-0.42, 0.6, 1.25], [-0.6, 0.52, 0.55], 37, true),  // dekat ke wajahku -> kardus turun
  K(T.jalanku - 0.75, [-0.44, 0.6, 1.2], [-0.6, 0.52, 0.55], 35),
  K(DALAM_GAME[0] - 0.25, [...DEKAT_LAYAR(0.42)[0]] as V3, [...DEKAT_LAYAR()[1]] as V3, 30), // whip masuk layar
  K(DALAM_GAME[0], [X_GAME - 0.6, 0.95, 3.0], [X_GAME - 0.6, 0.65, 0], 44, true), // dunia game: ikuti aku berjalan kaku
  K(T.terus - 0.1, [X_GAME + 0.15, 0.95, 2.9], [X_GAME + 0.15, 0.65, 0], 44),
  K(T.terus + 0.2, [X_GAME + 1.3, 0.62, 1.9], [X_GAME + 1.15, 0.42, 0], 40),     // sorong ke peluru lembur
  K(T.sepurane, [X_GAME + 1.3, 0.62, 1.85], [X_GAME + 1.15, 0.42, 0], 39),
  K(T.tugas - 0.35, [X_GAME + 0.6, 0.85, 2.9], [X_GAME + 0.6, 0.55, 0], 46),     // lebar: tembakan
  K(DALAM_GAME[1] - 0.2, [X_GAME + 0.55, 0.85, 3.0], [X_GAME + 0.5, 0.5, 0], 46),
  K(DALAM_GAME[1], [0.3, 0.72, 1.35], [0.15, 0.46, 0.12], 42, true),             // keluar layar: bus datang di meja
  K(T.busnya - 0.2, [0.3, 0.72, 1.3], [0.12, 0.46, 0.15], 42),
  K(T.busnya + 0.2, [0.28, 0.5, 0.72], [0.12, 0.43, 0.25], 35),                  // dekat roda & kabel
  K(T.tulung - 0.2, [0.27, 0.5, 0.7], [0.1, 0.43, 0.25], 35),
  K(T.tulung + 0.1, [0.0, 0.62, 1.05], [-0.2, 0.44, 0.25], 40),                  // ikuti bus didorong
  K(T.lalu - 0.1, [-0.15, 0.62, 1.05], [-0.4, 0.44, 0.25], 40),
  K(T.lalu + 0.2, ...DEKAT_LAYAR(0.62), 37),                                      // dorong ke notifikasi
  K(T.lha - 0.3, ...DEKAT_LAYAR(0.56), 35),
  K(T.lha - 0.1, [-0.42, 0.62, 1.2], [-0.6, 0.55, 0.55], 36, true),               // dekat wajah (kardus), tahan
  K(tutupLaptop - 0.1, [-0.43, 0.62, 1.18], [-0.6, 0.55, 0.55], 35),
  K(tutupLaptop + 0.25, BUKA_POS, BUKA_LOOK, BUKA_FOV, true),                     // dalam gelap: kembali ke posisi pembuka
  K(DURASI_DETIK + 1, BUKA_POS, BUKA_LOOK, BUKA_FOV),
];

const mentah = (t: number) => {
  let i = 0;
  while (i + 1 < KAMERA.length && KAMERA[i + 1].t <= t) i++;
  const a = KAMERA[i], b = KAMERA[i + 1];
  const k = b && !b.cut ? io(seg(t, a.t, b.t)) : 0, bb = b && !b.cut ? b : a;
  return { pos: [0, 1, 2].map((j) => lerp(a.pos[j], bb.pos[j], k)), look: [0, 1, 2].map((j) => lerp(a.look[j], bb.look[j], k)), fov: lerp(a.fov, bb.fov, k) };
};
const batasShot = (t: number): [number, number] => {
  let mulai = 0, akhir = DURASI_DETIK;
  for (const k of KAMERA) { if (k.cut && k.t <= t) mulai = k.t; if (k.cut && k.t > t) { akhir = k.t; break; } }
  return [mulai, akhir];
};
const GONCANG: [number, number, number][] = [[T.cuti, 0.2, 0.006], [T.tugas, 0.35, 0.03], [T.dobel, 0.15, 0.004]];
/** jendela buram (whip pan / masuk layar) */
export const BURAM: [number, number][] = [[DALAM_GAME[0] - 0.35, DALAM_GAME[0] + 0.12], [DALAM_GAME[1] - 0.12, DALAM_GAME[1] + 0.15], [T.xp - 0.4, T.xp - 0.2]];
export type Kam = { pos: THREE.Vector3; look: THREE.Vector3; fov: number; roll: number };
export const kameraPada = (t: number, f: number): Kam => {
  const [m, a] = batasShot(t);
  const pos = new THREE.Vector3(), look = new THREE.Vector3();
  let fov = 0, tot = 0;
  for (let i = -8; i <= 8; i++) {
    const d = (i / 8) * 0.5, w = Math.exp(-((d / 0.25) ** 2));
    const r = mentah(Math.min(a - 0.001, Math.max(m, t + d)));
    pos.x += r.pos[0] * w; pos.y += r.pos[1] * w; pos.z += r.pos[2] * w;
    look.x += r.look[0] * w; look.y += r.look[1] * w; look.z += r.look[2] * w; fov += r.fov * w; tot += w;
  }
  pos.divideScalar(tot); look.divideScalar(tot); fov /= tot;
  const w = (2 * Math.PI) / DURASI_DETIK, skala = pos.x > X_GAME / 2 ? 3 : 1;
  pos.x += Math.sin(t * w * 9) * 0.003 * skala; pos.y += Math.sin(t * w * 13 + 1) * 0.002 * skala;
  for (const [a0, lama, kuat] of GONCANG) if (t >= a0 && t < a0 + lama) { const s = kuat * (1 - seg(t, a0, a0 + lama)); pos.x += Math.sin(f * 2.7) * s; pos.y += Math.cos(f * 3.3) * s; }
  const roll = 0.03 * Math.sin(Math.PI * seg(t, T.cuti, T.cuti + 0.9)) + 0.05 * Math.sin(Math.PI * seg(t, T.tugas, T.tugas + 0.8));
  return { pos, look, fov, roll };
};

// ---------------- aku (kartu toon) ----------------
export type KeadaanAku = { x: number; y: number; z: number; opts: FrontOpts; sx: number; sy: number; roll: number };
const rapikan = (o: FrontOpts): FrontOpts => {
  const r = { ...o } as Record<string, unknown>;
  for (const [k, v] of Object.entries(r)) if (typeof v === "number") r[k] = k === "lean" || k === "headTilt" ? Math.round(v * 2) / 2 : k === "phase" ? Math.round(v * 8) / 8 : Math.round(v * 10) / 10;
  return r as FrontOpts;
};
export const keadaanAku = (t: number, f: number): KeadaanAku => {
  const dasar = { light: -2.1, seed: 31, blink: kedip(f, 83, 5), lean: Math.sin(f * 0.09) * 1.5, headTilt: Math.sin(f * 0.07) * 2 };
  if (t >= DALAM_GAME[0] && t < DALAM_GAME[1]) { // di dunia game: berjalan kaku (langkah patah-patah), lalu ditembak
    const jalan = seg(t, DALAM_GAME[0] + 0.1, T.terus - 0.2), langkah = Math.floor(jalan * 9) / 9;
    const x = lerp(AKU_GAME0[0], AKU_GAME1[0], langkah), kena = t >= T.tugas + 0.1;
    const terlempar = seg(t, T.tugas + 0.1, T.tugas + 0.55);
    const expr = urutan<Expr>(t, [[DALAM_GAME[0], "determined"], [T.terus, "worried"], [T.tugas, "shock"], [T.tugas + 0.6, "dazed"]]);
    return { x: x - 0.35 * eo(terlempar), y: hop(t, T.tugas + 0.1, 0.45, 0.25), z: AKU_GAME0[1], sx: 1, sy: 1, roll: kena ? 1.2 * eo(terlempar) : Math.sin(langkah * 30) * 0.04,
      opts: rapikan({ ...dasar, mode: kena ? "stand" : jalan > 0 && jalan < 1 ? "march" : "stand", phase: langkah * 4, expr, lean: jalan < 1 && jalan > 0 ? 0 : dasar.lean, arm: kena ? "up" : undefined, armK: kena ? 1 : 0 }) };
  }
  const expr = urutan<Expr>(t, [[0, "content"], [T.cuti, "alarmed"], [T.meow, "confused"], [T.kutembak, "sheepish"], [T.peluruMulai, "puzzled"], [T.pooling, "thinking"],
    [T.mulih, "awkward"], [T.xp - 0.3, "smile"], [T.dobel, "sheepish"], [T.skin, "smile"], [T.bonus, "nervous"], [T.iku, "awkward"], [T.dompete, "gloom"],
    [T.yaWis, "tired"], [T.ayo, "dazed"], [T.busnya, "unamused"], [T.tulung, "tired"], [T.npc, "unamused"], [T.lha, "deadpan"], [tutupLaptop + 0.3, "content"]]);
  const pegang = (t >= T.xp - 0.3 && t < T.bonus) || (t >= T.dompete - 0.5 && t < T.yaWis);
  const dorong = t >= T.surungen - 0.25 && t < T.surungen + 0.4;
  const kaget = hop(t, T.cuti, 0.4, 0.05);
  return { x: AKU[0], y: kaget, z: AKU[1], sx: 1, sy: 1, roll: 0,
    opts: rapikan({ ...dasar, mode: "sit", expr, arm: pegang || dorong ? "reach" : t < 1.1 ? "reach" : undefined, armK: pegang || dorong ? 1 : t < 1.1 ? 1 - seg(t, 0.9, 1.1) : 0 }) };
};

// ---------------- Monster Meow ----------------
export type KeadaanMeow = { x: number; y: number; z: number; tampak: boolean; pose: PoseMeow; sx: number; sy: number; roll: number };
export const keadaanMeow = (t: number, f: number): KeadaanMeow => {
  const naikBus = T.ayo + 1.6, pergi = T.surungen;
  const tampak = t >= T.meow - 0.25 && t < naikBus + 0.1;
  const talk = bicara(t, "meow", f), kd = kedip(f, 75, 9);
  if (!tampak) return { x: 0, y: 0, z: 0, tampak: false, pose: {}, sx: 1, sy: 1, roll: 0 };
  // memanjat keluar dari layar: muncul dari layar, melompat turun ke meja (squash saat mendarat)
  const keluar = seg(t, T.meow - 0.25, T.meow + 0.55);
  let x = lerp(LAYAR[0], MEOW_DARAT[0], eo(keluar)), z = lerp(LAYAR[2] + 0.02, MEOW_DARAT[1], eo(keluar));
  let y = keluar < 1 ? lerp(LAYAR[1] - 0.06, MEJA_Y, keluar) + Math.sin(Math.PI * keluar) * 0.08 : MEJA_Y;
  const darat = seg(t, T.meow + 0.55, T.meow + 0.8), sq = Math.sin(Math.PI * darat);
  // berjalan ke bus lalu naik (menghilang ke dalam bus)
  if (t >= T.ayo + 0.6) { const k = io(seg(t, T.ayo + 0.6, naikBus)); x = lerp(MEOW_DARAT[0], BUS_NYANGKUT[0] + 0.1, k); z = lerp(MEOW_DARAT[1], BUS_NYANGKUT[1] - 0.06, k); y = MEJA_Y + hop(t, naikBus - 0.25, 0.25, 0.05); }
  const tunjukPlester = t >= T.kutembak - 0.1 && t < T.kutembak + 1.0, tunjukDompet = t >= T.iku && t < T.dompete + 0.3;
  const geleng = (t >= T.dobel - 0.3 && t < T.dobel + 0.5) ? Math.sin(f * 0.9) : 0;
  const ekspresi = t >= T.bonus && t < T.iku ? "datar" : t >= T.ayo && t < T.ayo + 1.2 ? "senang" : (t >= T.xp && t < T.skin + 0.5) ? "kesal" : "datar";
  void pergi;
  return { x, y, z, tampak: true, sx: 1 + 0.18 * sq, sy: 1 - 0.18 * sq + (keluar < 1 ? 0.12 * Math.sin(Math.PI * keluar) : 0), roll: 0,
    pose: { kedip: kd, talk, lihat: Math.sin(f * 0.05) * 0.5, kacamata: t < T.kutembak - 0.3 ? 1 : 1 - seg(t, T.kutembak - 0.3, T.kutembak) * 0.9, plester: true,
      tunjuk: tunjukPlester || tunjukDompet ? 1 : 0, tunjukAtas: tunjukPlester, geleng, ekspresi } };
};

// ---------------- peluru (6 di meja + 1 besar di dunia game) ----------------
export type KeadaanPeluru = { x: number; y: number; z: number; tampak: boolean; pose: PosePeluru; sx: number; sy: number; roll: number };
export const keadaanPeluru = (i: number, t: number, f: number): KeadaanPeluru => {
  const t0 = T.peluruMulai - 0.3 + i * 0.12, naikBus = T.ayo + 1.0 + i * 0.12;
  const tampak = t >= t0 && t < naikBus + 0.05;
  if (!tampak) return { x: 0, y: 0, z: 0, tampak: false, pose: {}, sx: 1, sy: 1, roll: 0 };
  const [bx, bz] = BARIS[i];
  // keluar dari layar berbaris
  const keluar = seg(t, t0, t0 + 0.45);
  let x = lerp(LAYAR[0], bx, eo(keluar)), z = lerp(LAYAR[2] + 0.02, bz, eo(keluar));
  let y = keluar < 1 ? lerp(LAYAR[1] - 0.05, MEJA_Y, keluar) + Math.sin(Math.PI * keluar) * 0.06 : MEJA_Y;
  // peluru ke-0: melesat (ditembakno) - tersedot balik (disimpen) - melesat lagi
  if (i === 0) {
    const lesat = (a: number) => (t >= a && t < a + 0.5 ? Math.sin(Math.PI * seg(t, a, a + 0.5)) : 0);
    const s = Math.max(lesat(T.tembak1), lesat(T.tembak2));
    x += s * 0.25; y += s * 0.05;
    if (t >= T.disimpen && t < T.disimpen + 0.5) { const k = Math.sin(Math.PI * seg(t, T.disimpen, T.disimpen + 0.5)); x = lerp(x, LAYAR[0], k); z = lerp(z, LAYAR[2], k); y += 0.1 * k; }
  }
  // kolam POOL: lompat masuk-keluar bergantian
  if (t >= T.pooling && t < T.mulih) { const fase = ((t - T.pooling) * 1.6 + i * 0.37) % 1, k = Math.sin(Math.PI * fase);
    x = lerp(bx, POOL[0] - 0.06 + i * 0.024, 0.85); z = lerp(bz, POOL[1], 0.85); y = MEJA_Y + 0.05 + k * 0.06 - (fase > 0.5 ? 0.03 : 0); }
  // naik bus
  if (t >= naikBus - 0.4) { const k = io(seg(t, naikBus - 0.4, naikBus)); x = lerp(x, BUS_NYANGKUT[0] + 0.05 - i * 0.03, k); z = lerp(z, BUS_NYANGKUT[1], k); y += Math.sin(Math.PI * k) * 0.05; }
  const handuk = i === 2 && t >= T.mulih - 0.2;
  const lipat = t >= T.skin && t < T.bonus + 0.3;
  const talk = i <= 2 ? bicara(t, "peluru", f) * (i === 2 || (t < T.mulih) ? 1 : 0) : 0;
  const ekspresi: PosePeluru["ekspresi"] = t >= T.peluruMulai && t < T.pooling ? "kesal" : t >= T.mulih && t < T.xp ? (i === 2 ? "sedih" : "datar") : t >= T.bonus && t < T.iku ? "datar" : t >= T.ayo ? "senang" : "datar";
  const darat = seg(t, t0 + 0.45, t0 + 0.65), sq = Math.sin(Math.PI * darat);
  return { x, y, z, tampak: true, sx: 1 + 0.15 * sq, sy: 1 - 0.15 * sq + Math.sin(f * 0.2 + i) * 0.02, roll: Math.sin(f * 0.11 + i) * 0.06,
    pose: { kedip: kedip(f, 60 + i * 7, i * 11), talk, lihat: Math.sin(f * 0.04 + i), ekspresi, lipat, handuk, keringat: handuk, lambai: t >= T.ayo && t < T.ayo + 1 ? (Math.sin(f * 0.5 + i) > 0 ? 1 : 0) : 0 } };
};
/** peluru lembur di dunia game (besar, berhelm): muncul, menyeruput termos, menembak di "Tugas" */
export const keadaanLembur = (t: number, f: number): KeadaanPeluru => {
  const tampak = t >= T.terus && t < DALAM_GAME[1];
  const muncul = seg(t, T.terus, T.terus + 0.4);
  return { x: LEMBUR_GAME[0] + (1 - eo(muncul)) * 0.5, y: hop(t, T.tugas - 0.1, 0.25, 0.05), z: LEMBUR_GAME[1], tampak, sx: 6, sy: 6 * (1 + 0.03 * Math.sin(f * 0.2)), roll: 0,
    pose: { kedip: kedip(f, 66, 3), talk: bicara(t, "lembur", f), ekspresi: t >= T.tugas ? "datar" : "datar", helm: true, lambai: t >= T.tugas - 0.15 && t < T.tugas + 0.3 ? 1 : 0 } };
};
/** peluru yang menjulurkan kepala dari jendela bus ("tulung surungen") */
export const peluruJendela = (t: number) => t >= T.tulung - 0.2 && t < T.surungen + 0.6;

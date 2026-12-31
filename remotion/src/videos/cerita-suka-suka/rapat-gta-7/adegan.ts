// Linimasa adegan rapat-gta-7 (dari proyek/cerita-suka-suka/rapat-gta-7/rencana-adegan.md): kamera, posisi & akting tokoh, efek.
// Semua waktu dalam DETIK sesuai vo.mp3; semua gerak dihitung dari frame (tanpa acak, tanpa CSS transition).
import * as THREE from "three";
import type { Expr, FrontOpts, Prop } from "./toon";
import { DIALOG, FPS } from "./gaya";
import { X_GANG, X_KAMAR, X_WARKOP, type NamaSet } from "./dunia";

// ---------------- alat bantu waktu ----------------
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
export const io = (x: number) => x * x * (3 - 2 * x);
export const eo = (x: number) => 1 - Math.pow(1 - x, 3); // ledakan ease-out: cepat di awal, melambat
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ofs = (s: NamaSet) => (s === "kamar" ? X_KAMAR : s === "gang" ? X_GANG : X_WARKOP);
/** pegas kecil untuk pop (0 -> lewat 1 -> 1) */
export const pop = (t: number, a: number, dur = 0.35) => {
  const k = seg(t, a, a + dur);
  return k <= 0 ? 0 : 1 + Math.sin(k * Math.PI) * 0.25 * (1 - k) + (eo(k) - 1);
};

// ---------------- kamera ----------------
type V3 = [number, number, number];
type Kunci = { t: number; set: NamaSet; pos: V3; look: V3; fov: number; ease?: "out" | "io"; cut?: boolean };
const K = (t: number, set: NamaSet, pos: V3, look: V3, fov: number, ease: "out" | "io" = "out", cut = false): Kunci => ({ t, set, pos, look, fov, ease, cut });

const KAMERA: Kunci[] = [
  // Set 1 kamar (siang). Kopi ada di dingklik kiri aku sejak frame pertama.
  K(0.0, "kamar", [0.6, 1.1, 1.9], [-0.05, 0.7, -2.0], 42, "io", true),          // cold_open: belakang bahuku ke TV, kopi tampak di kiri
  K(1.4, "kamar", [0.45, 1.05, 1.55], [-0.02, 0.78, -2.0], 40, "io"),           // dorong pelan ke TV
  K(2.4, "kamar", [0.2, 1.55, 3.4], [-0.25, 0.55, -0.3], 50, "io"),             // mundur jadi lebar (CJ mendarat dekat kopi)
  K(4.3, "kamar", [0.1, 1.5, 3.3], [-0.3, 0.55, -0.2], 50, "io"),
  K(5.2, "kamar", [-0.15, 1.0, 2.2], [-0.62, 0.7, 0.7], 44, "io"),            // CJ & gelas kopi
  K(7.4, "kamar", [-0.2, 1.0, 2.15], [-0.65, 0.75, 0.75], 42, "io"),
  K(8.8, "kamar", [-0.45, 1.0, 2.2], [-0.72, 0.8, 0.85], 40, "io"),          // dorong ke wajah CJ, tahan
  K(10.0, "kamar", [-0.45, 1.0, 2.15], [-0.72, 0.8, 0.85], 39, "io"),
  K(10.6, "kamar", [0.15, 1.2, 2.4], [-0.05, 0.85, -1.9], 42, "io"),          // ke TV
  K(11.6, "kamar", [1.0, 1.15, 1.95], [1.25, 0.75, -0.45], 38, "io"),         // lalu ke Niko
  K(14.4, "kamar", [1.05, 1.1, 1.8], [1.28, 0.78, -0.45], 36, "io"),
  K(15.6, "kamar", [1.4, 1.0, 1.0], [1.3, 0.8, -0.45], 41, "io"),           // wajah datar Niko
  K(18.9, "kamar", [1.4, 1.0, 0.95], [1.3, 0.8, -0.45], 40, "io"),
  K(19.8, "kamar", [0.35, 1.55, 3.6], [0.35, 0.65, -1.0], 58, "io"),              // group_tableau lebar
  K(24.9, "kamar", [0.4, 1.5, 3.5], [0.4, 0.65, -0.9], 58, "io"),
  K(25.8, "kamar", [0.9, 1.4, 3.1], [1.4, 0.65, -0.8], 48, "io"),              // ikut Trevor
  K(26.6, "kamar", [0.9, 1.35, 3.2], [1.4, 0.8, 0.4], 50, "io"),
  K(28.0, "kamar", [1.4, 1.35, 3.7], [2.9, 0.95, 1.5], 50, "io"),              // ikut barisan ke PINTU yang terbuka
  // Set 2 gang (lewat cepat)
  K(28.0, "gang", [0, 1.6, 5], [0, 1.0, -3], 55, "io", true),
  K(28.7, "gang", [0.4, 1.6, 3.8], [2.6, 1.2, 2.2], 60, "io"),
  // Set 3 warkop: luar, crane naik ke papan nama (papan utuh dalam bingkai)
  K(28.7, "warkop", [0, 0.8, 9.0], [0, 1.4, 0], 50, "io", true),
  K(29.9, "warkop", [0, 3.2, 8.3], [0, 3.6, 2.3], 50, "io"),              // naik pelan ke papan
  K(30.75, "warkop", [0, 3.35, 8.0], [0, 3.65, 2.3], 49, "io"),             // tahan papan Sedulur Tunggal Kopi
  // dalam: rapat
  K(30.75, "warkop", [0, 2.5, 2.9], [0, 0.45, -1.0], 50, "io", true),
  K(32.8, "warkop", [0.1, 2.45, 2.8], [0, 0.45, -1.0], 50, "io"),
  K(34.4, "warkop", [-0.1, 1.45, -0.2], [0.55, 1.0, -1.45], 44, "io"),
  K(35.9, "warkop", [-0.21, 1.39, -0.31], [0.55, 1.05, -1.45], 40, "io"),           // dorong ke kepala Trevor
  K(40.0, "warkop", [-0.2, 1.38, -0.33], [0.55, 1.04, -1.45], 38, "io"),
  K(40.8, "warkop", [0.9, 0.5, 1.5], [4.2, 1.0, 0.6], 50, "io"),              // low_creep ke pintu masuk
  K(41.6, "warkop", [0.9, 0.6, 1.6], [2.2, 0.9, 0.5], 48, "io"),
  K(42.4, "warkop", [0, 2.5, 2.9], [0, 0.45, -1.0], 52, "io"),              // semua menoleh
  K(43.1, "warkop", [0.05, 2.45, 2.85], [0, 0.45, -1.0], 52, "io"),
  K(44.0, "warkop", [0.75, 1.15, 1.45], [0.62, 0.82, 0.05], 44, "io"),          // ke Jason
  K(48.9, "warkop", [0.72, 1.08, 1.33], [0.62, 0.82, 0.05], 40, "io"),            // push_in_end
  K(49.8, "warkop", [0.35, 1.15, 2.3], [0.2, 0.8, 0.45], 36, "io"),             // Lucia + Jason
  K(51.2, "warkop", [0.3, 1.15, 2.35], [0.2, 0.8, 0.45], 36, "io"),
  K(52.2, "warkop", [0, 2.55, 3.0], [0, 0.45, -1.0], 52, "io"),            // bohlam menyala, ngopi serempak
  K(55.6, "warkop", [0.05, 2.5, 2.95], [0, 0.45, -1.0], 52, "io"),
  K(56.3, "warkop", [-0.1, 1.3, -1.0], [-0.3, 0.78, -2.35], 38, "io"),            // bon
  K(57.6, "warkop", [-0.05, 1.3, -1.05], [-0.25, 0.78, -2.35], 38, "io"),
  K(58.6, "warkop", [0, 1.5, -1.0], [0, 0.7, -2.3], 34, "io"),            // tangan & uang
  K(60.6, "warkop", [0, 1.48, -1.05], [0, 0.7, -2.3], 34, "io"),
  K(61.2, "warkop", [-0.25, 0.98, -1.25], [-0.55, 0.8, -2.4], 46, "io"),          // wajah Cak Warkop
  K(62.2, "warkop", [-0.25, 0.98, -1.3], [-0.55, 0.8, -2.4], 44, "io"),
  K(63.0, "warkop", [0.6, 1.9, 1.6], [-2.0, 1.4, -2.0], 55, "io"),            // ikut tersedot ke TV kecil
  K(64.0, "warkop", [0.55, 1.95, 1.55], [-2.3, 1.55, -2.2], 55, "io"),
  K(64.0, "warkop", [0.45, 1.2, 0.95], [0.85, 0.75, -0.9], 46, "io", true),     // "Yang bayar?": aku sendirian + Cak Warkop menagih (setinggi mata)
  K(65.9, "warkop", [0.55, 1.12, 0.6], [0.82, 0.78, -0.85], 44, "io"),            // dorong pelan selama jeda hening
  K(66.3, "warkop", [0.62, 1.05, 0.4], [0.76, 0.8, -0.75], 44, "io"),
  K(66.65, "warkop", [0.68, 1.0, 0.3], [0.74, 0.82, -0.72], 40, "io"),             // "Aku." dorong cepat ke wajah lesu
  K(67.7, "warkop", [0.68, 1.0, 0.28], [0.74, 0.82, -0.72], 39, "io"),
  // punchline: luar, crane ke papan (utuh), lalu turun ke wajahku
  K(67.7, "warkop", [0, 1.0, 9.0], [0, 1.4, 0], 50, "io", true),
  K(69.0, "warkop", [0, 3.4, 8.4], [0, 3.55, 2.3], 50, "io"),
  K(70.4, "warkop", [0, 3.45, 8.3], [0, 3.55, 2.3], 50, "io"),
  K(71.3, "warkop", [0.72, 1.05, 0.55], [0.72, 0.82, -0.7], 44, "io"),
  K(72.5, "warkop", [0.72, 1.03, 0.5], [0.72, 0.82, -0.7], 42, "io"),
];

export type Kam = { set: NamaSet; pos: THREE.Vector3; look: THREE.Vector3; fov: number; roll: number };
/** posisi kamera mentah (titik kunci + easing) */
const mentah = (t: number) => {
  let i = 0;
  while (i + 1 < KAMERA.length && KAMERA[i + 1].t <= t) i++;
  const a = KAMERA[i], b = KAMERA[i + 1];
  const sama = b && !b.cut && b.set === a.set;
  const k = sama ? (b.ease === "out" ? eo : io)(seg(t, a.t, b.t)) : 0, bb = sama ? b : a;
  return { set: a.set, pos: [0, 1, 2].map((j) => lerp(a.pos[j], bb.pos[j], k)), look: [0, 1, 2].map((j) => lerp(a.look[j], bb.look[j], k)), fov: lerp(a.fov, bb.fov, k) };
};
/** batas shot (potongan keras) yang memuat t */
const batasShot = (t: number): [number, number] => {
  let mulai = 0, akhir = Infinity;
  for (const k of KAMERA) { if (k.cut && k.t <= t) mulai = k.t; if (k.cut && k.t > t) { akhir = k.t; break; } }
  return [mulai, akhir];
};
/** kamera halus: rata-rata berbobot Gauss ±0,6 dtk atas jalur mentah (percepatan & perlambatan jadi lembut),
 *  tidak melewati potongan keras, ditambah goyang tangan sangat halus supaya terasa seperti kamera sungguhan */
export const kameraPada = (t: number): Kam => {
  const [m, a] = batasShot(t), set = mentah(t).set;
  const pos = new THREE.Vector3(), look = new THREE.Vector3();
  let fov = 0, tot = 0;
  for (let i = -8; i <= 8; i++) {
    const d = (i / 8) * 0.6, w = Math.exp(-((d / 0.3) ** 2));
    const r = mentah(Math.min(a - 0.001, Math.max(m, t + d)));
    pos.x += r.pos[0] * w; pos.y += r.pos[1] * w; pos.z += r.pos[2] * w;
    look.x += r.look[0] * w; look.y += r.look[1] * w; look.z += r.look[2] * w; fov += r.fov * w; tot += w;
  }
  pos.divideScalar(tot); look.divideScalar(tot); fov /= tot;
  const o = ofs(set);
  pos.x += o + Math.sin(t * 0.7) * 0.008; pos.y += Math.sin(t * 0.93 + 1) * 0.006; look.x += o;
  const roll = 0.04 * Math.sin(Math.PI * seg(t, 1.44, 2.8)) + 0.05 * Math.sin(Math.PI * seg(t, 60.78, 62.1));
  return { set, pos, look, fov, roll };
};

/** jendela whip pan: kanvas diburamkan sebentar */
export const BURAM: [number, number][] = [[10.3, 10.55], [27.9, 28.2], [28.6, 28.8], [43.15, 43.45], [62.35, 62.6], [67.6, 67.8]];

// ---------------- tokoh ----------------
export type Keadaan = { set: NamaSet; x: number; y: number; z: number; tampak: boolean; opts: FrontOpts; sx: number; sy: number; roll?: number };

const kedip = (f: number, p: number, s: number) => ((f + s) % p > p - 4 ? 1 : 0);
const bicara = (t: number, siapa: string, f: number) => {
  for (const [a, b] of DIALOG[siapa] ?? []) if (t >= a && t <= b) return clamp01(0.55 + 0.45 * Math.sin(f * 1.25)) * (Math.sin(f * 0.23) > -0.6 ? 1 : 0.15);
  return 0;
};
const urutan = <T,>(t: number, daftar: [number, T][]) => { let e = daftar[0][1]; for (const [at, x] of daftar) if (t >= at) e = x; return e; };
/** lengkung terbang dari a ke b dengan puncak h, squash saat mendarat */
const terbang = (t: number, t0: number, t1: number, a: V3, b: V3, h: number) => {
  const k = seg(t, t0, t1), y = lerp(a[1], b[1], k) + Math.sin(Math.PI * k) * h;
  const darat = seg(t, t1, t1 + 0.3), sq = t >= t1 ? 1 - 0.22 * Math.sin(Math.PI * darat) : 1 + 0.18 * Math.sin(Math.PI * k);
  return { x: lerp(a[0], b[0], k), y, z: lerp(a[2], b[2], k), sx: 2 - sq, sy: sq };
};
const jalan = (t: number, t0: number, t1: number, a: [number, number], b: [number, number]) => {
  const k = io(seg(t, t0, t1));
  return { x: lerp(a[0], b[0], k), z: lerp(a[1], b[1], k), jalan: t > t0 && t < t1 };
};
const LAYAR_TV: V3 = [-0.04, 0.83, -1.84];
const TV_KECIL: V3 = [-3.6, 2.34, -2.6];
/** posisi berdiri di warkop (belakang meja panjang, menghadap kamera) */
/** posisi di warkop [x, z]: meja memanjang ke arah kamera, CJ di ujung jauh sebagai pemimpin rapat,
 *  lainnya di kiri-kanan meja berselang-seling supaya tidak saling menutupi di bingkai vertikal */
export const MEJA: Record<string, [number, number]> = {
  cj: [0, -2.3], niko: [-0.62, -1.65], trevor: [0.55, -1.45], michael: [-0.62, -0.95], aku: [0.72, -0.7],
  franklin: [-0.62, -0.25], jason: [0.62, 0.05], lucia: [-0.2, 0.95],
};

/** masuk ke warkop: berjalan dari kanan (luar) ke tempatnya, 28,7-29,6 */
const masukWarkop = (t: number, siapa: string, urut: number) => {
  const [x1, z1] = MEJA[siapa], k = io(seg(t, 28.7 + urut * 0.06, 29.55));
  return { x: lerp(5.5 + urut * 0.6, x1, k), z: lerp(3.2, z1, k), jalan: k > 0 && k < 1 };
};
/** kabur: TERSEDOT ke TV kecil (beda dari saat keluar): mulai pelan lalu makin cepat, badan memanjang ke arah TV,
 *  berputar, dan mengecil sampai hilang di layar. 62,32 + urut*0,18 */
const kabur = (t: number, siapa: string, urut: number, f: number) => {
  const t0 = 62.32 + urut * 0.18, t1 = t0 + 0.7, k = seg(t, t0, t1);
  if (k <= 0) return null;
  const kin = Math.pow(k, 2.2), sisi = urut % 2 ? 1 : -1;
  const a: V3 = [MEJA[siapa][0], 0, MEJA[siapa][1]];
  const x = lerp(a[0], TV_KECIL[0], kin) + Math.sin(k * Math.PI) * 0.35 * sisi;
  const y = lerp(a[1], TV_KECIL[1] - 0.35, kin) + Math.sin(k * Math.PI) * 0.25 + 0.04 * Math.sin(f * 0.9) * (1 - k);
  const z = lerp(a[2], TV_KECIL[2], kin);
  const s = 1 - 0.95 * kin, tarik = Math.sin(Math.PI * Math.min(1, k * 1.3));
  return { x, y, z, sx: s * (1 - 0.45 * tarik), sy: s * (1 + 0.9 * tarik), tampak: k < 1, roll: sisi * kin * 5 + f * 0 };
};
/** keluar kamar lewat PINTU yang terbuka (bukan menembus tembok): ke depan pintu lalu keluar */
const PINTU_DALAM: [number, number] = [2.55, 1.6], PINTU_LUAR: [number, number] = [4.3, 1.6];
const keluarPintu = (t: number, dari: [number, number], urut: number) => {
  const t0 = 26.55 + urut * 0.2;
  if (t < t0 + 0.8) { const j = jalan(t, t0, t0 + 0.8, dari, [PINTU_DALAM[0], PINTU_DALAM[1] - 0.12 * (urut % 2)]); return j; }
  const k = io(seg(t, t0 + 0.8, t0 + 1.3));
  return { x: lerp(PINTU_DALAM[0], PINTU_LUAR[0], k), z: lerp(PINTU_DALAM[1] - 0.12 * (urut % 2), PINTU_LUAR[1], k), jalan: k < 1 };
};
const gelengDiam = (f: number, s: number) => Math.sin(f * 0.09 + s) * 1.5;
/** bulatkan angka gerak kecil (sudut 0,5°, mulut & tangan 0,1) supaya kartu tidak perlu digambar ulang tiap frame */
const rapikan = (o: FrontOpts): FrontOpts => {
  const r = { ...o } as Record<string, unknown>;
  for (const [k, v] of Object.entries(r)) if (typeof v === "number") r[k] = k === "lean" || k === "headTilt" || k === "drag" ? Math.round(v * 2) / 2 : k === "phase" ? Math.round(v * 8) / 8 : Math.round(v * 10) / 10;
  return r as FrontOpts;
};

export const keadaanTokoh = (siapa: string, t: number, f: number): Keadaan => {
  const dasar = (set: NamaSet, x: number, z: number, opts: FrontOpts, y = 0, sx = 1, sy = 1, tampak = true): Keadaan =>
    ({ set, x, y, z, tampak, opts: rapikan({ light: -2.1, seed: siapa.length * 7, blink: kedip(f, 70 + siapa.length * 9, siapa.length * 13), lean: gelengDiam(f, siapa.length), headTilt: Math.sin(f * 0.07 + siapa.length) * 2, ...opts }), sx, sy });
  const talk = bicara(t, siapa, f);
  const fase = f / 15;

  switch (siapa) {
    case "aku": {
      if (t < 26.75) {
        const expr = urutan<Expr>(t, [[0, "content"], [1.44, "alarmed"], [3.0, "confused"], [5.2, "sad"], [7.6, "unamused"], [10.3, "alarmed"], [12.0, "unamused"], [19.0, "overwhelmed"], [22.6, "deadpan"]]);
        const hop = t > 1.44 && t < 1.9 ? Math.sin(Math.PI * seg(t, 1.44, 1.9)) * 0.12 : 0;
        return dasar("kamar", 0.1, 0.65, { mode: "sit", expr, prop: t < 4.46 ? "card" : null }, hop);
      }
      if (t < 28.7) { const j = keluarPintu(t, [0.1, 0.65], 1); return dasar(t < 28.0 ? "kamar" : "gang", t < 28.0 ? j.x : 0.6, t < 28.0 ? j.z : 2 - (t - 28) * 3, { mode: "stroll", phase: fase * 1.6, expr: "overwhelmed", lean: -12 }); }
      const m = masukWarkop(t, "aku", 5);
      if (t < 29.6) return dasar("warkop", m.x, m.z, { mode: m.jalan ? "stroll" : "stand", phase: fase, expr: "worried" });
      const expr = urutan<Expr>(t, [[29.6, "unamused"], [43.1, "puzzled"], [51.2, "content"], [55.6, "awkward"], [59.3, "alarmed"], [62.3, "shock"], [63.9, "awkward"], [66.3, "gloom"], [70.6, "unimpressed"]]);
      const slump = seg(t, 66.3, 66.9);
      // jeda hening: melirik kursi kosong kiri, lalu kanan, lalu menatap struk
      const lirik = t >= 64.5 && t < 66.3 ? urutan<number>(t, [[64.5, -1], [65.2, 1], [65.8, 0]]) : 0;
      const lihatStruk = t >= 65.8 && t < 66.3;
      return dasar("warkop", MEJA.aku[0], MEJA.aku[1], { mode: "stand", expr: lihatStruk ? "puzzled" : expr, look: lirik, prop: t >= 63.9 ? "receipt" : t >= 53.6 && t < 55.6 ? "cup" : null, reach: t >= 53.6 && t < 55.6 ? io(seg(t, 53.6, 54.3)) * (1 - seg(t, 55.0, 55.6)) : t >= 63.9 ? (lihatStruk ? 0.7 : 0.4) : 0, lean: -6 * slump + gelengDiam(f, 2), shoulder: -10 * slump });
    }
    case "cj": {
      if (t < 1.44) return dasar("kamar", 0, 0, {}, 0, 1, 1, false);
      if (t < 26.4) {
        const p = terbang(t, 1.44, 2.1, LAYAR_TV, [-0.75, 0, 0.85], 1.2);
        const expr = urutan<Expr>(t, [[1.44, "joy"], [2.4, "cool"], [4.46, "smirk"], [5.2, "content"], [7.66, "tired"], [10.0, "unbothered"], [19.0, "unimpressed"], [24.9, "smirk"]]);
        const minum = t >= 4.46 && t < 10.3;
        return { ...dasar("kamar", p.x, p.z, { mode: "stand", expr, talk, prop: null, facing: minum ? -1 : 1, turn: 0.4, arm: minum ? "reach" : undefined, armK: minum ? io(seg(t, 4.46, 4.86)) * (1 - 0.5 * seg(t, 7.2, 7.6)) : 0, lean: t >= 7.66 && t < 10 ? -4 : gelengDiam(f, 1) }, p.y, p.sx, p.sy) };
      }
      if (t < 28.7) {
        const j = keluarPintu(t, [-0.75, 0.85], 0);
        return dasar(t < 28.0 ? "kamar" : "gang", t < 28.0 ? j.x : 0.1, t < 28.0 ? j.z : 1 - (t - 28) * 3, { mode: "stroll", phase: fase * 1.5, expr: "determined", talk, arm: t < 27.5 ? "point" : undefined, armK: 1 });
      }
      const m = masukWarkop(t, "cj", 0);
      const kabr = kabur(t, "cj", 1, f);
      if (kabr) return { ...dasar("warkop", kabr.x, kabr.z, { mode: "stand", expr: "joy" }, kabr.y, kabr.sx, kabr.sy, kabr.tampak), roll: kabr.roll };
      const expr = urutan<Expr>(t, [[28.7, "determined"], [29.6, "determined"], [32.8, "smug"], [40.0, "awe"], [43.1, "puzzled"], [44.9, "awe"], [49.0, "content"], [55.6, "sheepish"], [57.5, "cool"], [60.7, "awkward"]]);
      const ketuk = [30.2, 30.7, 32.03].some((a) => t >= a && t < a + 0.18) ? 1 : 0;
      const bayar = t >= 57.5 && t < 59.34;
      return dasar("warkop", m.x, m.z, { mode: m.jalan ? "stroll" : "stand", phase: fase, expr, talk, prop: t >= 29.6 && t < 32.8 ? "cup" : bayar ? "bundle" : t >= 53.6 && t < 55.6 ? "cup" : null,
        reach: t >= 29.6 && t < 32.8 ? 0.35 - ketuk * 0.3 : bayar ? 0.6 * io(seg(t, 57.5, 58.1)) : t >= 53.6 && t < 55.6 ? io(seg(t, 53.6, 54.3)) * (1 - seg(t, 55.0, 55.6)) : 0,
        lean: t >= 43.1 && t < 44.9 ? 10 * io(seg(t, 43.1, 43.5)) : gelengDiam(f, 1) });
    }
    case "niko": {
      if (t < 10.32) return dasar("kamar", 0, 0, {}, 0, 1, 1, false);
      if (t < 26.4) {
        const p = terbang(t, 10.32, 10.9, LAYAR_TV, [1.3, 0, -0.45], 0.35);
        const getar = (t >= 11.88 && t < 13.3) || (t >= 17.66 && t < 18.9);
        const expr = urutan<Expr>(t, [[10.32, "deadpan"], [15.0, "unimpressed"], [17.66, "tired"], [19.0, "deadpan"]]);
        return dasar("kamar", p.x + (getar ? Math.sin(f * 2.6) * 0.012 : 0), p.z, { mode: "stand", expr, talk, prop: t >= 11.88 && t < 19.0 ? "phone" : null, reach: 1 }, p.y, p.sx, p.sy);
      }
      if (t < 28.7) { const j = keluarPintu(t, [1.3, -0.45], 2); return dasar(t < 28 ? "kamar" : "gang", t < 28 ? j.x : -0.5, t < 28 ? j.z : 0 - (t - 28) * 3, { mode: "stroll", phase: fase, expr: "deadpan" }); }
      const kabr = kabur(t, "niko", 0, f);
      if (kabr) return { ...dasar("warkop", kabr.x, kabr.z, { mode: "stand", expr: "deadpan" }, kabr.y, kabr.sx, kabr.sy, kabr.tampak), roll: kabr.roll };
      const m = masukWarkop(t, "niko", 1);
      const expr = urutan<Expr>(t, [[28.7, "deadpan"], [40.0, "skeptic"], [43.1, "deadpan"], [51.2, "content"]]);
      return dasar("warkop", m.x, m.z, { mode: m.jalan ? "stroll" : "stand", phase: fase, expr, talk, prop: t >= 51.2 && t < 62.3 ? "cup" : null, reach: t >= 53.6 && t < 55.6 ? io(seg(t, 53.6, 54.3)) * (1 - seg(t, 55.0, 55.6)) : 0.1 });
    }
    case "michael": case "franklin": case "trevor": {
      const urut = { michael: 0, franklin: 1, trevor: 2 }[siapa as "michael"], t0 = [19.02, 19.82, 20.73][urut];
      if (t < t0) return dasar("kamar", 0, 0, {}, 0, 1, 1, false);
      if (t < 26.4) {
        const darat: V3 = [[-0.45, 0, -1.3], [0.15, 0, -1.35], [0.75, 0, -1.3]][urut] as V3;
        const p = terbang(t, t0, t0 + 0.45, LAYAR_TV, darat, 0.5);
        let x = p.x, z = p.z, jalanK = false;
        if (siapa === "franklin" && t >= 22.63) { const j = jalan(t, 22.63, 24.7, [darat[0], darat[2]], [-1.5, -0.2]); x = j.x; z = j.z; jalanK = j.jalan; }
        if (siapa === "trevor" && t >= 25.34) { const j = jalan(t, 25.34, 26.3, [darat[0], darat[2]], [1.9, -1.05]); x = j.x; z = j.z; jalanK = j.jalan; }
        const giliran = siapa === "franklin" ? t >= 22.63 && t < 24.94 : siapa === "trevor" ? t >= 24.94 : false;
        const bengong = t >= 22.63 && !giliran;
        const expr: Expr = siapa === "michael" ? (bengong ? "tired" : "unamused") : siapa === "franklin" ? (bengong ? "deadpan" : "content") : bengong ? "deadpan" : t >= 24.94 ? "laugh_xd" : "plotting";
        return dasar("kamar", x, z, { mode: jalanK ? "stroll" : "stand", phase: fase * (siapa === "trevor" ? 2 : 1), expr, talk, lean: bengong ? 0 : gelengDiam(f, urut), headTilt: bengong ? 0 : Math.sin(f * 0.07) * 2, arm: siapa === "michael" && bengong ? "chest" : undefined, armK: 1 }, p.y, p.sx, p.sy);
      }
      if (t < 28.7) { const j = keluarPintu(t, [[-0.45, -1.3], [-1.5, -0.2], [1.9, -1.05]][urut] as [number, number], 3 + urut); return dasar(t < 28 ? "kamar" : "gang", t < 28 ? j.x : 0.5 - urut * 0.4, t < 28 ? j.z : -1 - urut - (t - 28) * 3, { mode: "stroll", phase: fase + urut, expr: siapa === "trevor" ? "laugh_xd" : "deadpan" }); }
      const kabr = kabur(t, siapa, 2 + urut, f);
      if (kabr) return { ...dasar("warkop", kabr.x, kabr.z, { mode: "stand", expr: "joy" }, kabr.y, kabr.sx, kabr.sy, kabr.tampak), roll: kabr.roll };
      const m = masukWarkop(t, siapa, 2 + urut);
      let expr: Expr = siapa === "trevor" ? urutan<Expr>(t, [[28.7, "furious"], [34.76, "alarmed"], [35.82, "relief"], [37.43, "content"], [43.1, "puzzled"], [51.2, "content"]])
        : urutan<Expr>(t, [[28.7, "unamused"], [40.0, "awe"], [43.1, "puzzled"], [51.2, "content"]]);
      if (t >= 60.7 && t < 62.3) expr = "awkward";
      const lega = siapa === "trevor" ? seg(t, 37.43, 38.4) * (1 - seg(t, 40, 40.5)) : 0;
      return dasar("warkop", m.x, m.z, { mode: m.jalan ? "stroll" : "stand", phase: fase, expr, talk, prop: t >= 53.0 && t < 56 ? "cup" : null,
        reach: t >= 53.6 && t < 55.6 ? io(seg(t, 53.6, 54.3)) * (1 - seg(t, 55.0, 55.6)) : 0.1,
        lean: (t >= 43.1 && t < 44.9 ? 10 * io(seg(t, 43.1, 43.5)) : gelengDiam(f, urut)) - 8 * lega, sink: 18 * lega, shoulder: siapa === "trevor" && t < 34.76 ? 8 : 0 }, 0, 1 + 0.06 * lega, 1 - 0.06 * lega);
    }
    case "lucia": case "jason": {
      const urut = siapa === "lucia" ? 0 : 1;
      if (t < 40.0) return dasar("warkop", 0, 0, {}, 0, 1, 1, false);
      const kabr = kabur(t, siapa, 5 + urut, f);
      if (kabr) return { ...dasar("warkop", kabr.x, kabr.z, { mode: "stand", expr: "joy" }, kabr.y, kabr.sx, kabr.sy, kabr.tampak), roll: kabr.roll };
      const j = jalan(t, 40.1 + urut * 0.15, 41.4, [5.6 + urut * 0.5, 0.6], MEJA[siapa]);
      const expr: Expr = siapa === "lucia" ? urutan<Expr>(t, [[40, "cool"], [43.1, "smirk"], [49.0, "smug"], [51.2, "content"]])
        : urutan<Expr>(t, [[40, "cool"], [43.1, "alarmed"], [44.96, "nervous"], [49.0, "sheepish"], [51.2, "content"]]);
      const tepuk = siapa === "lucia" && t >= 49.04 && t < 50.9;
      return dasar("warkop", j.x, j.z, { mode: j.jalan ? "stroll" : "stand", phase: fase, expr, talk, arm: tepuk ? "reach" : siapa === "lucia" && t < 49 ? "fold" : siapa === "jason" && t >= 44.96 && t < 49 ? "up" : undefined, armK: 1,
        prop: t >= 53.0 && t < 56 ? "cup" : null, reach: t >= 53.6 && t < 55.6 ? io(seg(t, 53.6, 54.3)) * (1 - seg(t, 55.0, 55.6)) : 0.1, facing: siapa === "lucia" ? 1 : 0, turn: siapa === "lucia" ? 0.5 : 0 });
    }
    case "warkop": {
      if (t < 28.7) return dasar("warkop", 0, 0, {}, 0, 1, 1, false);
      const ke = t < 55.64 ? null : jalan(t, 55.64, 56.3, [-3.0, -2.0], [-0.55, -2.4]);
      // setelah semua kabur: Cak Warkop berdiri di samping aku, tangan menadah, menunggu dibayar
      const balik = t < 63.6 ? null : t < 64.1 ? jalan(t, 63.6, 64.1, [-0.55, -2.4], [0.6, -2.45]) : jalan(t, 64.1, 64.7, [0.6, -2.45], [1.2, -1.15]); // memutari ujung meja
      const x = balik ? balik.x : ke ? ke.x : -3.0, z = balik ? balik.z : ke ? ke.z : -2.0;
      const expr = urutan<Expr>(t, [[28.7, "content"], [55.64, "smile"], [59.34, "puzzled"], [60.78, "rage"], [62.3, "annoyed"], [64.6, "unimpressed"], [66.3, "smile"]]);
      return dasar("warkop", x, z, { mode: (ke?.jalan || balik?.jalan) ? "stroll" : "stand", phase: fase, expr, talk, prop: t >= 55.64 && t < 64 ? "receipt" : null, reach: t >= 55.64 && t < 64 ? 0.9 : t >= 64.6 ? 0.7 : 0, flush: t >= 60.78 && t < 62.5 ? 0.7 : 0, wave: t < 55 ? Math.sin(f * 0.15) * 0.5 + 0.5 : undefined });
    }
    case "mhs": return dasar("warkop", 3.45, 1.25, { mode: "stand", expr: "thinking", prop: "card", reach: 0.3, lean: 8 + Math.sin(f * 0.5) * 1.5 }, 0, 1, 1, t >= 28.7);
    case "bapak1": return dasar("warkop", -3.7, 0.8, { mode: "stand", expr: urutan<Expr>(t, [[0, "smirk"], [45, "laugh"], [47, "smirk"]]), prop: "card", reach: 0.3 + 0.3 * (Math.sin(f * 0.11) > 0.9 ? 1 : 0) }, 0, 1, 1, t >= 28.7);
    case "bapak2": return dasar("warkop", -3.15, 1.25, { mode: "stand", expr: urutan<Expr>(t, [[0, "thinking"], [45, "annoyed"], [47, "thinking"]]), prop: "card", reach: 0.3 }, 0, 1, 1, t >= 28.7);
    case "pengamen": return dasar("warkop", 4.7, 2.8, { mode: "stand", expr: "content", arm: "chest", armK: 1, lean: Math.sin(f * 0.3) * 4 }, 0, 1, 1, t >= 28.7 && t < 40);
  }
  return dasar("kamar", 0, 0, {}, 0, 1, 1, false);
};

export const SEMUA = ["aku", "cj", "niko", "michael", "franklin", "trevor", "lucia", "jason", "warkop", "mhs", "bapak1", "bapak2", "pengamen"];
export const ofsSet = ofs;
export const detikKeFrame = (d: number) => Math.round(d * FPS);
export type { Prop };

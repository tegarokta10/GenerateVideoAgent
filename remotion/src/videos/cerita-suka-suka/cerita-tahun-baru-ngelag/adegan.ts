// Linimasa adegan "Hitung Mundur Ngelag" (dari proyek/cerita-suka-suka/cerita-tahun-baru-ngelag/rencana-adegan.md): kamera, posisi & akting tokoh.
// Semua waktu = detik vo.mp3, diturunkan dari transkrip lewat T (gaya.ts). Semua gerak dihitung dari frame (tanpa acak).
import * as THREE from "three";
import type { Expr, FrontOpts } from "./toon";
import { DIALOG, DURASI_DETIK, FPS, T } from "./gaya";

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
export const io = (x: number) => x * x * (3 - 2 * x);
export const eo = (x: number) => 1 - Math.pow(1 - x, 3);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const pop = (t: number, a: number, dur = 0.35) => { const k = seg(t, a, a + dur); return k <= 0 ? 0 : 1 + Math.sin(k * Math.PI) * 0.25 * (1 - k) + (eo(k) - 1); };

// ---------------- tempat tokoh [x, z] ----------------
export const TEMPAT: Record<string, [number, number]> = {
  aku: [0.3, 2.75], warkop: [1.05, 1.15], pakrt: [-1.05, 0.75],
  ibu: [-0.5, 3.2], bapak: [-1.05, 2.25], bocah: [0.95, 3.45], mbak: [-0.05, 1.75],
};
export const BANGKU: [number, number, number] = [1.35, 0.42, 1.0];
/** titik puncak lompatan Cak Warkop: segaris dari kamera ke tombol "Utang" di langit (lihat KAMERA saat lompat) */
export const PUNCAK: [number, number, number] = [0.68, 2.0, -4.0]; // kaki; ujung sapu ±1,85 m di atasnya = segaris kamera -> tombol
export const SAKLAR: [number, number, number] = [-1.43, 1.25, 0.26];
export const WARGA = ["ibu", "bapak", "bocah", "mbak"];
export const SEMUA = ["aku", "warkop", "pakrt", ...WARGA];

// ---------------- kamera ----------------
type V3 = [number, number, number];
type Kunci = { t: number; pos: V3; look: V3; fov: number; cut?: boolean };
const K = (t: number, pos: V3, look: V3, fov: number, cut = false): Kunci => ({ t, pos, look, fov, cut });
/** posisi pembuka = posisi penutup (loop mulus) */
const BUKA_POS: V3 = [0.05, 0.78, 6.4], BUKA_LOOK: V3 = [0.05, 3.6, -10], BUKA_FOV = 54;

const KAMERA: Kunci[] = [
  K(0, BUKA_POS, BUKA_LOOK, BUKA_FOV),                                   // cold_open_strike: rendah, warga di bawah, langit beku di atas
  K(1.6, BUKA_POS, BUKA_LOOK, BUKA_FOV),
  K(4.3, [0.1, 1.5, 6.8], [0, 8.2, -14], 47),                            // crane_up_reveal ke langit beku
  K(T.macet - 1.3, [0.1, 1.55, 6.8], [0, 8.4, -14], 46),
  K(T.macet - 1.1, [0.05, 1.05, 3.4], [1.3, 1.7, 0.95], 44, true),       // whip_to_reaction: Cak Warkop di bangku (sedikit dari bawah)
  K(T.macet + 0.6, [0.15, 1.0, 3.2], [1.3, 1.85, 0.95], 41),
  K(T.tulisan - 0.25, [0.0, 1.1, 6.6], [0, 8.6, -14], 50, true),         // kembali ke langit: bingkai bar tergambar
  K(T.unduh - 0.2, [0.0, 1.15, 6.4], [0, 9.2, -14], 47),
  K(T.unduh + 0.3, [0.0, 0.55, 8.2], [0, 6.2, -12], 58, true),           // group_tableau sudut rendah: warga kecil di bawah bar raksasa
  K(T.pateni - 0.9, [0.0, 0.6, 8.0], [0, 6.4, -12], 57),
  K(T.pateni - 0.6, [-0.25, 1.05, 3.5], [-1.15, 1.05, 0.55], 44, true),  // whip ke pos ronda: Pak RT
  K(T.uripno, [-0.4, 1.1, 2.9], [-1.3, 1.15, 0.45], 40),                 // dorong pelan ke tangan & saklar
  K(T.mati - 0.25, [-0.45, 1.12, 2.8], [-1.35, 1.18, 0.4], 39),
  K(T.mati - 0.05, [0.0, 4.2, 9.5], [0, 4.0, -12], 60, true),            // lebar dari atas belakang: sekampung + bar di langit
  K(T.masih - 0.5, [0.0, 4.1, 9.3], [0, 4.1, -12], 60),
  K(T.masih - 0.3, [0.0, 1.15, 7.2], [0, 3.4, -10], 55, true),           // setinggi mata: semua menoleh serempak, tahan
  K(T.pesan - 0.6, [0.0, 1.15, 7.1], [0, 3.5, -10], 54),
  K(T.pesan, [0.0, 1.2, 6.8], [0, 7.9, -14], 49),                        // crane ke kotak pesan
  K(T.utang - 0.3, [0.0, 1.25, 6.6], [0, 7.6, -14], 47),
  K(T.utang - 0.1, [1.4, 0.3, 6.5], [1.2, 1.3, 0.8], 50, true),          // jump_follow: dari bawah kanan, Cak Warkop melompat ke tombol
  K(T.ae, [1.4, 0.3, 6.5], [0.5, 3.0, -8], 50),
  K(T.ditolak - 0.05, [1.4, 0.32, 6.5], [0.2, 6.2, -12], 49),           // hentak ke pop-up merah
  K(T.ditolak + 0.6, [0.9, 0.9, 4.6], [1.2, 0.9, 1.0], 44),             // turun ke Cak Warkop yang lemas
  K(T.hapusFile - 0.15, [0.55, 1.05, 4.3], [0.3, 0.95, 2.75], 38, true),  // sorong ke tangan & HP
  K(T.hapusFile + 0.6, [0.55, 1.05, 4.25], [0.3, 0.95, 2.75], 37),
  K(T.hapusFile + 0.9, [0.3, 1.2, 6.6], [1.2, 7.4, -14], 48),            // whip pan ikut folder ke tong sampah
  K(T.begadang + 0.3, [0.3, 1.2, 6.5], [2.2, 6.9, -14], 46),
  K(T.p100 - 0.5, [0.0, 1.3, 6.5], [0, 9.6, -14], 46),                   // dorong cepat ke bar
  K(T.p100 + 0.6, [0.0, 1.3, 6.2], [0, 10.1, -14], 42),
  K(T.selamat - 0.05, [0.0, 0.6, 8.4], [0, 5.2, -12], 60, true),         // hentak mundur jadi lebar: ledakan + warga bersorak
  K(T.catatan - 0.9, [0.0, 0.65, 8.3], [0, 5.6, -12], 59),
  K(T.catatan - 0.3, [0.0, 1.2, 6.8], [0, 8.6, -14], 50),                // crane ke gulungan
  K(T.perbaikan, [0.0, 1.25, 6.6], [0, 8.4, -14], 47),
  K(T.senin + 0.3, [0.0, 1.35, 5.4], [0, 6.6, -14], 36),                 // push_in_end ke baris terakhir, tahan
  K(T.sopo - 0.25, [0.0, 1.35, 5.35], [0, 6.6, -14], 35.5),
  K(T.sopo - 0.05, [0.55, 0.95, 3.7], [1.15, 1.25, 1.05], 44, true),     // whip_to_reaction: Cak Warkop melempar sandal
  K(T.iku + 0.9, [0.6, 0.95, 3.75], [1.15, 1.2, 1.1], 42),
  K(T.yaWis + 0.4, [0.3, 1.0, 5.6], [0.1, 2.6, -6], 50),                 // pelan kembali ke posisi pembuka
  K(DURASI_DETIK - 1.4, BUKA_POS, BUKA_LOOK, BUKA_FOV),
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
  let mulai = -Infinity, akhir = Infinity;
  for (const k of KAMERA) { if (k.cut && k.t <= t) mulai = k.t; if (k.cut && k.t > t) { akhir = k.t; break; } }
  return [Math.max(0, mulai), Math.min(DURASI_DETIK, akhir)];
};
/** guncangan kamera (detik mulai, lama, kuat) */
const GONCANG: [number, number, number][] = [[T.ngelag, 0.15, 0.05], [T.selamat, 0.9, 0.06], [T.ditolak, 0.25, 0.03], [T.mati, 0.2, 0.02]];
export type Kam = { pos: THREE.Vector3; look: THREE.Vector3; fov: number; roll: number };
/** kamera halus: rata-rata Gauss ±0,5 dtk atas jalur mentah, tidak melewati potongan keras, + goyang tangan halus */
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
  // goyang tangan: periodik terhadap durasi supaya frame terakhir = frame 0
  const w = (2 * Math.PI) / DURASI_DETIK;
  pos.x += Math.sin(t * w * 9) * 0.008; pos.y += Math.sin(t * w * 13 + 1) * 0.006;
  for (const [a0, lama, kuat] of GONCANG) if (t >= a0 && t < a0 + lama) { const s = kuat * (1 - seg(t, a0, a0 + lama)); pos.x += Math.sin(f * 2.7) * s; pos.y += Math.cos(f * 3.3) * s; }
  const roll = 0.035 * Math.sin(Math.PI * seg(t, 0.85, 2.0)) + 0.03 * Math.sin(Math.PI * seg(t, T.ditolak, T.ditolak + 0.8));
  return { pos, look, fov, roll };
};

// ---------------- tokoh ----------------
export type Keadaan = { x: number; y: number; z: number; tampak: boolean; opts: FrontOpts; sx: number; sy: number; roll?: number };
const kedip = (f: number, p: number, s: number) => ((f + s) % p > p - 4 ? 1 : 0);
const bicara = (t: number, siapa: string, f: number) => {
  const kunci = WARGA.includes(siapa) ? "warga" : siapa;
  for (const [a, b] of DIALOG[kunci] ?? []) if (t >= a && t <= b) return clamp01(0.55 + 0.45 * Math.sin(f * 1.25 + siapa.length)) * (Math.sin(f * 0.23) > -0.6 ? 1 : 0.15);
  return 0;
};
const urutan = <X,>(t: number, daftar: [number, X][]) => { let e = daftar[0][1]; for (const [at, x] of daftar) if (t >= at) e = x; return e; };
const goyang = (f: number, s: number) => Math.sin(f * 0.09 + s) * 1.5;
const rapikan = (o: FrontOpts): FrontOpts => {
  const r = { ...o } as Record<string, unknown>;
  for (const [k, v] of Object.entries(r)) if (typeof v === "number") r[k] = k === "lean" || k === "headTilt" || k === "drag" ? Math.round(v * 2) / 2 : k === "phase" ? Math.round(v * 8) / 8 : Math.round(v * 10) / 10;
  return r as FrontOpts;
};
/** lompatan kecil (hop) di detik a selama d dengan tinggi h */
const hop = (t: number, a: number, d: number, h: number) => (t >= a && t < a + d ? Math.sin(Math.PI * seg(t, a, a + d)) * h : 0);

export const keadaanTokoh = (siapa: string, t: number, f: number): Keadaan => {
  const n = siapa.length;
  const dasar = (x: number, z: number, opts: FrontOpts, y = 0, sx = 1, sy = 1, tampak = true): Keadaan =>
    ({ x, y, z, tampak, sx, sy, opts: rapikan({ light: -2.1, seed: n * 7 + siapa.charCodeAt(0), blink: kedip(f, 70 + n * 9, n * 13), lean: goyang(f, n), headTilt: Math.sin(f * 0.07 + n) * 2, ...opts }) });
  const talk = bicara(t, siapa, f);
  // semua menoleh serempak ke langit di "Masih 99%": lean ke belakang + hop kecil bersamaan
  const toleh = t >= T.masih && t < T.masih + 0.25 ? hop(t, T.masih, 0.25, 0.05) : 0;
  const mendongak = t >= T.masih && t < T.pesan - 0.4 ? -5 : 0;
  // sorak "Selamat Tahun Baru!": lompat bergantian
  const sorak = (urut: number) => t >= T.selamat ? hop(((t - T.selamat - urut * 0.12) % 0.55) + T.selamat, T.selamat, 0.42, 0.14) * (t < T.catatan - 0.5 ? 1 : 0) : 0;
  const [tx, tz] = TEMPAT[siapa];

  switch (siapa) {
    case "aku": {
      const expr = urutan<Expr>(t, [[0, "alarmed"], [2.1, "confused"], [T.macet - 1.1, "unamused"], [T.unduh, "puzzled"], [T.p99, "deadpan"], [T.mati, "alarmed"], [T.hidup, "unamused"],
        [T.masih, "deadpan"], [T.pesan, "puzzled"], [T.ditolak, "unimpressed"], [T.hapusFile, "determined"], [T.p100, "joy"], [T.selamat, "delighted"], [T.catatan, "content"],
        [T.senin, "gloom"], [T.sopo, "unamused"], [T.yaWis, "tired"], [T.yaWis + 1.2, "content"], [DURASI_DETIK - 0.6, "alarmed"]]);
      const kaget = hop(t, 0.85, 0.45, 0.12);
      const hp = t >= T.hapusFile - 0.1 && t < T.begadang + 0.6;
      return dasar(tx, tz, { mode: "stand", expr, prop: hp ? "phone" : null, reach: hp ? 0.85 : 0, lean: mendongak + goyang(f, 1) }, kaget + toleh + sorak(0));
    }
    case "warkop": {
      // naik ke bangku (macet), turun; naik lagi & melompat ke tombol "Utang", jatuh ke bangku; melempar sandal
      const naik1 = T.macet - 1.2, turun1 = T.tulisan + 1.0, naik2 = T.utang - 0.35, lompat = T.ae - 0.75, jatuh = T.ditolak + 0.55;
      let x = tx, z = tz, y = 0, sx = 1, sy = 1, roll = 0;
      const keBangku = (a: number) => { const k = seg(t, a, a + 0.35); x = lerp(tx, BANGKU[0], io(k)); z = lerp(tz, BANGKU[2], io(k)); y = BANGKU[1] * io(k) + Math.sin(Math.PI * k) * 0.25; };
      if (t >= naik1 && t < turun1) keBangku(naik1);
      if (t >= turun1 && t < turun1 + 0.35) { const k = seg(t, turun1, turun1 + 0.35); x = lerp(BANGKU[0], tx, io(k)); z = lerp(BANGKU[2], tz, io(k)); y = BANGKU[1] * (1 - io(k)) + Math.sin(Math.PI * k) * 0.15; }
      if (t >= naik2 && t < lompat) keBangku(naik2);
      if (t >= lompat && t < jatuh) { // squash sebelum lompat, terbang ke PUNCAK tepat di "ae", lalu jatuh kembali
        const ancang = seg(t, lompat, lompat + 0.15);
        if (t < lompat + 0.15) { x = BANGKU[0]; z = BANGKU[2]; y = BANGKU[1]; sx = 1 + 0.15 * ancang; sy = 1 - 0.18 * ancang; }
        else if (t < T.ae) { const k = eo(seg(t, lompat + 0.15, T.ae)); x = lerp(BANGKU[0], PUNCAK[0], k); z = lerp(BANGKU[2], PUNCAK[2], k); y = lerp(BANGKU[1], PUNCAK[1], k); sx = 0.85; sy = 1.2; roll = -0.15 * k; }
        else { const k = seg(t, T.ae, jatuh), kk = k * k; x = lerp(PUNCAK[0], BANGKU[0], k); z = lerp(PUNCAK[2], BANGKU[2], k); y = lerp(PUNCAK[1], BANGKU[1], kk); roll = 0.4 * Math.sin(k * 6); sx = 1; sy = 1.05; }
      }
      if (t >= jatuh) { // duduk lemas di bangku, squash saat mendarat
        const d = seg(t, jatuh, jatuh + 0.3); x = BANGKU[0]; z = BANGKU[2]; y = BANGKU[1]; sx = 1 + 0.2 * Math.sin(Math.PI * d); sy = 1 - 0.22 * Math.sin(Math.PI * d);
        if (t >= T.hapusFile + 1.2) { const k = seg(t, T.hapusFile + 1.2, T.hapusFile + 1.55); x = lerp(BANGKU[0], tx, io(k)); z = lerp(BANGKU[2], tz, io(k)); y = BANGKU[1] * (1 - io(k)) + Math.sin(Math.PI * k) * 0.15; sx = 1; sy = 1; }
      }
      const expr = urutan<Expr>(t, [[0, "awe"], [naik1, "alarmed"], [T.macet, "determined"], [T.macet + 0.5, "smug"], [T.unduh, "awe"], [T.p99, "annoyed"], [T.mati, "alarmed"], [T.masih, "deadpan"],
        [T.pesan, "puzzled"], [naik2, "determined"], [T.ae - 0.1, "yell"], [T.ditolak, "sad"], [T.p100, "awe"], [T.selamat, "joy"], [T.catatan, "content"], [T.senin, "unamused"],
        [T.sopo, "annoyed"], [T.iku + 0.55, "dazed"], [T.yaWis, "tired"], [T.sepuluh - 0.4, "awe"]]);
      const tusuk = t >= naik1 && t < turun1 + 0.2, sapu = t >= naik2 && t < jatuh + 0.3, lempar = t >= T.sopo && t < T.iku + 0.3;
      const lemas = t >= jatuh && t < T.hapusFile + 1.2;
      return { ...dasar(x, z, { mode: "stand", expr, talk, arm: tusuk || sapu || lempar ? "up" : lemas ? undefined : undefined, armK: tusuk ? io(seg(t, naik1 + 0.3, T.macet)) : sapu ? 1 : lempar ? io(seg(t, T.sopo, T.iku)) : 0,
        flush: t >= T.sopo && t < T.iku + 0.5 ? 0.6 : 0, lean: lemas ? -8 : mendongak + goyang(f, 2), shoulder: lemas ? -10 : 0, sink: lemas ? 14 : 0 }, y + toleh + sorak(1), sx, sy), roll };
    }
    case "pakrt": {
      const tunjuk = t >= T.pateni - 0.3 && t < T.uripno - 0.1, pegang = t >= T.uripno - 0.1 && t < T.hidup + 0.6;
      const expr = urutan<Expr>(t, [[0, "awe"], [T.unduh, "thinking"], [T.pateni - 0.6, "smug"], [T.uripno, "determined"], [T.mati + 0.3, "content"], [T.masih, "awkward"],
        [T.pesan, "puzzled"], [T.ditolak, "sheepish"], [T.selamat, "laugh"], [T.catatan, "content"], [T.senin, "unamused"], [T.yaWis, "tired"], [T.sepuluh - 0.4, "awe"]]);
      // saat memegang tuas: geser sedikit ke arah saklar
      const k = pegang ? io(seg(t, T.uripno - 0.1, T.uripno + 0.3)) : 0;
      return dasar(lerp(tx, -1.2, k), lerp(tz, 0.55, k), { mode: "stand", expr, talk, arm: tunjuk ? "point" : pegang ? "reach" : undefined, armK: tunjuk ? io(seg(t, T.pateni - 0.3, T.pateni)) : pegang ? 1 : 0,
        facing: pegang ? -1 : 0, turn: pegang ? 0.5 : 0, lean: mendongak + (tunjuk ? 4 : goyang(f, 3)) }, toleh + sorak(2) + (t >= T.mati - 0.1 && t < T.mati + 0.2 ? -0.03 : 0));
    }
    default: { // warga: ibu, bapak, bocah, mbak
      const urut = WARGA.indexOf(siapa);
      const expr = urutan<Expr>(t, [[0, "joy"], [T.ngelag, "confused"], [T.p99, "unamused"], [T.mati, "alarmed"], [T.hidup, "puzzled"], [T.masih, "deadpan"], [T.pesan, "puzzled"],
        [T.ditolak, "awkward"], [T.p100, "awe"], [T.selamat, urut % 2 ? "laugh_xd" : "delighted"], [T.catatan, "content"], [T.senin, "deadpan"], [T.sopo, urut === 2 ? "laugh" : "deadpan"],
        [T.yaWis, "tired"], [T.sepuluh - 0.5, "joy"]]);
      const tangan = t >= T.selamat && t < T.catatan - 0.5;
      return dasar(tx, tz, { mode: "stand", expr, talk, arm: tangan ? "up" : undefined, armK: tangan ? 1 : 0, lean: mendongak + goyang(f, 4 + urut) }, toleh + sorak(3 + urut));
    }
  }
};
export const detikKeFrame = (d: number) => Math.round(d * FPS);

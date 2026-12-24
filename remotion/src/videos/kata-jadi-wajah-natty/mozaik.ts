// Mozaik kalimat: kalimat maaf disusun rapat per baris seperti halaman teks.
// Huruf yang sudah mendarat menjadi "jendela" yang memperlihatkan nada foto (source-in),
// ditambah lapisan foto sangat tipis di sela huruf, sehingga wajah terbaca tetapi tetap tersusun dari kalimat.
import { Easing, interpolate, random, spring } from "remotion";
import { BARIS, DAHI, DURASI, FONT, FOTO, KAMERA, KATA_PAHLAWAN, MOZAIK, NADA, T, TITIK, W } from "./gaya";
import { DAFTAR_KALIMAT } from "./kata";

export type KataMozaik = {
  hx: number; // tengah kalimat di wajah (dunia)
  hy: number;
  sx: number; // posisi tersebar
  sy: number;
  alfaSebar: number;
  teks: string;
  gelombang: number;
  tunda: number;
  tundaKembali: number;
  titik: number; // -1 = bukan titik yang dikunjungi kursor
  fase: number;
};

export type Mozaik = { kisi: KataMozaik[]; nada: HTMLCanvasElement };

const klem = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const mulus = Easing.inOut(Easing.cubic);

// ---------- Kamera ----------
export const kamera = (f: number) => {
  const nilai = (k: "x" | "y" | "z") =>
    interpolate(f, KAMERA.map((p) => p.frame), KAMERA.map((p) => p[k]), { ...klem, easing: mulus });
  return { x: nilai("x"), y: nilai("y"), z: nilai("z") };
};

export const keLayar = (f: number, wx: number, wy: number) => {
  const c = kamera(f);
  return { x: (wx - c.x) * c.z + MOZAIK.tengahX, y: (wy - c.y) * c.z + MOZAIK.tengahY };
};

export const fontKata = (u: number) => `700 ${u}px "${FONT.kata}", serif`;

const kanvas = (w = MOZAIK.lebar, h = MOZAIK.tinggi) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("Kanvas tidak tersedia");
  return { c, ctx };
};

// ---------- Nada foto (sekali) ----------
// Hasil: kanvas dunia 1080x1130 berwarna krem; alfa = terang wajah (setelah kontras), dasar redup di luar wajah.
const buatNada = (foto: HTMLImageElement) => {
  const L = MOZAIK.lebar;
  const H = MOZAIK.tinggi;
  const tinggiFoto = foto.naturalHeight * FOTO.skala;
  const baca = (filter: string) => {
    const { ctx } = kanvas();
    ctx.filter = filter;
    ctx.drawImage(foto, 0, FOTO.atas, L, tinggiFoto);
    return ctx.getImageData(0, 0, L, H).data;
  };
  const asli = baca("none");
  const kabur = baca("blur(25px)");
  const tepi = baca("blur(14px)"); // alfa kabur → pengikisan garis tepi stiker

  const n = L * H;
  const campur = new Float32Array(n);
  const dalam = new Float32Array(n);
  const sampel: number[] = [];
  for (let i = 0; i < n; i++) {
    const j = i * 4;
    const g = (0.299 * asli[j] + 0.587 * asli[j + 1] + 0.114 * asli[j + 2]) / 255;
    const gb = (0.299 * kabur[j] + 0.587 * kabur[j + 1] + 0.114 * kabur[j + 2]) / 255;
    const lokal = 0.5 + Math.max(-0.5, Math.min(0.5, g - gb)) * 2.2;
    campur[i] = (1 - NADA.kontrasLokal) * g + NADA.kontrasLokal * lokal;
    const a = tepi[j + 3] / 255;
    dalam[i] = Math.max(0, Math.min(1, (a - 0.85) / 0.13)); // 0 di tepi/luar, 1 di dalam wajah
    if (dalam[i] > 0.5 && i % 7 === 0) sampel.push(campur[i]);
  }
  sampel.sort((a, b) => a - b);
  const rendah = sampel[Math.floor(sampel.length * 0.02)] ?? 0;
  const tinggiN = sampel[Math.floor(sampel.length * 0.98)] ?? 1;

  const { c, ctx } = kanvas();
  const keluar = ctx.createImageData(L, H);
  const [kr, kg, kb] = [0xf3, 0xe9, 0xd2];
  for (let i = 0; i < n; i++) {
    const t = Math.pow(Math.max(0, Math.min(1, (campur[i] - rendah) / (tinggiN - rendah))), NADA.gamma);
    const alfa = NADA.dasar + (1 - NADA.dasar) * t * dalam[i];
    const j = i * 4;
    keluar.data[j] = kr;
    keluar.data[j + 1] = kg;
    keluar.data[j + 2] = kb;
    keluar.data[j + 3] = Math.round(alfa * 255);
  }
  ctx.putImageData(keluar, 0, 0);
  return { nada: c, dalam, kerudung: (x: number, y: number) => {
    const xi = Math.max(0, Math.min(L - 1, Math.round(x)));
    const yi = Math.max(0, Math.min(H - 1, Math.round(y)));
    const j = (yi * L + xi) * 4;
    const r = asli[j];
    const g = asli[j + 1];
    const b = asli[j + 2];
    const maks = Math.max(r, g, b);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return lum > 0.6 && (maks - Math.min(r, g, b)) / (maks || 1) < 0.12;
  } };
};

// ---------- Kisi kalimat ----------
const pilih = (r: number) => {
  const total = DAFTAR_KALIMAT.reduce((s, k) => s + k.bobot, 0);
  let t = r * total;
  for (const k of DAFTAR_KALIMAT) {
    t -= k.bobot;
    if (t <= 0) return k.teks;
  }
  return DAFTAR_KALIMAT[0].teks;
};

export const buatMozaik = (foto: HTMLImageElement): Mozaik => {
  const { nada, dalam, kerudung } = buatNada(foto);
  const { ctx } = kanvas(10, 10);
  ctx.font = fontKata(BARIS.ukuran);
  const ukur = (t: string) => ctx.measureText(t).width;
  const diWajah = (x: number, y: number) => {
    const xi = Math.max(0, Math.min(MOZAIK.lebar - 1, Math.round(x)));
    const yi = Math.max(0, Math.min(MOZAIK.tinggi - 1, Math.round(y)));
    return dalam[yi * MOZAIK.lebar + xi] > 0.5;
  };

  const kisi: KataMozaik[] = [];
  const pahlawan = { x0: DAHI.x - 38, x1: DAHI.x + 38, y0: DAHI.y - 10, y1: DAHI.y + 10 };
  let id = 0;
  for (let hy = BARIS.tinggi / 2; hy < MOZAIK.tinggi; hy += BARIS.tinggi) {
    let hx = -random(`baris${hy}`) * 40; // awal baris tidak rata
    while (hx < MOZAIK.lebar) {
      const s = `k${id++}`;
      const teks = pilih(random(s + "w"));
      const w = ukur(teks);
      const cx = hx + w / 2;
      hx += w + BARIS.jarak;
      if (cx + w / 2 > pahlawan.x0 && cx - w / 2 < pahlawan.x1 && hy > pahlawan.y0 && hy < pahlawan.y1) continue;
      const wajah = diWajah(cx, hy);
      const pitaKacamata = hy > 400 && hy < 560 && cx > 200 && cx < 800;
      let titik = -1;
      TITIK.forEach((t, i) => {
        if (Math.hypot(cx - t.x, hy - t.y) < 40) titik = i;
      });
      kisi.push({
        hx: cx,
        hy,
        sx: -150 + random(s + "sx") * 1380,
        sy: -120 + random(s + "sy") * 1370,
        alfaSebar: 0.16 + 0.3 * random(s + "as"),
        teks,
        gelombang: !wajah || kerudung(cx, hy) ? 0 : pitaKacamata ? 1 : 2,
        tunda: Math.floor(random(s + "d") * 9),
        tundaKembali: Math.floor(random(s + "dk") * 20),
        titik,
        fase: random(s + "f") * Math.PI * 2,
      });
    }
  }
  return { kisi, nada };
};

// ---------- Gambar per frame ----------
const TABEL_PEGAS = Array.from({ length: 91 }, (_, t) =>
  spring({ frame: t, fps: 30, config: { damping: 14, mass: 0.7, stiffness: 110 } }),
);
const pegas = (t: number) => (t <= 0 ? 0 : t >= 90 ? 1 : TABEL_PEGAS[Math.floor(t)]);

const kemajuan = (k: KataMozaik, f: number) => {
  const datang = pegas(f - T.gelombang[k.gelombang] - k.tunda);
  if (f < T.kembali) return datang;
  const pulang = interpolate(f - T.kembali - k.tundaKembali, [0, 45], [0, 1], { ...klem, easing: mulus });
  return datang * (1 - pulang);
};

const emasTitik = (k: KataMozaik, f: number) => {
  if (k.titik < 0) return 0;
  const tiba = TITIK[k.titik].tiba;
  return interpolate(f, [tiba, tiba + 8], [0, 1], klem) * interpolate(f, [T.kembali, T.kembali + 35], [1, 0], klem);
};

const sinar = (ctx: CanvasRenderingContext2D, x: number, y: number, p: number, jari: number) => {
  if (p <= 0 || p >= 1) return;
  ctx.save();
  ctx.strokeStyle = W.emas;
  ctx.globalAlpha = 1 - p;
  ctx.lineWidth = 2.5;
  ctx.shadowColor = W.emas;
  ctx.shadowBlur = 12;
  const r0 = 8 + jari * 0.3 * p;
  const r1 = 10 + jari * p;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0);
    ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1);
    ctx.stroke();
  }
  ctx.restore();
};

const cahaya = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, alfa: number) => {
  if (alfa <= 0) return;
  ctx.save();
  ctx.globalAlpha = alfa;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, "rgba(255,236,170,1)");
  g.addColorStop(0.35, "rgba(255,200,61,0.7)");
  g.addColorStop(1, "rgba(255,200,61,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

// Denyut kata pahlawan di tiap ketukan lagu.
const denyutKetukan = (f: number) => {
  const t = f / 30 - 0.62;
  const sisa = ((t % 0.6385) + 0.6385) % 0.6385;
  return 1 + 0.08 * Math.exp(-sisa * 9);
};

// Kanvas bantu untuk lapisan huruf yang sudah mendarat (dibuat sekali).
let lapisan: { c: HTMLCanvasElement; ctx: CanvasRenderingContext2D } | null = null;

export const gambarMozaik = (ctx: CanvasRenderingContext2D, f: number, m: Mozaik) => {
  if (!lapisan) lapisan = kanvas();
  const L = lapisan.ctx;
  const c = kamera(f);
  const tf = [c.z, 0, 0, c.z, MOZAIK.tengahX - c.x * c.z, MOZAIK.tengahY - c.y * c.z] as const;

  for (const k of [ctx, L]) {
    k.setTransform(1, 0, 0, 1, 0, 0);
    k.globalCompositeOperation = "source-over";
    k.globalAlpha = 1;
    k.clearRect(0, 0, MOZAIK.lebar, MOZAIK.tinggi);
    k.setTransform(...tf);
    k.textAlign = "center";
    k.textBaseline = "middle";
    k.font = fontKata(BARIS.ukuran);
  }

  const redup = interpolate(f, [T.kalimat, T.kalimat + 15, T.kembali - 10, T.kembali + 30], [1, 0.5, 0.5, 1], klem);
  const putaran = (2 * Math.PI * f) / DURASI; // gerak periodik → loop pas
  const kiri = c.x - MOZAIK.tengahX / c.z - 90;
  const kanan = c.x + MOZAIK.tengahX / c.z + 90;
  const atas = c.y - MOZAIK.tengahY / c.z - 20;
  const bawah = c.y + MOZAIK.tengahY / c.z + 20;

  // Lapisan foto tipis di sela huruf: muncul bersama gelombang, hilang saat kalimat kembali tersebar.
  const bawahFoto =
    NADA.lapisanBawah *
    interpolate(f, [T.gelombang[0], T.gelombang[2] + 25, T.kembali, T.kembali + 35], [0, 1, 1, 0], klem);
  if (bawahFoto > 0) {
    ctx.globalAlpha = bawahFoto * redup;
    ctx.drawImage(m.nada, 0, 0);
  }

  const emas: { x: number; y: number; k: KataMozaik; g: number }[] = [];
  ctx.fillStyle = W.krem;
  L.fillStyle = "#FFFFFF";
  for (const k of m.kisi) {
    const p = kemajuan(k, f);
    const sebar = Math.max(0, 1 - p);
    const x = k.sx + (k.hx - k.sx) * p + Math.sin(putaran + k.fase) * 8 * sebar;
    const y = k.sy + (k.hy - k.sy) * p + Math.cos(putaran + k.fase) * 6 * sebar;
    if (x < kiri || x > kanan || y < atas || y > bawah) continue;
    const g = emasTitik(k, f);
    if (g > 0) {
      emas.push({ x, y, k, g });
      continue;
    }
    const pk = Math.max(0, Math.min(1, p));
    if (pk < 1) {
      ctx.globalAlpha = k.alfaSebar * (1 - pk) * redup;
      ctx.fillText(k.teks, x, y);
    }
    if (pk > 0) {
      L.globalAlpha = pk;
      L.fillText(k.teks, x, y);
    }
  }

  // Huruf yang mendarat diwarnai nada foto.
  L.globalAlpha = 1;
  L.globalCompositeOperation = "source-in";
  L.drawImage(m.nada, 0, 0);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = redup;
  ctx.drawImage(lapisan.c, 0, 0);
  ctx.setTransform(...tf);

  ctx.save();
  ctx.shadowColor = W.emas;
  ctx.shadowBlur = 8;
  ctx.fillStyle = W.emas;
  for (const e of emas) {
    ctx.globalAlpha = (0.3 * (1 - e.g) + e.g) * redup;
    ctx.fillText(e.k.teks, e.x, e.y);
  }
  ctx.restore();

  // Mekar, cahaya yang melayang naik, kilau saat kalimat puncak.
  TITIK.forEach((t, i) => {
    sinar(ctx, t.x, t.y, (f - t.tiba) / 18, i === 3 ? 80 : 60);
    const naikMulai = T.selesaiTitik;
    const naikAkhir = T.kalimat + 30;
    const alfaCahaya =
      interpolate(f, [t.tiba, t.tiba + 10], [0, 0.85], klem) * interpolate(f, [naikAkhir - 20, naikAkhir + 10], [1, 0], klem);
    for (let j = 5; j >= 0; j--) {
      const nj = interpolate(f - j * 3, [naikMulai, naikAkhir], [0, 1], { ...klem, easing: mulus });
      const jejak = j === 0 ? 1 : f > naikMulai ? 0.35 * (1 - j / 6) : 0;
      cahaya(ctx, t.x, t.y - 170 * nj, j === 0 ? 24 : 15, alfaCahaya * jejak);
    }
    sinar(ctx, t.x, t.y, (f - T.kilau) / 22, 100);
  });

  // Kata pahlawan di dahi, selalu di tempat yang sama (titik loop).
  ctx.save();
  ctx.globalAlpha = redup;
  ctx.fillStyle = W.emas;
  ctx.shadowColor = W.ungu;
  ctx.shadowBlur = 16;
  ctx.font = fontKata(Math.round(56 * denyutKetukan(f)) / 2);
  ctx.fillText(KATA_PAHLAWAN, DAHI.x, DAHI.y);
  ctx.restore();
};

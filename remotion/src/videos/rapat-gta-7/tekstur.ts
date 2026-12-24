// Tekstur prosedural untuk lingkungan yang lebih "nyata" (dari skill cartoon-3d-short: templates/diorama/tex.ts dan
// references/reports/look_gap.md): tidak ada permukaan besar yang polos. Setiap bahan punya variasi warna, kotoran di
// bagian bawah, sambungan gelap, dan bintik halus. Semua digambar sekali saat muat, memakai seed, jadi tiap render sama.
import * as THREE from "three";

// ---------------- acak ber-seed + noise ----------------
const hash = (x: number, y: number, s: number) => {
  let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const vnoise = (x: number, y: number, s = 0) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
/** noise bertingkat yang bisa diulang (tileable) dengan periode p sel */
const fbmT = (x: number, y: number, p: number, oct = 4, s = 0) => {
  let sum = 0, amp = 0.5, f = 1, n = 0;
  for (let i = 0; i < oct; i++) {
    const P = p * f, X = x * f, Y = y * f;
    // tileable: campur 4 sampel yang bergeser satu periode
    const ax = ((X % P) + P) % P, ay = ((Y % P) + P) % P, kx = ax / P, ky = ay / P;
    const v = vnoise(ax, ay, s + i * 17) * (1 - kx) * (1 - ky) + vnoise(ax - P, ay, s + i * 17) * kx * (1 - ky)
      + vnoise(ax, ay - P, s + i * 17) * (1 - kx) * ky + vnoise(ax - P, ay - P, s + i * 17) * kx * ky;
    sum += amp * v; n += amp; amp *= 0.5; f *= 2;
  }
  return sum / n;
};
const cl = (v: number) => Math.max(0, Math.min(255, v));
const rgb = (hex: string): [number, number, number] => { const c = new THREE.Color(hex); return [c.r * 255, c.g * 255, c.b * 255]; };

const lukis = (w: number, h: number, fn: (x: number, y: number) => [number, number, number]) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d")!, im = g.createImageData(w, h), d = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const [r, gg, b] = fn(x, y), i = 4 * (y * w + x);
    d[i] = cl(r); d[i + 1] = cl(gg); d[i + 2] = cl(b); d[i + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
  return t;
};

const cache = new Map<string, THREE.Texture>();
const sekali = (key: string, buat: () => THREE.Texture) => { if (!cache.has(key)) cache.set(key, buat()); return cache.get(key)!; };

/** tembok plester bercat: belang lembut, bintik halus. (kotoran bawah ditaruh sebagai pita terpisah, lihat dunia.ts) */
export const texTembok = (warna: string, seed = 1) => sekali(`tembok${warna}${seed}`, () => {
  const [r, g, b] = rgb(warna);
  return lukis(256, 256, (x, y) => {
    const n = fbmT(x / 32, y / 32, 8, 4, seed), bintik = hash(x, y, seed + 5) > 0.985 ? 0.93 : 1;
    const k = (0.94 + 0.1 * (n - 0.5) * 2 * 0.6) * bintik;
    return [r * k, g * k, b * k];
  });
});

/** kayu: papan-papan dengan serat, nada tiap papan beda, sambungan gelap, mata kayu */
export const texKayu = (warna: string, papan = 4, seed = 1) => sekali(`kayu${warna}${papan}${seed}`, () => {
  const [r, g, b] = rgb(warna), W = 256, H = 256;
  return lukis(W, H, (x, y) => {
    const p = Math.min(papan - 1, Math.floor((y / H) * papan)), py = (y / H) * papan - p, nada = 0.86 + hash(p, 0, seed) * 0.24;
    const serat = Math.sin((y * 0.9 + 6 * fbmT(x / 16 + p * 3, y / 4, 16, 3, seed)) * 1.7) * 0.5 + 0.5;
    let v = nada * (0.84 + 0.12 * serat + 0.1 * (fbmT(x / 20, y / 20, 13, 3, seed + 3) - 0.5));
    if (py < 0.04 || py > 0.96) v *= 0.45;
    if (fbmT(x / 7 + p * 5, y / 7, 37, 2, seed + 9) > 0.8) v *= 0.78;
    return [r * v, g * v, b * v];
  });
});

/** keramik lantai: tiap ubin nada sedikit beda, nat abu-abu, noda samar */
export const texKeramik = (warna: string, nat: string, ubin = 4, seed = 2) => sekali(`keramik${warna}${seed}`, () => {
  const [r, g, b] = rgb(warna), [nr, ng, nb] = rgb(nat), S = 256, U = S / ubin;
  return lukis(S, S, (x, y) => {
    const ix = Math.floor(x / U), iy = Math.floor(y / U), lx = x % U, ly = y % U;
    if (lx < 2 || ly < 2) return [nr, ng, nb];
    const nada = 0.95 + hash(ix, iy, seed) * 0.08, noda = 1 - 0.07 * Math.max(0, fbmT(x / 40, y / 40, 6.4, 4, seed + 7) - 0.55) * 4;
    const kilap = 1 + 0.03 * (1 - ly / U);
    const k = nada * noda * kilap;
    return [r * k, g * k, b * k];
  });
});

/** semen / beton (lantai warkop, teras): belang, noda tumpahan kopi, retak halus */
export const texSemen = (warna: string, seed = 3) => sekali(`semen${warna}${seed}`, () => {
  const [r, g, b] = rgb(warna);
  return lukis(256, 256, (x, y) => {
    const n = fbmT(x / 24, y / 24, 10.67, 5, seed), noda = fbmT(x / 50, y / 50, 5.12, 3, seed + 4);
    let k = 0.88 + 0.22 * (n - 0.5) * 1.6;
    if (noda > 0.62) k *= 0.86;                                     // tumpahan
    if (Math.abs(fbmT(x / 30, y / 30, 8.53, 3, seed + 11) - 0.5) < 0.006) k *= 0.7; // retak
    if (hash(x, y, seed) > 0.97) k *= 0.9;
    return [r * k, g * k * 0.99, b * k * 0.97];
  });
});

/** aspal: butiran kerikil gelap-terang */
export const texAspal = (warna: string, seed = 4) => sekali(`aspal${warna}${seed}`, () => {
  const [r, g, b] = rgb(warna);
  return lukis(256, 256, (x, y) => {
    const h = hash(x, y, seed), n = fbmT(x / 20, y / 20, 12.8, 4, seed);
    const k = (0.85 + 0.25 * n) * (h > 0.93 ? 1.35 : h < 0.05 ? 0.7 : 1);
    return [r * k, g * k, b * k];
  });
});

/** seng gelombang: garis terang-gelap berulang + karat */
export const texSeng = (seed = 5) => sekali(`seng${seed}`, () => lukis(256, 256, (x, y) => {
  const gel = 0.82 + 0.18 * Math.sin((x / 256) * Math.PI * 2 * 16), karat = fbmT(x / 30, y / 30, 8.53, 4, seed);
  const k = gel * (0.95 + 0.1 * fbmT(x / 10, y / 10, 25.6, 2, seed + 1));
  const kr = karat > 0.64 ? (karat - 0.64) * 3 : 0;
  return [190 * k * (1 - kr) + 150 * kr, 195 * k * (1 - kr) + 90 * kr, 200 * k * (1 - kr) + 50 * kr];
}));

/** kain (sofa): anyaman halus */
export const texKain = (warna: string, seed = 6) => sekali(`kain${warna}${seed}`, () => {
  const [r, g, b] = rgb(warna);
  return lukis(128, 128, (x, y) => {
    const anyam = ((x >> 1) + (y >> 1)) % 2 ? 1.04 : 0.96, n = fbmT(x / 16, y / 16, 8, 3, seed);
    const k = anyam * (0.92 + 0.16 * n);
    return [r * k, g * k, b * k];
  });
});

/** bayangan kontak lembut di bawah kaki tokoh: putih di luar (tak mengubah apa pun), gelap ungu-hangat di tengah */
export const texBlob = () => sekali("blob", () => {
  const S = 128;
  return lukis(S, S, (x, y) => {
    const dx = (x - S / 2) / (S / 2), dy = (y - S / 2) / (S / 2), d = Math.sqrt(dx * dx + dy * dy);
    const a = Math.pow(Math.max(0, 1 - d), 1.6) * 0.55;               // inti ~0,55 lebih gelap
    return [255 * (1 - a * 0.95), 255 * (1 - a), 255 * (1 - a * 0.85)];
  });
});

/** sorot cahaya jendela (aditif): gradasi lembut dari atas ke bawah, tepi memudar */
export const texSorot = () => sekali("sorot", () => lukis(64, 256, (x, y) => {
  const tepi = Math.sin((x / 63) * Math.PI), v = (1 - y / 255) * 0.9 + 0.1;
  const k = tepi * tepi * v * 255 * 0.5;
  return [k, k * 0.92, k * 0.75];
}));

/** salin tekstur dengan ulangan (repeat) sesuai ukuran permukaan dalam meter */
export const ulang = (t: THREE.Texture, rx: number, ry: number) => {
  const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(rx, ry); c.needsUpdate = true; return c;
};

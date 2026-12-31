// "Layar komputer" di langit + kembang api yang bisa MEMBEKU (ngelag).
// Semua bidang UI = kanvas -> tekstur, MeshBasicMaterial tanpa tone map (menyala, kena bloom). Digambar ulang hanya bila isinya berubah.
import * as THREE from "three";
import { GAYA, T } from "./gaya";
import { kanvas } from "./dunia";

const hash = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const seg = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const eo = (x: number) => 1 - Math.pow(1 - x, 3);
const io = (x: number) => x * x * (3 - 2 * x);
/** pegas pop 0 -> lewat 1 -> 1 */
const pop = (t: number, a: number, dur = 0.4) => { const k = seg(t, a, a + dur); return k <= 0 ? 0 : 1 + Math.sin(k * Math.PI) * 0.25 * (1 - k) + (eo(k) - 1); };

/** bidang UI dengan kanvas yang digambar ulang lewat fungsi `gambar(g, keadaan)` */
class Panel {
  mesh: THREE.Mesh; cv: HTMLCanvasElement; tex: THREE.CanvasTexture; kunci = "";
  constructor(parent: THREE.Object3D, public w: number, public h: number, px: number, private gambar: (g: CanvasRenderingContext2D, s: Record<string, number | string | boolean>) => void) {
    const k = kanvas(px, Math.round((px * h) / w), () => undefined);
    this.cv = k.cv; this.tex = k.t;
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, toneMapped: false, fog: false, depthWrite: false }));
    this.mesh.renderOrder = 5; parent.add(this.mesh);
  }
  set(s: Record<string, number | string | boolean>) {
    const kunci = JSON.stringify(s);
    if (kunci === this.kunci) return;
    this.kunci = kunci;
    const g = this.cv.getContext("2d")!;
    g.clearRect(0, 0, this.cv.width, this.cv.height);
    this.gambar(g, s); this.tex.needsUpdate = true;
  }
  get bahan() { return this.mesh.material as THREE.MeshBasicMaterial; }
}

const kotakBulat = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
};
const teks = (g: CanvasRenderingContext2D, s: string, x: number, y: number, ukuran: number, warna: string, berat = 800, rata: CanvasTextAlign = "center") => {
  g.font = `${berat} ${ukuran}px ${GAYA.font}`; g.textAlign = rata; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = ukuran * 0.16; g.strokeStyle = GAYA.dark; g.strokeText(s, x, y); g.fillStyle = warna; g.fillText(s, x, y);
};

// ---------------- kembang api ----------------
const PER = 64; // partikel per ledakan
type Ledakan = { c: THREE.Vector3; warna: [THREE.Color, THREE.Color]; r: number; luncur: number };
/** 8 ledakan yang membeku di awal (dan meluncur lagi di akhir), + 6 ledakan tambahan saat "Selamat Tahun Baru!" */
const BEKU: Ledakan[] = Array.from({ length: 8 }, (_, i) => ({
  c: new THREE.Vector3(-5.2 + i * 1.5 + (hash(i, 1) - 0.5) * 0.8, 6.8 + hash(i, 2) * 5.2, -15 - hash(i, 3) * 4),
  warna: [new THREE.Color(["#ffd23f", "#ff5a5a", "#5ad1ff", "#ff8af0", "#7dff8a", "#ffb03a", "#b18cff", "#ffffff"][i]), new THREE.Color(["#ff8a3a", "#ffd23f", "#ffffff", "#5221e6", "#ffd23f", "#ff5a5a", "#5ad1ff", "#ffd23f"][i])],
  r: 1.6 + hash(i, 4) * 0.9, luncur: hash(i, 5) * 0.25,
}));
const PESTA: Ledakan[] = Array.from({ length: 6 }, (_, i) => ({
  c: new THREE.Vector3(-4.6 + i * 1.9, 7.5 + hash(i, 7) * 4.5, -14 - hash(i, 8) * 3),
  warna: [new THREE.Color(["#ff5a36", "#ffd23f", "#5ad1ff", "#7dff8a", "#ff8af0", "#ffffff"][i]), new THREE.Color("#ffd23f")],
  r: 1.8 + hash(i, 9) * 0.8, luncur: 0.15 + i * 0.28,
}));
const TANAH = -1; // y asal roket (di balik atap rumah)

export class Langit {
  root = new THREE.Group();
  partikel: THREE.Points; pos: Float32Array; warna: Float32Array; ukuran: Float32Array;
  asap: THREE.Mesh[] = [];
  loading: THREE.Mesh;
  bar: Panel; kotak: Panel; tolak: Panel; tong: Panel; folder: Panel; tahun: Panel; gulung: Panel;
  /** posisi tombol "Utang" & "Jadwal begadang" di dunia (dipakai kamera & lompatan Cak Warkop) */
  tombolUtang = new THREE.Vector3(); tombolBegadang = new THREE.Vector3();
  posTong = new THREE.Vector3(3.6, 6.4, -13.4);

  constructor(parent: THREE.Object3D) {
    parent.add(this.root);
    const n = (BEKU.length + PESTA.length) * PER;
    this.pos = new Float32Array(n * 3); this.warna = new Float32Array(n * 3); this.ukuran = new Float32Array(n);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(this.warna, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(this.ukuran, 1));
    const titik = kanvas(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.35, "rgba(255,255,255,0.8)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
    const pm = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, vertexColors: true,
      uniforms: { peta: { value: titik.t }, skala: { value: 1920 * 0.5 } },
      vertexShader: "attribute float size; varying vec3 vC; uniform float skala; void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * skala / -mv.z; gl_Position = projectionMatrix * mv; }",
      fragmentShader: "uniform sampler2D peta; varying vec3 vC; void main(){ vec4 t = texture2D(peta, gl_PointCoord); if (t.a < 0.02) discard; gl_FragColor = vec4(vC * 2.2, t.a); }",
    });
    this.partikel = new THREE.Points(geo, pm); this.partikel.frustumCulled = false; this.partikel.renderOrder = 4; this.root.add(this.partikel);
    // asap tipis kembang api (diam saat beku, melayang saat lancar)
    const asapTex = kanvas(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(220,210,255,0.5)"); gr.addColorStop(1, "rgba(220,210,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
    for (let i = 0; i < BEKU.length; i++) {
      const a = new THREE.Mesh(new THREE.PlaneGeometry(4, 4), new THREE.MeshBasicMaterial({ map: asapTex.t, transparent: true, opacity: 0.18, depthWrite: false, toneMapped: false, fog: false }));
      a.position.copy(BEKU[i].c); this.root.add(a); this.asap.push(a);
    }
    // lingkaran loading (berputar, menyala)
    const ring = kanvas(256, 256, (g) => {
      g.lineCap = "round";
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.strokeStyle = `rgba(255,255,255,${0.15 + 0.85 * (i / 11)})`; g.lineWidth = 22;
        g.beginPath(); g.moveTo(128 + Math.cos(a) * 70, 128 + Math.sin(a) * 70); g.lineTo(128 + Math.cos(a) * 108, 128 + Math.sin(a) * 108); g.stroke(); }
    });
    this.loading = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({ map: ring.t, transparent: true, toneMapped: false, fog: false, depthWrite: false }));
    this.loading.position.set(0.3, 9.3, -13.8); this.loading.renderOrder = 6; this.root.add(this.loading);

    // bar unduhan
    this.bar = new Panel(this.root, 7, 1.75, 1024, (g, s) => {
      const W = g.canvas.width, H = g.canvas.height, gar = s.garis as number, isi = s.isi as number;
      // bingkai tergambar sendiri (garis berjalan keliling)
      const x0 = 40, y0 = 120, w = W - 80, h = 90, kel = 2 * (w + h);
      g.lineWidth = 12; g.strokeStyle = "#ffffff"; g.lineJoin = "round";
      g.setLineDash([kel * gar, kel]); kotakBulat(g, x0, y0, w, h, 45); g.stroke(); g.setLineDash([]);
      if (isi > 0) { g.save(); kotakBulat(g, x0 + 10, y0 + 10, w - 20, h - 20, 35); g.clip(); g.fillStyle = s.hijau ? "#9dffb6" : GAYA.hijauBar; g.fillRect(x0 + 10, y0 + 10, (w - 20) * isi, h - 20);
        g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(x0 + 10, y0 + 10, (w - 20) * isi, 18); g.restore(); }
      if (s.judul) teks(g, "Mengunduh 2027…", 60, 62, 64, "#ffffff", 800, "left");
      if (s.angka) teks(g, s.angka as string, W - 60, 62, 70, GAYA.accent, 800, "right");
    });
    this.bar.mesh.position.set(0, 10.6, -14);
    // kotak pesan "Penyimpanan penuh" + 3 tombol
    this.kotak = new Panel(this.root, 6.6, 4.4, 1024, (g, s) => {
      const W = g.canvas.width, H = g.canvas.height;
      g.fillStyle = "rgba(30,27,46,0.92)"; kotakBulat(g, 10, 10, W - 20, H - 20, 50); g.fill();
      g.lineWidth = 10; g.strokeStyle = "#ffffff"; g.stroke();
      g.fillStyle = GAYA.secondary; kotakBulat(g, 10, 10, W - 20, 96, 50); g.fill(); g.fillRect(10, 60, W - 20, 46);
      g.fillStyle = "#ffffff"; [0, 1, 2].forEach((i) => { g.beginPath(); g.arc(W - 70 - i * 56, 58, 16, 0, 7); g.fill(); });
      if (s.judul) teks(g, "Penyimpanan penuh.", W / 2, 190, 70, GAYA.accent);
      if (s.tanya) teks(g, "Hapus kenangan 2026?", W / 2, 285, 56, "#ffffff", 600);
      const tombol: [string, string][] = [["Utang", GAYA.primary], ["Jadwal begadang", "#3d8ad9"], ["Chat grup keluarga", "#2f9e5a"]];
      tombol.forEach(([nama, warna], i) => {
        if ((s.tombol as number) <= i) return;
        if (i === 1 && s.begadangLepas) { g.setLineDash([16, 12]); g.lineWidth = 6; g.strokeStyle = "rgba(255,255,255,0.5)"; kotakBulat(g, 90, 360 + i * 108, W - 180, 88, 40); g.stroke(); g.setLineDash([]); return; }
        const tekan = i === 0 && s.tekan;
        g.fillStyle = tekan ? "#ffffff" : warna; kotakBulat(g, 90, 360 + i * 108 + (tekan ? 6 : 0), W - 180, 88, 40); g.fill();
        g.lineWidth = 6; g.strokeStyle = GAYA.dark; g.stroke();
        teks(g, nama, W / 2, 404 + i * 108 + (tekan ? 6 : 0), 48, tekan ? GAYA.primary : "#ffffff");
      });
    });
    this.kotak.mesh.position.set(0, 7.6, -14);
    // pop-up merah "Utang tidak dapat dihapus."
    this.tolak = new Panel(this.root, 5.6, 1.6, 1024, (g) => {
      const W = g.canvas.width, H = g.canvas.height;
      g.fillStyle = "#d7262e"; kotakBulat(g, 10, 10, W - 20, H - 20, 40); g.fill(); g.lineWidth = 10; g.strokeStyle = "#ffffff"; g.stroke();
      g.fillStyle = "#ffffff"; g.beginPath(); g.arc(110, H / 2, 58, 0, 7); g.fill(); teks(g, "!", 110, H / 2 + 4, 90, "#d7262e");
      teks(g, "Utang tidak dapat dihapus.", W / 2 + 60, H / 2, 64, "#ffffff");
    });
    this.tolak.mesh.position.set(0, 8.0, -13.6);
    // tong sampah (tutup memantul)
    this.tong = new Panel(this.root, 1.6, 1.9, 256, (g, s) => {
      const W = g.canvas.width, H = g.canvas.height, buka = s.buka as number;
      g.fillStyle = "#e8eef5"; g.strokeStyle = GAYA.dark; g.lineWidth = 8;
      g.beginPath(); g.moveTo(50, 90); g.lineTo(W - 50, 90); g.lineTo(W - 64, H - 16); g.lineTo(64, H - 16); g.closePath(); g.fill(); g.stroke();
      for (const x of [95, 128, 161]) { g.beginPath(); g.moveTo(x, 115); g.lineTo(x, H - 40); g.stroke(); }
      g.save(); g.translate(40, 80); g.rotate(-0.6 * buka); kotakBulat(g, 0, -18, W - 80, 22, 8); g.fill(); g.stroke(); kotakBulat(g, (W - 80) / 2 - 22, -34, 44, 18, 6); g.fill(); g.stroke(); g.restore();
    });
    this.tong.mesh.position.copy(this.posTong);
    // folder "jadwal begadang"
    this.folder = new Panel(this.root, 1.5, 1.2, 256, (g) => {
      const W = g.canvas.width, H = g.canvas.height;
      g.fillStyle = "#f2b33d"; g.strokeStyle = GAYA.dark; g.lineWidth = 7;
      kotakBulat(g, 14, 30, 90, 40, 10); g.fill(); g.stroke(); kotakBulat(g, 14, 50, W - 28, H - 120, 14); g.fill(); g.stroke();
      teks(g, "jadwal", W / 2, H - 50, 32, "#ffffff"); teks(g, "begadang", W / 2, H - 18, 32, "#ffffff");
    });
    // tulisan 2027
    this.tahun = new Panel(this.root, 7, 2.8, 1024, (g) => {
      const W = g.canvas.width, H = g.canvas.height;
      g.shadowColor = "#ffd23f"; g.shadowBlur = 40; teks(g, "2027", W / 2, H / 2, 300, GAYA.accent); g.shadowBlur = 0; teks(g, "2027", W / 2, H / 2, 300, GAYA.accent);
    });
    this.tahun.mesh.position.set(0, 9.6, -14.5);
    // gulungan "Catatan Pembaruan 2027"
    this.gulung = new Panel(this.root, 5.2, 6.2, 768, (g, s) => {
      const W = g.canvas.width, H = g.canvas.height, n = s.baris as number;
      g.fillStyle = "#f6ead0"; g.fillRect(40, 40, W - 80, H - 80); g.lineWidth = 8; g.strokeStyle = "#8a6a3a"; g.strokeRect(40, 40, W - 80, H - 80);
      for (const y of [40, H - 40]) { g.fillStyle = "#c9a25e"; kotakBulat(g, 14, y - 30, W - 28, 60, 30); g.fill(); g.strokeStyle = "#6b4a22"; g.lineWidth = 6; g.stroke(); }
      g.fillStyle = GAYA.dark; g.font = `800 58px ${GAYA.font}`; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("Catatan Pembaruan", W / 2, 150); g.fillText("2027", W / 2, 218);
      g.fillStyle = "#8a6a3a"; g.fillRect(90, 262, W - 180, 6);
      const isi = ["• Kembang api", "  lebih lancar", "• Bug begadang", "  diperbaiki", "• Hari Senin", "  tetap ada."];
      g.textAlign = "left"; g.font = `600 50px ${GAYA.font}`;
      isi.forEach((b, i) => {
        if (n <= Math.floor(i / 2)) return;
        const y = 340 + i * 78 + Math.floor(i / 2) * 24;
        if (i >= 4 && s.sorot) { g.fillStyle = "rgba(255,210,63,0.95)"; g.fillRect(80, y - 38, W - 160, 76); }
        g.fillStyle = i >= 4 && s.sorot ? GAYA.dark : "#3a2a1e"; g.font = `${i >= 4 ? 800 : 600} 50px ${GAYA.font}`; g.fillText(b, 100, y);
      });
    });
    this.gulung.mesh.position.set(0, 8.4, -14);
  }

  /** bagian kotak pesan dalam koordinat dunia (tombol ke-i), dihitung dari tata letak kanvas */
  private titikTombol(i: number, out: THREE.Vector3) {
    const m = this.kotak.mesh, y = (404 + i * 108) / (1024 * 4.4 / 6.6); // fraksi tinggi kanvas
    out.set(m.position.x, m.position.y + (0.5 - y) * 4.4 * m.scale.y, m.position.z + 0.05);
    return out;
  }

  /** atur semua isi langit pada detik t (detik VO). Kembalikan tingkat "kilat" langit dari ledakan (0..1) */
  update(t: number, f: number, durasi: number): number {
    // ---------- kembang api ----------
    // keadaan beku: ledakan berhenti di 55 %; bergetar patah-patah tiap 2 frame (lag)
    const BEKU_E = 0.55, langkah = Math.floor(f / 2);
    const akhirMulai = T.sepuluh; // "Sepuluh…" di akhir: roket meluncur lagi lalu membeku tepat di frame terakhir
    let kilat = 0, idx = 0;
    const tulis = (L: Ledakan, li: number, e: number, alpha: number, jitter: number, roket: number) => {
      for (let j = 0; j < PER; j++, idx++) {
        const th = hash(j, li * 3 + 1) * Math.PI * 2, ph = Math.acos(2 * hash(j, li * 3 + 2) - 1), v = 0.75 + 0.25 * hash(j, li * 3 + 3);
        const dx = Math.sin(ph) * Math.cos(th), dy = Math.cos(ph), dz = Math.sin(ph) * Math.sin(th) * 0.5;
        let x: number, y: number, z: number;
        if (roket >= 0) { // roket naik: semua partikel berkumpul di kepala roket + ekor
          const ekor = (j / PER) * 0.6;
          x = L.c.x; y = THREE.MathUtils.lerp(TANAH, L.c.y, clamp01(roket - ekor * 0.4)); z = L.c.z;
        } else {
          const R = L.r * e * v;
          x = L.c.x + dx * R; y = L.c.y + dy * R - 0.9 * Math.max(0, e - 0.6) ** 2; z = L.c.z + dz * R;
          if (jitter > 0) { const k = hash(langkah, j + li * 97); x += (k - 0.5) * jitter; y += (hash(langkah + 3, j) - 0.5) * jitter; }
        }
        this.pos[idx * 3] = x; this.pos[idx * 3 + 1] = y; this.pos[idx * 3 + 2] = z;
        const c = j % 3 === 0 ? L.warna[1] : L.warna[0];
        const kerlip = 0.75 + 0.25 * Math.sin(f * 0.9 + j);
        this.warna[idx * 3] = c.r * alpha * kerlip; this.warna[idx * 3 + 1] = c.g * alpha * kerlip; this.warna[idx * 3 + 2] = c.b * alpha * kerlip;
        this.ukuran[idx] = alpha > 0.01 ? (roket >= 0 ? 0.28 * (1 - j / PER) : 0.32 + 0.14 * hash(j, li)) : 0;
      }
    };
    BEKU.forEach((L, li) => {
      if (t < T.selamat) { // beku sejak frame 0
        tulis(L, li, BEKU_E, 1, 0.08, -1);
      } else if (t < akhirMulai) { // meledak lancar lalu jatuh & pudar
        const k = t - T.selamat, e = BEKU_E + 1.05 * eo(clamp01(k / 1.4)), a = 1 - seg(k, 1.2, 3.2);
        kilat = Math.max(kilat, (1 - seg(k, 0, 1.6)) * 0.9);
        tulis(L, li, e, a, 0, -1);
      } else { // akhir video: meluncur lagi -> membeku persis seperti frame 0
        const t0 = akhirMulai + L.luncur * 0.6, tb = durasi - 0.55 + L.luncur * 0.15, tf = durasi - 0.06;
        if (t < t0) tulis(L, li, 0, 0, 0, -1);
        else if (t < tb) tulis(L, li, 0, 1, 0, seg(t, t0, tb));
        else tulis(L, li, BEKU_E * eo(seg(t, tb, tf)), 1, t >= tf ? 0.08 : 0, -1);
      }
    });
    PESTA.forEach((L, li) => {
      const t0 = T.selamat + L.luncur, tb = t0 + 0.5, k = t - tb;
      if (t < t0 || k > 3.4) tulis(L, li + 20, 0, 0, 0, -1);
      else if (t < tb) tulis(L, li + 20, 0, 1, 0, seg(t, t0, tb));
      else { kilat = Math.max(kilat, (1 - seg(k, 0, 1.0)) * 0.6); tulis(L, li + 20, 1.6 * eo(clamp01(k / 1.3)), 1 - seg(k, 1.4, 3.4), 0, -1); }
    });
    const g = this.partikel.geometry;
    (g.attributes.position as THREE.BufferAttribute).needsUpdate = true; (g.attributes.color as THREE.BufferAttribute).needsUpdate = true; (g.attributes.size as THREE.BufferAttribute).needsUpdate = true;
    this.asap.forEach((a, i) => {
      const lancar = t >= T.selamat && t < akhirMulai ? t - T.selamat : 0;
      a.position.set(BEKU[i].c.x + lancar * 0.25, BEKU[i].c.y + lancar * 0.15, BEKU[i].c.z);
      (a.material as THREE.MeshBasicMaterial).opacity = t < T.selamat ? 0.16 : t < akhirMulai ? 0.22 * (1 - seg(lancar, 2, 6)) : 0.16 * seg(t, durasi - 0.4, durasi - 0.06);
    });

    // ---------- lingkaran loading: ada di frame 0, hilang saat bar muncul; muncul lagi di akhir (loop) ----------
    const lAwal = 1 - seg(t, T.tulisan - 0.4, T.tulisan + 0.1), lAkhir = seg(t, durasi - 0.45, durasi - 0.12);
    const lo = Math.max(t < T.selamat ? lAwal : 0, lAkhir);
    this.loading.visible = lo > 0.01;
    (this.loading.material as THREE.MeshBasicMaterial).opacity = lo;
    this.loading.rotation.z = -Math.floor(f / 3) * (Math.PI / 6); // berputar patah-patah (12 langkah)

    // ---------- bar unduhan ----------
    const tBarMulai = T.tulisan - 0.3, tBarHilang = T.selamat;
    const isiBar = t < T.p99 ? 0.99 * eo(seg(t, T.unduh + 0.35, T.p99)) : t < T.p100 ? 0.99 + 0.004 * Math.sin(f * 1.7) : 1;
    this.bar.mesh.visible = t >= tBarMulai && t < tBarHilang + 0.6;
    if (this.bar.mesh.visible) {
      this.bar.set({ garis: Math.round(eo(seg(t, tBarMulai, tBarMulai + 1.4)) * 40) / 40, isi: Math.round(isiBar * 400) / 400, judul: t >= T.unduh, angka: t >= T.p100 ? "100%" : t >= T.p99 - 0.1 ? "99%" : t >= T.unduh + 0.35 ? `${Math.round(isiBar * 100)}%` : "", hijau: t >= T.p100 && t < T.p100 + 0.25 });
      const naik = io(seg(t, T.pesan - 0.2, T.pesan + 0.3)), turun = io(seg(t, T.p100 - 0.6, T.p100 - 0.1));
      const k = naik * (1 - turun);
      this.bar.mesh.position.set(0, 10.6 + 2.0 * k, -14);
      const s = 1 - 0.3 * k + 0.08 * Math.sin(Math.PI * seg(t, T.p100, T.p100 + 0.3));
      this.bar.mesh.scale.setScalar(s);
      this.bar.bahan.opacity = 1 - seg(t, tBarHilang, tBarHilang + 0.6);
    }
    // ---------- kotak pesan ----------
    const tKotakHilang = T.p100 - 0.2;
    this.kotak.mesh.visible = t >= T.pesan && t < tKotakHilang + 0.5;
    const lepasBegadang = T.hapusFile + 0.7;
    if (this.kotak.mesh.visible) {
      const tombol = t >= T.hapusKenangan + 1.05 ? 3 : t >= T.hapusKenangan + 0.7 ? 2 : t >= T.hapusKenangan + 0.35 ? 1 : 0;
      this.kotak.set({ judul: t >= T.penuh, tanya: t >= T.hapusKenangan, tombol, tekan: t >= T.ae && t < T.ae + 0.5, begadangLepas: t >= lepasBegadang });
      this.kotak.mesh.scale.setScalar(pop(t, T.pesan, 0.45) * (1 - io(seg(t, tKotakHilang, tKotakHilang + 0.5))));
      this.kotak.mesh.position.x = t >= T.ae && t < T.ae + 0.3 ? Math.sin(f * 3) * 0.06 : 0;
    }
    this.titikTombol(0, this.tombolUtang); this.titikTombol(1, this.tombolBegadang);
    // ---------- pop-up merah ----------
    const tTolak = T.ditolak - 0.05;
    this.tolak.mesh.visible = t >= tTolak && t < T.hapusFile + 0.3;
    if (this.tolak.mesh.visible) {
      this.tolak.set({});
      const gm = t < tTolak + 0.4 ? Math.sin(f * 2.5) * 0.08 * (1 - seg(t, tTolak, tTolak + 0.4)) : 0;
      this.tolak.mesh.scale.setScalar(pop(t, tTolak, 0.3) * (1 - io(seg(t, T.hapusFile, T.hapusFile + 0.3))));
      this.tolak.mesh.position.set(gm, 8.0, -13.6);
    }
    // ---------- tong sampah & folder ----------
    const tTong = T.hapusFile + 0.2;
    this.tong.mesh.visible = t >= tTong && t < tKotakHilang + 0.5;
    if (this.tong.mesh.visible) {
      const buka = t >= T.begadang - 0.5 && t < T.begadang + 0.5 ? Math.sin(Math.PI * seg(t, T.begadang - 0.5, T.begadang + 0.5)) : 0;
      this.tong.set({ buka: Math.round(buka * 10) / 10 });
      this.tong.mesh.scale.setScalar(pop(t, tTong, 0.35) * (1 - io(seg(t, tKotakHilang, tKotakHilang + 0.5))) * (1 + 0.12 * Math.sin(Math.PI * seg(t, T.begadang, T.begadang + 0.3))));
    }
    this.folder.mesh.visible = t >= lepasBegadang && t < T.begadang + 0.05;
    if (this.folder.mesh.visible) {
      this.folder.set({});
      const k = io(seg(t, lepasBegadang, T.begadang)), dari = this.tombolBegadang, ke = this.posTong.clone().add(new THREE.Vector3(0, 0.2, 0.1));
      this.folder.mesh.position.set(THREE.MathUtils.lerp(dari.x, ke.x, k), THREE.MathUtils.lerp(dari.y, ke.y, k) + Math.sin(Math.PI * k) * 1.2, THREE.MathUtils.lerp(dari.z + 0.2, ke.z, k));
      this.folder.mesh.scale.setScalar(1 - 0.55 * seg(t, T.begadang - 0.25, T.begadang));
      this.folder.mesh.rotation.z = Math.sin(f * 0.4) * 0.15 * (1 - k);
    }
    // ---------- 2027 ----------
    this.tahun.mesh.visible = t >= T.selamat && t < T.catatan - 0.2;
    if (this.tahun.mesh.visible) { this.tahun.set({}); this.tahun.mesh.scale.setScalar(pop(t, T.selamat + 0.1, 0.5) * (1 - io(seg(t, T.catatan - 0.8, T.catatan - 0.2)))); }
    // ---------- gulungan catatan pembaruan ----------
    const tGul = T.catatan - 0.5, tGulHilang = T.yaWis + 0.2;
    this.gulung.mesh.visible = t >= tGul && t < tGulHilang + 0.8;
    if (this.gulung.mesh.visible) {
      const n = t >= T.perbaikan + 1.25 ? 3 : t >= T.perbaikan + 0.65 ? 2 : t >= T.perbaikan + 0.05 ? 1 : 0;
      this.gulung.set({ baris: n, sorot: t >= T.senin });
      const turun = eo(seg(t, tGul, tGul + 0.6)), buka = eo(seg(t, tGul + 0.35, tGul + 1.0)), tutup = io(seg(t, tGulHilang, tGulHilang + 0.8));
      const kena = Math.sin(Math.PI * seg(t, T.iku + 0.25, T.iku + 0.6)) * 0.12;
      this.gulung.mesh.position.set(Math.sin(f * 2) * kena, THREE.MathUtils.lerp(14, 8.4, turun) + 3 * tutup, -14);
      this.gulung.mesh.scale.set(1, Math.max(0.04, buka * (1 - tutup)), 1);
      this.gulung.mesh.rotation.z = kena * 0.5;
    }
    return kilat;
  }
}

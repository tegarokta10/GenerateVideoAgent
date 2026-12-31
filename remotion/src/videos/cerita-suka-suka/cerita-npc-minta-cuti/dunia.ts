// Dunia 3D "NPC Minta Cuti": Set 1 kamar malam (meja lesehan + laptop) di x = 0, Set 2 dunia game piksel di x = 20.
// Meja = panggung tokoh kecil (Monster Meow ±25 cm, peluru ±8 cm). Kamera dari +z menghadap -z. Ukuran dalam meter.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { GAYA } from "./gaya";
import { texKain, texKayu, texKeramik, texTembok, ulang } from "./tekstur";

export const X_GAME = 20;
/** permukaan meja (y) dan titik-titik penting di meja */
export const MEJA_Y = 0.4;
export const LAPTOP: [number, number, number] = [0.22, MEJA_Y, 0.02]; // depan-kanan, layar menghadap penonton; aku duduk di belakang meja

const mat = (c: string, rough = 0.85, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: 0, ...extra });
export const kotak = (p: THREE.Object3D, w: number, h: number, d: number, c: string | THREE.Material, x: number, y: number, z: number, ry = 0) => {
  const rad = Math.min(0.03, Math.min(w, h, d) * 0.3);
  const geo = rad >= 0.003 ? new RoundedBoxGeometry(w, h, d, 2, rad) : new THREE.BoxGeometry(w, h, d);
  const m = new THREE.Mesh(geo, typeof c === "string" ? mat(c) : c);
  m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true; p.add(m); return m;
};
const tabung = (p: THREE.Object3D, r: number, h: number, c: string | THREE.Material, x: number, y: number, z: number, seg = 16) => {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), typeof c === "string" ? mat(c) : c);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; p.add(m); return m;
};
const bahan = (t: THREE.Texture, rx: number, ry: number, rough = 0.85, extra: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ map: ulang(t, rx, ry), roughness: rough, metalness: 0, ...extra });
export const kanvas = (w: number, h: number, gambar: (g: CanvasRenderingContext2D) => void) => {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; gambar(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { cv, t };
};
const hash = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const teksKanvas = (g: CanvasRenderingContext2D, s: string, x: number, y: number, uk: number, warna: string, font = GAYA.font, berat = 800) => {
  g.font = `${berat} ${uk}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = warna; g.fillText(s, x, y);
};

export class Dunia {
  root = new THREE.Group();
  bulan = new THREE.DirectionalLight("#9fb4ff", 0.8);
  hemi = new THREE.HemisphereLight("#4a5aa8", "#8a5a3a", 0.5);
  amb = new THREE.AmbientLight("#8090ff", 0.06);
  isi = new THREE.DirectionalLight("#ffe2c0", 0.3);
  lampuMeja = new THREE.PointLight("#ffb45a", 2.2, 4, 1.8);
  cahayaLayar = new THREE.PointLight("#7b8cff", 1.0, 2.5, 1.6);
  cahayaGame = new THREE.PointLight("#5ad1ff", 3, 10, 1.4);
  kabut = new THREE.Fog("#0e1440", 6, 25);
  envKuat = 0.15;
  // laptop
  engsel!: THREE.Group; layar!: { cv: HTMLCanvasElement; t: THREE.CanvasTexture; m: THREE.Mesh; kunci: string };
  // benda gag
  koper!: THREE.Group; surat!: THREE.Mesh; pool!: THREE.Group; kartuXP!: THREE.Group; gantungan!: THREE.Group;
  dompet!: THREE.Group; amplop!: THREE.Group; ngengat!: THREE.Mesh; kardus!: THREE.Group; bus!: THREE.Group; roda: THREE.Mesh[] = []; termos!: THREE.Mesh;
  kabelBus!: THREE.Mesh; uap: THREE.Mesh[] = []; debu!: THREE.InstancedMesh; bintangGame!: THREE.InstancedMesh; hias: THREE.Mesh[] = [];

  constructor(mutu: "studio" | "render" = "studio") {
    const peta = mutu === "render" ? 2048 : 1024;
    this.bulan.castShadow = true; this.bulan.shadow.mapSize.set(peta, peta); this.bulan.shadow.bias = -0.0004; this.bulan.shadow.normalBias = 0.02;
    const sc = this.bulan.shadow.camera; sc.left = -3; sc.right = 3; sc.top = 3; sc.bottom = -3; sc.near = 0.5; sc.far = 20;
    this.bulan.position.set(-2.5, 4, -3); this.bulan.target.position.set(0, 0.4, 0);
    this.isi.position.set(0.3, 1.4, 5); this.isi.target.position.set(0, 0.5, 0);
    this.lampuMeja.position.set(-0.62, 0.78, -0.2); this.lampuMeja.castShadow = true; this.lampuMeja.shadow.mapSize.set(512, 512); this.lampuMeja.shadow.bias = -0.002;
    this.cahayaGame.position.set(X_GAME, 2.5, 1.5);
    this.root.add(this.bulan, this.bulan.target, this.hemi, this.amb, this.isi, this.isi.target, this.lampuMeja, this.cahayaLayar, this.cahayaGame);
    this.bangunKamar(); this.bangunLaptop(); this.bangunProp(); this.bangunGame();
  }

  // ---------------- kamar ----------------
  bangunKamar() {
    const k = this.root;
    const lantai = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), bahan(texKeramik(GAYA.lantai, "#a99880", 4, 3), 4, 4, 0.5));
    lantai.rotation.x = -Math.PI / 2; lantai.receiveShadow = true; k.add(lantai);
    const tembok = bahan(texTembok(GAYA.dinding, 4), 2.5, 1.2, 0.95);
    kotak(k, 5, 2.8, 0.12, tembok, 0, 1.4, -0.75);                       // dinding belakang (dengan jendela)
    kotak(k, 0.12, 2.8, 4, tembok, -2.2, 1.4, 1.2);                      // dinding kiri
    kotak(k, 5, 0.1, 0.03, "#b9ab92", 0, 0.05, -0.68);                   // plint
    // jendela malam (bulan biru di luar)
    const luar = kanvas(256, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#0b1238"); gr.addColorStop(1, "#3a2a6a"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
      g.fillStyle = "#fff4d6"; g.beginPath(); g.arc(170, 70, 26, 0, 7); g.fill(); g.fillStyle = "#ffffff"; for (let i = 0; i < 40; i++) g.fillRect(hash(i, 1) * 256, hash(i, 2) * 180, 2, 2);
      g.fillStyle = "#1a1630"; for (let i = 0; i < 6; i++) g.fillRect(i * 44, 200 - hash(i, 3) * 40, 40, 80); });
    const jendela = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.8), new THREE.MeshBasicMaterial({ map: luar.t, toneMapped: false, fog: false }));
    jendela.position.set(0.9, 1.45, -0.68); k.add(jendela);
    for (const [w, h, x, y] of [[1.08, 0.05, 0.9, 1.85], [1.08, 0.05, 0.9, 1.05], [0.05, 0.85, 0.36, 1.45], [0.05, 0.85, 1.44, 1.45], [0.03, 0.8, 0.9, 1.45]]) kotak(k, w, h, 0.05, "#f4efe4", x, y, -0.66);
    const tirai = kotak(k, 0.3, 0.95, 0.03, bahan(texKain("#5b6cd1", 2), 1, 2, 1), 0.26, 1.45, -0.62); tirai.rotation.z = 0.02;
    // meja lesehan kayu
    const kayu = bahan(texKayu(GAYA.kayu, 6, 3), 1, 1, 0.6);
    kotak(k, 1.7, 0.05, 0.7, kayu, 0, MEJA_Y - 0.025, 0);
    for (const [x, z] of [[-0.78, -0.3], [0.78, -0.3], [-0.78, 0.3], [0.78, 0.3]]) kotak(k, 0.06, MEJA_Y - 0.05, 0.06, "#7a4f2a", x, (MEJA_Y - 0.05) / 2, z);
    // karpet + bantal duduk
    const karpet = kotak(k, 2.6, 0.015, 1.8, bahan(texKain("#8c3b4a", 5), 3, 2, 1), 0, 0.008, 0.4); karpet.castShadow = false;
    kotak(k, 0.45, 0.08, 0.45, bahan(texKain("#e8c45a", 7), 1, 1, 1), -0.2, 0.05, -0.55);
    // lampu meja (praktis hangat #1)
    tabung(k, 0.06, 0.02, "#3a2a1e", -0.62, MEJA_Y + 0.01, -0.2, 12); tabung(k, 0.01, 0.32, "#3a2a1e", -0.62, MEJA_Y + 0.17, -0.2, 6);
    const kap = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.11, 16, 1, true), mat("#f3d9a8", 0.9, { side: THREE.DoubleSide, emissive: "#ffb45a", emissiveIntensity: 0.4 }));
    kap.position.set(-0.62, MEJA_Y + 0.37, -0.2); k.add(kap);
    const bh = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), new THREE.MeshStandardMaterial({ color: "#fff1c0", emissive: "#ffc36a", emissiveIntensity: 3 })); bh.position.set(-0.62, MEJA_Y + 0.34, -0.2); k.add(bh);
    // gelas kopi + uap, toples, kaktus, kertas, buku
    tabung(k, 0.035, 0.09, mat("#f4f1e6", 0.4), 0.68, MEJA_Y + 0.045, -0.02, 14); tabung(k, 0.03, 0.005, "#3b2416", 0.68, MEJA_Y + 0.088, -0.02, 12);
    for (let i = 0; i < 3; i++) { const u = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.4 })); u.position.set(0.68, MEJA_Y + 0.12, -0.02); k.add(u); this.uap.push(u); }
    tabung(k, 0.045, 0.1, mat("#e8f2f4", 0.1, { transparent: true, opacity: 0.5 }), 0.72, MEJA_Y + 0.05, -0.22, 12); tabung(k, 0.04, 0.05, "#d9962f", 0.72, MEJA_Y + 0.03, -0.22, 10);
    tabung(k, 0.035, 0.05, "#b5603a", -0.38, MEJA_Y + 0.025, -0.25, 10);
    const kaktus = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.05, 4, 8), mat("#4caf50", 0.8)); kaktus.position.set(-0.38, MEJA_Y + 0.09, -0.25); kaktus.castShadow = true; k.add(kaktus);
    for (let i = 0; i < 3; i++) kotak(k, 0.21, 0.004, 0.29, "#fbfaf5", -0.32 + i * 0.01, MEJA_Y + 0.003 + i * 0.004, 0.16, 0.1 * i - 0.1);
    ["#c0353a", "#2f5f6a", "#e8c45a"].forEach((c, i) => kotak(k, 0.18, 0.03, 0.24, c, 0.62, MEJA_Y + 0.015 + i * 0.03, -0.05, 0.08 * i));
    // rak dinding + buku + lampu hias tumbler (bloom)
    kotak(k, 1.0, 0.03, 0.18, kayu, -0.95, 1.55, -0.62);
    ["#c0353a", "#3d6e8c", "#e8c45a", "#5b4a8a", "#2f9e5a", "#d9962f", "#e86e78"].forEach((c, i) => kotak(k, 0.05, 0.2 + (i % 3) * 0.03, 0.14, c, -1.38 + i * 0.065, 1.67 + (i % 3) * 0.015, -0.62, (i % 2) * 0.06));
    const kabelHias = tabung(k, 0.003, 1.2, "#1a1a1a", -0.95, 1.85, -0.66, 4); kabelHias.rotation.z = Math.PI / 2; kabelHias.castShadow = false;
    for (let i = 0; i < 12; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshStandardMaterial({ color: "#fff1c0", emissive: ["#ffc36a", "#ff8a5a", "#ffe08a"][i % 3], emissiveIntensity: 2.4 }));
      b.position.set(-1.5 + i * 0.1, 1.84 - 0.04 * Math.sin((i / 11) * Math.PI), -0.65); k.add(b); b.userData.i = i; this.hias.push(b); }
    // jam dinding, poster tanpa merek, stopkontak + kabel, kardus bekas, sandal, pot
    const jam = tabung(k, 0.12, 0.025, "#fdfaf2", -0.2, 2.05, -0.68, 24); jam.rotation.x = Math.PI / 2;
    kotak(k, 0.01, 0.08, 0.005, "#222", -0.2, 2.08, -0.66); kotak(k, 0.06, 0.01, 0.005, "#222", -0.17, 2.05, -0.66);
    const poster = kanvas(256, 360, (g) => { g.fillStyle = "#22393D"; g.fillRect(0, 0, 256, 360); g.fillStyle = GAYA.peluru; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(40 + hash(i, 4) * 180, 60 + hash(i, 5) * 240, 10 + hash(i, 6) * 14, 0, 7); g.fill(); }
      teksKanvas(g, "LEVEL UP", 128, 320, 38, "#fff8ec", GAYA.piksel, 400); });
    const pm = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.63), new THREE.MeshStandardMaterial({ map: poster.t, roughness: 0.9 })); pm.position.set(-1.0, 1.0, -0.68); k.add(pm);
    kotak(k, 0.07, 0.09, 0.02, "#f4f1e6", 0.62, 0.3, -0.68);
    kotak(k, 0.45, 0.32, 0.35, "#b98a5a", -1.6, 0.16, 0.05, 0.12); kotak(k, 0.35, 0.22, 0.3, "#c79a68", -1.6, 0.43, 0.05, -0.1);
    kotak(k, 0.1, 0.02, 0.22, "#3d6ec9", 1.2, 0.01, 0.9, 0.4); kotak(k, 0.1, 0.02, 0.22, "#3d6ec9", 1.33, 0.01, 0.95, 0.1);
    tabung(k, 0.13, 0.28, "#b5603a", 1.55, 0.14, -0.45, 12); const dp = new THREE.Mesh(new THREE.IcosahedronGeometry(0.25, 1), mat("#3f8f48", 0.9)); dp.position.set(1.55, 0.5, -0.45); dp.scale.y = 1.3; dp.castShadow = true; k.add(dp);
    // debu halus di sorot lampu meja
    this.debu = new THREE.InstancedMesh(new THREE.SphereGeometry(0.003, 5, 4), new THREE.MeshBasicMaterial({ color: "#fff2d0", transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending }), 60);
    this.debu.frustumCulled = false; k.add(this.debu);
  }

  // ---------------- laptop polos tanpa logo ----------------
  bangunLaptop() {
    const lp = new THREE.Group(); lp.position.set(...LAPTOP); this.root.add(lp);
    kotak(lp, 0.36, 0.018, 0.25, mat("#b9bec6", 0.35, { metalness: 0.5 }), 0, 0.009, 0);
    kotak(lp, 0.31, 0.003, 0.11, "#2a2c31", 0, 0.019, -0.03);           // keyboard
    kotak(lp, 0.1, 0.002, 0.06, "#a3a8b0", 0, 0.019, 0.08);             // touchpad
    this.engsel = new THREE.Group(); this.engsel.position.set(0, 0.018, -0.12); lp.add(this.engsel);
    const tutup = kotak(this.engsel, 0.36, 0.24, 0.012, mat("#b9bec6", 0.35, { metalness: 0.5 }), 0, 0.12, -0.006); void tutup;
    const k = kanvas(720, 480, () => undefined);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.33, 0.22), new THREE.MeshBasicMaterial({ map: k.t, toneMapped: false }));
    m.position.set(0, 0.12, 0.001); this.engsel.add(m);
    this.layar = { cv: k.cv, t: k.t, m, kunci: "" };
    this.cahayaLayar.position.set(LAPTOP[0], LAPTOP[1] + 0.2, LAPTOP[2] + 0.1);
    // kabel charger dari laptop melingkar di meja ke stopkontak (jalur bus nyangkut)
    const kurva = new THREE.CatmullRomCurve3([[0.26, 0.005, -0.12], [0.36, 0.005, 0.05], [0.25, 0.005, 0.22], [0.0, 0.005, 0.25], [-0.2, 0.005, 0.2], [-0.45, 0.005, 0.24], [-0.85, -0.05, 0.3], [-0.85, -0.38, 0.3]].map(([x, y, z]) => new THREE.Vector3(x + LAPTOP[0] - 0.08, y + MEJA_Y, z)));
    this.kabelBus = new THREE.Mesh(new THREE.TubeGeometry(kurva, 80, 0.005, 6), mat(GAYA.kabel, 0.6)); this.kabelBus.castShadow = true; this.root.add(this.kabelBus);
  }

  /** gambar layar laptop: "game" (gameplay), "cuti" (stiker LAGI CUTI), "notif" (NPC kembali tahun depan), "mati" */
  setLayar(mode: "mati" | "cuti" | "notif" | "game", f: number) {
    const kunci = mode === "game" ? `game${Math.floor(f / 3)}` : mode;
    if (kunci === this.layar.kunci) return; this.layar.kunci = kunci;
    const g = this.layar.cv.getContext("2d")!, W = 720, H = 480;
    g.fillStyle = mode === "mati" ? "#05060a" : GAYA.game; g.fillRect(0, 0, W, H);
    if (mode === "mati") { this.layar.t.needsUpdate = true; return; }
    // petak lantai game
    g.strokeStyle = "rgba(255,255,255,0.06)"; g.lineWidth = 2; for (let x = 0; x < W; x += 48) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y < H; y += 48) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.fillStyle = GAYA.hp; g.fillRect(24, 24, 160, 18); g.fillStyle = "#ffffff"; g.font = `400 16px ${GAYA.piksel}`; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText("HP", 192, 34);
    if (mode === "game") { for (let i = 0; i < 5; i++) { g.fillStyle = "#0d0d0f"; g.beginPath(); g.arc(120 + i * 120 + Math.sin(f * 0.1 + i) * 20, 300 + Math.cos(f * 0.08 + i) * 40, 22, 0, 7); g.fill(); } }
    if (mode === "cuti") {
      g.save(); g.translate(W / 2, H / 2 - 10); g.rotate(-0.08);
      g.fillStyle = "#fff8ec"; g.beginPath(); g.roundRect(-250, -90, 500, 180, 26); g.fill(); g.lineWidth = 8; g.strokeStyle = GAYA.dark; g.stroke();
      teksKanvas(g, "LAGI CUTI", 0, -18, 52, GAYA.primary, GAYA.piksel, 400); teksKanvas(g, "🏖️", 0, 52, 56, "#000", GAYA.font, 400); g.restore();
      g.fillStyle = "#b5763a"; g.fillRect(W - 230, H - 96, 200, 70); g.lineWidth = 4; g.strokeStyle = GAYA.dark; g.strokeRect(W - 230, H - 96, 200, 70);
      teksKanvas(g, "Tutup s/d", W - 130, H - 72, 18, "#fff8ec", GAYA.font, 800); teksKanvas(g, "tahun depan", W - 130, H - 46, 18, "#fff8ec", GAYA.font, 800);
    }
    if (mode === "notif") {
      g.fillStyle = "rgba(30,27,46,0.92)"; g.beginPath(); g.roundRect(60, 120, W - 120, 220, 28); g.fill(); g.lineWidth = 6; g.strokeStyle = GAYA.accent; g.stroke();
      teksKanvas(g, "🔔 NOTIFIKASI", W / 2, 170, 22, GAYA.accent, GAYA.piksel, 400);
      teksKanvas(g, "NPC kembali", W / 2, 235, 30, "#ffffff", GAYA.piksel, 400); teksKanvas(g, "tahun depan.", W / 2, 290, 30, "#ffffff", GAYA.piksel, 400);
      // stiker masih menempel kecil di pojok
      g.save(); g.translate(110, 420); g.rotate(-0.1); g.fillStyle = "#fff8ec"; g.fillRect(-80, -26, 160, 52); teksKanvas(g, "LAGI CUTI", 0, 0, 16, GAYA.primary, GAYA.piksel, 400); g.restore();
    }
    this.layar.t.needsUpdate = true;
  }

  // ---------------- benda gag ----------------
  bangunProp() {
    const r = this.root;
    // koper merah-oranye beroda (milik Monster Meow)
    this.koper = new THREE.Group(); r.add(this.koper);
    kotak(this.koper, 0.09, 0.11, 0.04, GAYA.primary, 0, 0.065, 0); kotak(this.koper, 0.03, 0.03, 0.01, "#2d2d33", 0, 0.13, 0);
    for (const x of [-0.03, 0.03]) tabung(this.koper, 0.008, 0.006, "#1d1d22", x, 0.008, 0, 8).rotation.x = Math.PI / 2;
    // surat permohonan cuti
    const s = kanvas(256, 180, (g) => { g.fillStyle = "#fbfaf5"; g.fillRect(0, 0, 256, 180); teksKanvas(g, "PERMOHONAN", 128, 46, 30, GAYA.dark); teksKanvas(g, "CUTI", 128, 90, 40, GAYA.primary);
      g.fillStyle = "#c8c2b4"; for (let i = 0; i < 3; i++) g.fillRect(30, 120 + i * 16, 196 - i * 40, 6); });
    this.surat = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.07), new THREE.MeshStandardMaterial({ map: s.t, roughness: 0.9, side: THREE.DoubleSide, emissive: "#ffffff", emissiveMap: s.t, emissiveIntensity: 0.25 }));
    this.surat.rotation.x = -Math.PI / 2 + 0.25; this.surat.castShadow = true; r.add(this.surat);
    // kotak "POOL" bergaya kolam renang
    this.pool = new THREE.Group(); r.add(this.pool);
    const keramikPool = bahan(texKeramik("#e9f4f8", "#9ac6d6", 6, 9), 1, 1, 0.3);
    kotak(this.pool, 0.22, 0.05, 0.14, keramikPool, 0, 0.025, 0);
    const air = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.11), new THREE.MeshStandardMaterial({ color: "#3aa8e0", roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.85, emissive: "#1a6aa0", emissiveIntensity: 0.4 }));
    air.rotation.x = -Math.PI / 2; air.position.y = 0.046; this.pool.add(air); this.pool.userData.air = air;
    for (const x of [0.085, 0.1]) { const t = tabung(this.pool, 0.002, 0.07, "#d8d8dc", x, 0.06, 0.07, 6); t.rotation.x = 0.3; }
    const pl = kanvas(256, 80, (g) => { g.fillStyle = "#fff8ec"; g.fillRect(0, 0, 256, 80); teksKanvas(g, "POOL", 128, 42, 50, "#1a6aa0", GAYA.piksel, 400); });
    const plm = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.031), new THREE.MeshStandardMaterial({ map: pl.t, roughness: 0.8, emissive: "#ffffff", emissiveMap: pl.t, emissiveIntensity: 0.3 }));
    plm.position.set(0, 0.025, 0.071); this.pool.add(plm);
    // kartu XP x2 (dua belahan, retak di "dobel")
    this.kartuXP = new THREE.Group(); r.add(this.kartuXP);
    const xp = kanvas(256, 160, (g) => { const gr = g.createLinearGradient(0, 0, 256, 160); gr.addColorStop(0, "#ffd23f"); gr.addColorStop(1, "#ff8a3a"); g.fillStyle = gr; g.fillRect(0, 0, 256, 160);
      g.lineWidth = 8; g.strokeStyle = GAYA.dark; g.strokeRect(4, 4, 248, 152); teksKanvas(g, "XP ×2", 128, 84, 60, GAYA.dark, GAYA.piksel, 400); });
    for (const sisi of [-1, 1]) { const geo = new THREE.PlaneGeometry(0.06, 0.075); geo.translate(sisi * 0.03, 0, 0);
      const uv = geo.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setX(i, sisi < 0 ? uv.getX(i) * 0.5 : 0.5 + uv.getX(i) * 0.5);
      const h = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: xp.t, roughness: 0.5, side: THREE.DoubleSide, emissive: "#ffffff", emissiveMap: xp.t, emissiveIntensity: 0.35 })); h.castShadow = true; this.kartuXP.add(h); }
    // gantungan baju + skin peluru berkilau
    this.gantungan = new THREE.Group(); r.add(this.gantungan);
    const kait = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.002, 6, 12, Math.PI * 1.4), mat("#c9ccd2", 0.3, { metalness: 0.7 })); kait.position.y = 0.11; this.gantungan.add(kait);
    const bahu = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 0.12, 6), mat("#c9ccd2", 0.3, { metalness: 0.7 })); bahu.rotation.z = Math.PI / 2; bahu.position.y = 0.09; this.gantungan.add(bahu);
    const bentuk = new THREE.Shape(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? 0.017 : 0.036, a = -Math.PI / 2 + (i * Math.PI) / 5; const x = Math.cos(a) * rr, y = -Math.sin(a) * rr; i ? bentuk.lineTo(x, y) : bentuk.moveTo(x, y); }
    const skin = new THREE.Mesh(new THREE.ShapeGeometry(bentuk), new THREE.MeshStandardMaterial({ color: "#d8f4ff", emissive: "#7fdcff", emissiveIntensity: 1.6, metalness: 0.6, roughness: 0.2, side: THREE.DoubleSide }));
    skin.position.y = 0.05; this.gantungan.add(skin);
    // dompet (dua belahan) + ngengat
    this.dompet = new THREE.Group(); r.add(this.dompet);
    const kulit = mat("#5a3a22", 0.7);
    const bawahD = kotak(this.dompet, 0.1, 0.008, 0.07, kulit, 0, 0.004, 0); void bawahD;
    const atasD = new THREE.Group(); atasD.position.set(0, 0.008, -0.035); this.dompet.add(atasD); kotak(atasD, 0.1, 0.008, 0.07, kulit, 0, 0.004, 0.035); this.dompet.userData.atas = atasD;
    const ng = kanvas(64, 64, (g) => { g.fillStyle = "#d9c9a8"; g.beginPath(); g.ellipse(18, 30, 14, 20, -0.4, 0, 7); g.ellipse(46, 30, 14, 20, 0.4, 0, 7); g.fill(); g.fillStyle = "#6b5a48"; g.fillRect(29, 18, 6, 28); });
    this.ngengat = new THREE.Mesh(new THREE.PlaneGeometry(0.035, 0.035), new THREE.MeshStandardMaterial({ map: ng.t, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, emissive: "#ffffff", emissiveMap: ng.t, emissiveIntensity: 0.4 }));
    r.add(this.ngengat);
    // kardus kepala kucing (mata spidol), dipakai aku
    this.kardus = new THREE.Group(); r.add(this.kardus);
    const muka = kanvas(256, 256, (g) => { g.fillStyle = "#c79a68"; g.fillRect(0, 0, 256, 256); g.strokeStyle = "#8a6a44"; g.lineWidth = 6; g.strokeRect(6, 6, 244, 244);
      g.strokeStyle = GAYA.dark; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.arc(82, 110, 26, 0, 7); g.moveTo(200, 110); g.arc(174, 110, 26, 0, 7); g.stroke();
      g.fillStyle = GAYA.dark; g.beginPath(); g.arc(88, 114, 9, 0, 7); g.arc(180, 114, 9, 0, 7); g.fill(); g.beginPath(); g.moveTo(108, 170); g.quadraticCurveTo(128, 190, 148, 170); g.stroke(); });
    const kotakK = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.3, 0.3, 2, 0.01), [mat("#b98a5a"), mat("#b98a5a"), mat("#c79a68"), mat("#b98a5a"), new THREE.MeshStandardMaterial({ map: muka.t, roughness: 0.9, emissive: "#ffffff", emissiveMap: muka.t, emissiveIntensity: 0.2 }), mat("#b98a5a")]);
    kotakK.castShadow = true; kotakK.position.y = 0.15; this.kardus.add(kotakK);
    for (const sisi of [-1, 1]) { const tl = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.1, 4), mat("#b98a5a")); tl.position.set(sisi * 0.11, 0.34, 0); tl.rotation.y = Math.PI / 4; tl.castShadow = true; this.kardus.add(tl); }
    // bus piksel mudik (kotak-kotak)
    this.bus = new THREE.Group(); r.add(this.bus);
    kotak(this.bus, 0.3, 0.1, 0.11, "#2f9e5a", 0, 0.065, 0); kotak(this.bus, 0.3, 0.02, 0.11, GAYA.accent, 0, 0.12, 0);
    for (let i = 0; i < 5; i++) { const j = new THREE.Mesh(new THREE.PlaneGeometry(0.04, 0.035), new THREE.MeshStandardMaterial({ color: "#bfe6ff", emissive: "#7fc8ff", emissiveIntensity: 0.8 })); j.position.set(-0.11 + i * 0.05, 0.085, 0.056); this.bus.add(j); }
    const papanBus = kanvas(256, 64, (g) => { g.fillStyle = GAYA.dark; g.fillRect(0, 0, 256, 64); teksKanvas(g, "MUDIK", 128, 34, 34, GAYA.accent, GAYA.piksel, 400); });
    const pb = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.025), new THREE.MeshBasicMaterial({ map: papanBus.t, toneMapped: false })); pb.position.set(0.151, 0.1, 0); pb.rotation.y = Math.PI / 2; this.bus.add(pb);
    for (const [x, z] of [[-0.09, 0.056], [0.09, 0.056], [-0.09, -0.056], [0.09, -0.056]]) { const rd = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.016, 8), mat("#1d1d22", 0.7)); rd.rotation.x = Math.PI / 2; rd.position.set(x, 0.022, z); rd.castShadow = true; this.bus.add(rd); this.roda.push(rd); }
    // amplop merah "BONUS?" (dipegang aku di "Bonus akhir tahun?")
    this.amplop = new THREE.Group(); r.add(this.amplop);
    const am = kanvas(256, 170, (g) => { g.fillStyle = "#d7262e"; g.fillRect(0, 0, 256, 170); g.strokeStyle = "#ffd23f"; g.lineWidth = 8; g.strokeRect(6, 6, 244, 158);
      g.fillStyle = "#b01c24"; g.beginPath(); g.moveTo(6, 6); g.lineTo(128, 80); g.lineTo(250, 6); g.closePath(); g.fill(); teksKanvas(g, "BONUS?", 128, 120, 48, "#ffd23f"); });
    const amm = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.066), new THREE.MeshStandardMaterial({ map: am.t, roughness: 0.7, side: THREE.DoubleSide, emissive: "#ffffff", emissiveMap: am.t, emissiveIntensity: 0.35 }));
    amm.castShadow = true; this.amplop.add(amm);
    // termos peluru lembur
    this.termos = tabung(r, 0.008, 0.03, "#c0353a", 0, -5, 0, 8);
  }

  // ---------------- dunia game piksel (x = 20) ----------------
  bangunGame() {
    const g = new THREE.Group(); g.position.x = X_GAME; this.root.add(g);
    const pet = kanvas(256, 256, (c) => { c.fillStyle = GAYA.game; c.fillRect(0, 0, 256, 256); c.strokeStyle = "rgba(255,255,255,0.08)"; c.lineWidth = 3; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, 256); c.moveTo(0, i * 64); c.lineTo(256, i * 64); c.stroke(); }
      c.fillStyle = "rgba(0,0,0,0.12)"; for (let i = 0; i < 20; i++) c.fillRect(Math.floor(hash(i, 1) * 4) * 64 + 8, Math.floor(hash(i, 2) * 4) * 64 + 8, 48, 48); });
    const lantai = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshStandardMaterial({ map: ulang(pet.t, 7, 7), roughness: 0.8 }));
    lantai.rotation.x = -Math.PI / 2; lantai.receiveShadow = true; g.add(lantai);
    // batu kotak & kristal (bertepi bulat), kawah kecil seperti di gameplay
    for (let i = 0; i < 10; i++) { const x = -3 + hash(i, 3) * 6, z = -4 + hash(i, 4) * 4, s = 0.25 + hash(i, 5) * 0.4;
      const b = kotak(g, s, s * 0.8, s, i % 3 ? "#1a2c30" : "#2f5560", x, s * 0.4, z, hash(i, 6) * 2); b.rotation.z = (hash(i, 7) - 0.5) * 0.2; }
    for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.OctahedronGeometry(0.15 + hash(i, 8) * 0.1, 0), new THREE.MeshStandardMaterial({ color: "#7fdcff", emissive: "#3ab0ff", emissiveIntensity: 1.4, roughness: 0.2 }));
      c.position.set(-2.5 + i * 1.2, 0.25, -2.5 - hash(i, 9)); c.scale.y = 1.6; g.add(c); }
    this.bintangGame = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.02, 0), new THREE.MeshBasicMaterial({ color: "#bfefff", transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }), 50);
    this.bintangGame.frustumCulled = false; g.add(this.bintangGame);
  }

  /** cahaya per frame. layar 0..1 = terang layar laptop; dalamGame = kamera di dunia game */
  setCahaya(layar: number, warnaLayar: string, dalamGame: boolean, f: number) {
    this.cahayaLayar.intensity = 1.6 * layar; this.cahayaLayar.color.set(warnaLayar);
    this.kabut.color.set(dalamGame ? "#0d2226" : GAYA.langitMalam); this.kabut.near = dalamGame ? 4 : 6; this.kabut.far = dalamGame ? 14 : 25;
    this.envKuat = dalamGame ? 0.25 : 0.15;
    this.hemi.color.set(dalamGame ? "#3ab0c8" : "#4a5aa8"); this.hemi.intensity = dalamGame ? 0.9 : 0.5;
    for (const h of this.hias) (h.material as THREE.MeshStandardMaterial).emissiveIntensity = 2.4 * (0.6 + 0.4 * Math.sin(f * 0.15 + (h.userData.i as number) * 1.4));
    // uap kopi
    this.uap.forEach((u, i) => { const p = (f / 45 + i / 3) % 1; u.position.set(0.68 + Math.sin(p * 6 + i) * 0.01, MEJA_Y + 0.1 + p * 0.12, -0.02); u.scale.setScalar(0.6 + p); (u.material as THREE.MeshBasicMaterial).opacity = 0.4 * (1 - p); });
    // debu di sorot lampu meja
    const m4 = new THREE.Matrix4();
    for (let i = 0; i < this.debu.count; i++) {
      const y = MEJA_Y + 0.05 + ((hash(i, 12) * 0.5 + f * 0.0006 * (1 + hash(i, 14))) % 0.5);
      m4.makeTranslation(-0.85 + hash(i, 11) * 0.7 + 0.02 * Math.sin(f * 0.02 + i), y, -0.45 + hash(i, 13) * 0.6); this.debu.setMatrixAt(i, m4);
    }
    this.debu.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < this.bintangGame.count; i++) {
      m4.makeTranslation(X_GAME - 3 + hash(i, 21) * 6, 0.2 + ((hash(i, 22) * 2.5 + f * 0.004) % 2.5), -3.5 + hash(i, 23) * 4.5); this.bintangGame.setMatrixAt(i, m4);
    }
    this.bintangGame.instanceMatrix.needsUpdate = true;
  }
}

// Dunia 3D "Hitung Mundur Ngelag": satu set gang kampung Surabaya di MALAM tahun baru.
// Gang memanjang di sumbu z (kamera dari +z menghadap -z). Kiri (x < 0): pos ronda + saklar besar. Kanan (x > 0): Warkop STK kecil.
// Langit malam bergradasi + bintang + bulan. Ukuran dalam meter. Gaya PBR tanpa garis tinta (seperti ep. 1).
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { GAYA } from "./gaya";
import { texKain, texKayu, texSemen, texSeng, texTembok, ulang } from "./tekstur";

const mat = (c: string, rough = 0.85, extra: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: 0, ...extra });
const kotak = (p: THREE.Object3D, w: number, h: number, d: number, c: string | THREE.Material, x: number, y: number, z: number, ry = 0) => {
  const rad = Math.min(0.03, Math.min(w, h, d) * 0.3);
  const geo = rad >= 0.004 ? new RoundedBoxGeometry(w, h, d, 2, rad) : new THREE.BoxGeometry(w, h, d);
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
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  gambar(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return { cv, t };
};
const hash = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

/** lampu praktis (bohlam): inti menyala + cahaya titik; `kuat` = kekuatan saat menyala penuh */
type Lampu = { m: THREE.Mesh; l: THREE.PointLight | null; kuat: number; inti: number };

/** papan nama Warkop STK (teks biasa, tanpa logo asli; sama seperti ep. 1) */
const gambarPapan = (g: CanvasRenderingContext2D) => {
  const W = g.canvas.width, H = g.canvas.height;
  g.fillStyle = GAYA.stkHitam; g.fillRect(0, 0, W, H);
  g.fillStyle = GAYA.stkKuning; g.fillRect(12, 12, W - 24, H - 24);
  g.fillStyle = GAYA.stkMerah; g.fillRect(12, H - 110, W - 24, 98);
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = GAYA.stkHitam; g.font = `800 120px ${GAYA.font}`; g.fillText("WARKOP STK", W / 2, H * 0.36);
  g.fillStyle = "#fff8ec"; g.font = `800 58px ${GAYA.font}`; g.fillText("SEDULUR TUNGGAL KOPI", W / 2, H - 60);
};

export class Dunia {
  root = new THREE.Group();
  bulan = new THREE.DirectionalLight("#a9bcff", 0.9);
  hemi = new THREE.HemisphereLight("#3c4fa8", "#7a5038", 0.55);
  amb = new THREE.AmbientLight("#8090ff", 0.08);
  /** cahaya isi lembut dari arah kamera: wajah tokoh tetap terbaca di malam hari */
  isi = new THREE.DirectionalLight("#ffe2c0", 0.35);
  langit: THREE.Mesh;
  langitU = { atas: { value: new THREE.Color(GAYA.langitAtas) }, bawah: { value: new THREE.Color(GAYA.langitBawah) }, kilat: { value: 0 } };
  kabut = new THREE.Fog(GAYA.langitBawah, 16, 70);
  envKuat = 0.18;
  lampu: Lampu[] = [];
  hias: THREE.Mesh[] = [];
  // benda bergerak
  tuas!: THREE.Group;
  tusuk!: THREE.Group; percikTusuk!: THREE.Mesh; percikLepas!: THREE.Mesh;
  sapu!: THREE.Group;
  sandal!: THREE.Mesh;
  topiBocah!: THREE.Group;
  ngengat!: THREE.InstancedMesh;
  pusatLampuJalan = new THREE.Vector3(-1.45, 3.05, 3.6);

  constructor(mutu: "studio" | "render" = "studio") {
    const peta = mutu === "render" ? 2048 : 1024;
    this.bulan.castShadow = true;
    this.bulan.shadow.mapSize.set(peta, peta);
    this.bulan.shadow.bias = -0.0004; this.bulan.shadow.normalBias = 0.02;
    const sc = this.bulan.shadow.camera; sc.left = -10; sc.right = 10; sc.top = 12; sc.bottom = -12; sc.near = 1; sc.far = 60;
    this.bulan.position.set(-7, 14, 9); this.bulan.target.position.set(0, 0, -1);
    this.isi.position.set(0.5, 2.5, 12); this.isi.target.position.set(0, 1, 0);
    this.root.add(this.bulan, this.bulan.target, this.hemi, this.amb, this.isi, this.isi.target);
    // langit: gradasi biru tua -> ungu di cakrawala, bintang kecil (hash arah), bisa menyala sesaat saat kembang api meledak
    this.langit = new THREE.Mesh(new THREE.SphereGeometry(400, 48, 24), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false, uniforms: this.langitU,
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
      fragmentShader: `uniform vec3 atas; uniform vec3 bawah; uniform float kilat; varying vec3 vP;
        float h(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
        void main(){
          float t = smoothstep(-0.05, 0.55, vP.y);
          vec3 c = mix(bawah, atas, t);
          vec3 q = floor(vP * 260.0);
          float s = step(0.9965, h(q)) * smoothstep(0.05, 0.3, vP.y);
          c += vec3(0.9, 0.92, 1.0) * s * (0.55 + 0.45 * h(q + 3.0));
          c += vec3(0.35, 0.22, 0.45) * kilat * (1.0 - t * 0.5);
          gl_FragColor = vec4(c, 1.0);
        }`,
    }));
    this.root.add(this.langit);
    // bulan (piringan bercahaya)
    const bulanM = new THREE.Mesh(new THREE.CircleGeometry(2.4, 32), new THREE.MeshBasicMaterial({ color: "#fff4d6", toneMapped: false, fog: false }));
    bulanM.position.set(-26, 34, -60); bulanM.lookAt(0, 2, 8); this.root.add(bulanM);
    this.bangunGang();
    this.bangunPosRonda();
    this.bangunWarkop();
    this.bangunProp();
  }

  /** bohlam: inti bercahaya + cahaya titik opsional (bayangan mati supaya ringan) */
  private bohlam(p: THREE.Object3D, x: number, y: number, z: number, kuat: number, jarak: number, r = 0.06, warna = "#ffb45a") {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), new THREE.MeshStandardMaterial({ color: "#fff1c0", emissive: "#ffc36a", emissiveIntensity: 3 }));
    m.position.set(x, y, z); p.add(m);
    let l: THREE.PointLight | null = null;
    if (kuat > 0) { l = new THREE.PointLight(warna, kuat, jarak, 1.8); l.position.set(x, y - 0.08, z); p.add(l); }
    const b: Lampu = { m, l, kuat, inti: 3 }; this.lampu.push(b); return b;
  }

  // ---------------- gang ----------------
  bangunGang() {
    const g = this.root;
    const jalan = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 34), bahan(texSemen("#7f7b75", 8), 2, 16, 0.95));
    jalan.rotation.x = -Math.PI / 2; jalan.position.z = -4; jalan.receiveShadow = true; g.add(jalan);
    // got kecil + bibir semen di kedua sisi (garis lantai-dinding tidak polos)
    for (const s of [-1, 1]) { kotak(g, 0.18, 0.04, 34, "#4a4844", s * 1.95, 0.0, -4); kotak(g, 0.08, 0.12, 34, "#9a958c", s * 1.82, 0.06, -4); }
    // rumah petak kiri-kanan: tembok bertekstur, pintu, jendela bercahaya hangat, atap genteng, plint
    const warna = ["#e9c99a", "#c7dcc0", "#efbba6", "#cdd1ea", "#efdd9e", "#dfbccf"];
    for (let i = 0; i < 7; i++) {
      for (const s of [-1, 1]) {
        const z = -15 + i * 3.6 + (s > 0 ? 0.9 : 0), c = warna[(i + (s > 0 ? 3 : 0)) % 6], h = 2.9 + ((i + (s > 0 ? 1 : 0)) % 2) * 0.55;
        if (s < 0 && i === 4) continue; // tempat pos ronda
        kotak(g, 1.4, h, 3.4, bahan(texTembok(c, i * 2 + (s > 0 ? 1 : 0)), 2, 1.4, 0.95), s * 2.75, h / 2, z);
        kotak(g, 0.06, 1.85, 0.85, bahan(texKayu("#7a4f2a", 3, i + 1), 1, 1, 0.7), s * 2.03, 0.93, z + 0.7);
        kotak(g, 0.03, 0.12, 3.4, "#b9ab92", s * 2.04, 0.06, z); // plint
        // jendela hangat (lampu rumah): tanpa cahaya titik, hanya bidang menyala supaya ringan
        const jendela = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.55), new THREE.MeshStandardMaterial({ color: "#ffd9a0", emissive: "#ffb460", emissiveIntensity: 1.1 + 0.4 * hash(i, s), roughness: 0.5 }));
        jendela.position.set(s * 2.035, 1.45, z - 0.6); jendela.rotation.y = -s * Math.PI / 2; g.add(jendela);
        this.hias.push(jendela); jendela.userData.dasar = (jendela.material as THREE.MeshStandardMaterial).emissiveIntensity;
        kotak(g, 0.05, 0.62, 0.05, "#5a3a22", s * 2.04, 1.45, z - 0.6); // kusen tengah
        const atap = kotak(g, 1.9, 0.1, 3.6, bahan(texSeng(i + 3), 1, 3, 0.6, { color: "#b0553a" }), s * 2.45, h + 0.05, z);
        atap.rotation.z = s * 0.12;
        // benda kecil di depan rumah: sandal, pot, ember (garis lantai-dinding penuh)
        kotak(g, 0.09, 0.02, 0.2, ["#3d6ec9", "#c0353a", "#2d2d33"][i % 3], s * 1.72, 0.01, z + 0.5, 0.3 * s);
        kotak(g, 0.09, 0.02, 0.2, ["#3d6ec9", "#c0353a", "#2d2d33"][i % 3], s * 1.62, 0.01, z + 0.62, -0.2 * s);
        if (i % 2 === 0) { tabung(g, 0.13, 0.26, "#b5603a", s * 1.72, 0.13, z - 1.2, 12); const d = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 1), mat(GAYA.daun, 0.9)); d.position.set(s * 1.72, 0.45, z - 1.2); d.scale.y = 1.25; d.castShadow = true; g.add(d); }
        else tabung(g, 0.14, 0.28, "#3a6fb0", s * 1.7, 0.14, z - 1.1, 12);
      }
    }
    // tiang listrik + kabel semrawut melintang
    for (const [x, z] of [[-1.85, 6.5], [1.85, -2.6], [-1.85, -9.5]] as [number, number][]) tabung(g, 0.09, 5.2, "#6d6a66", x, 2.6, z, 10);
    for (let i = 0; i < 8; i++) {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 4.6, 4), mat("#141414"));
      c.rotation.z = Math.PI / 2 + Math.sin(i * 1.7) * 0.07; c.position.set(0, 4.3 + (i % 3) * 0.12, -11 + i * 2.6); c.castShadow = false; g.add(c);
    }
    // lampu jalan (praktis hangat #1): tiang lengkung, kap, bohlam
    tabung(g, 0.05, 3.1, "#55524e", -1.85, 1.55, 3.6, 10);
    kotak(g, 0.5, 0.05, 0.06, "#55524e", -1.6, 3.1, 3.6);
    kotak(g, 0.22, 0.08, 0.22, "#3a3836", -1.45, 3.1, 3.6);
    this.bohlam(g, -1.45, 3.02, 3.6, 4.0, 9, 0.07);
    tabung(g, 0.05, 3.1, "#55524e", 1.85, 1.55, -6.5, 10);
    kotak(g, 0.22, 0.08, 0.22, "#3a3836", 1.45, 3.1, -6.5); kotak(g, 0.5, 0.05, 0.06, "#55524e", 1.6, 3.1, -6.5);
    this.bohlam(g, 1.45, 3.02, -6.5, 3.2, 9, 0.07);
    // untaian lampu hias tahun baru melintang di atas gang (aksen terang kecil untuk bloom)
    const warnaHias = ["#ff5a5a", "#ffd23f", "#5ad1ff", "#7dff8a", "#ff8af0"];
    for (const [z, y] of [[4.6, 3.15], [1.2, 3.3], [-2.4, 3.2], [-6.0, 3.35]] as [number, number][]) {
      const kabel = tabung(g, 0.006, 3.9, "#1a1a1a", 0, y, z, 4); kabel.rotation.z = Math.PI / 2; kabel.castShadow = false;
      for (let i = 0; i < 14; i++) {
        const x = -1.85 + (i / 13) * 3.7, kendur = -0.28 * Math.sin((i / 13) * Math.PI);
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshStandardMaterial({ color: "#ffffff", emissive: warnaHias[(i + Math.round(z)) % 5], emissiveIntensity: 2.4 }));
        b.position.set(x, y + kendur - 0.05, z); g.add(b); b.userData.dasar = 2.4; b.userData.i = i; this.hias.push(b);
      }
    }
    // motor parkir, jemuran, pohon mangga (latar)
    const motor = new THREE.Group(); motor.position.set(-1.35, 0, 5.4); motor.rotation.y = 0.45; motor.rotation.z = 0.1; g.add(motor);
    kotak(motor, 0.3, 0.35, 1.15, "#2f5f6a", 0, 0.5, 0); kotak(motor, 0.26, 0.12, 0.5, "#1d1d22", 0, 0.73, -0.1);
    for (const z of [-0.48, 0.48]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.06, 8, 18), mat("#1d1d22")); r.rotation.y = Math.PI / 2; r.position.set(0, 0.23, z); r.castShadow = true; motor.add(r); }
    const tali = tabung(g, 0.006, 3.2, "#d9d4c8", 1.4, 2.0, -9.0, 4); tali.rotation.x = Math.PI / 2; tali.castShadow = false;
    ["#e86e78", "#f4f1e6", "#5a9bd5", "#e8c45a"].forEach((c, i) => kotak(g, 0.02, 0.45, 0.35, c, 1.4, 1.75, -10.3 + i * 0.75));
    tabung(g, 0.16, 2.6, "#5b3e24", -1.3, 1.3, -12.5, 10);
    const daun = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3, 1), mat("#2e6e38")); daun.position.set(-1.3, 3.2, -12.5); daun.castShadow = true; g.add(daun);
    // gapura gang di ujung jauh (tanpa tulisan merek)
    kotak(g, 0.35, 3.4, 0.35, "#e8e2d2", -1.9, 1.7, -16); kotak(g, 0.35, 3.4, 0.35, "#e8e2d2", 1.9, 1.7, -16); kotak(g, 4.2, 0.5, 0.4, GAYA.stkMerah, 0, 3.55, -16);
  }

  // ---------------- pos ronda + saklar besar (kiri) ----------------
  bangunPosRonda() {
    const p = new THREE.Group(); p.position.set(-2.15, 0, -0.6); this.root.add(p);
    const kayu = bahan(texKayu("#9a6a3c", 4, 7), 1, 1, 0.75);
    kotak(p, 1.3, 0.08, 1.7, kayu, 0, 0.5, 0);                                    // lantai panggung
    for (const [x, z] of [[-0.6, -0.8], [0.6, -0.8], [-0.6, 0.8], [0.6, 0.8]]) kotak(p, 0.09, 2.4, 0.09, "#7a4f2a", x, 1.2, z);
    const atap = kotak(p, 1.7, 0.07, 2.1, bahan(texSeng(9), 1, 3, 0.55, { color: "#9aa3a8", metalness: 0.3 }), 0.05, 2.45, 0); atap.rotation.z = -0.15;
    kotak(p, 0.06, 0.7, 1.6, kayu, -0.62, 0.9, 0);                               // dinding belakang setengah
    // kentongan bambu tergantung + papan jadwal ronda (teks biasa)
    const ken = tabung(p, 0.07, 0.55, "#c9a25e", 0.55, 1.75, 0.82, 10); ken.rotation.z = 0.05;
    const jadwal = kanvas(256, 192, (c) => { c.fillStyle = "#f4f1e6"; c.fillRect(0, 0, 256, 192); c.fillStyle = GAYA.dark; c.font = `800 30px ${GAYA.font}`; c.fillText("JADWAL RONDA", 18, 40);
      c.font = `600 24px ${GAYA.font}`; ["Senin: Cak Warkop", "Selasa: Pak RT", "Rabu: Tegar"].forEach((t, i) => c.fillText(t, 18, 86 + i * 34)); });
    const jm = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.375), new THREE.MeshStandardMaterial({ map: jadwal.t, roughness: 0.9 }));
    jm.position.set(-0.58, 1.55, 0.2); jm.rotation.y = Math.PI / 2; p.add(jm);
    // bohlam pos ronda (praktis hangat #2)
    tabung(p, 0.005, 0.25, "#222", 0, 2.28, 0, 4);
    this.bohlam(p, 0, 2.12, 0, 2.6, 6, 0.06);
    // termos + gelas di lantai pos, sandal di bawah
    tabung(p, 0.07, 0.28, "#c0353a", 0.2, 0.68, -0.4, 10); tabung(p, 0.04, 0.1, mat("#e8f2f4", 0.1, { transparent: true, opacity: 0.5 }), 0.35, 0.59, -0.3, 8);
    kotak(p, 0.1, 0.02, 0.22, "#2d2d33", 0.9, 0.01, 0.3, 0.4);
    // SAKLAR BESAR merah di tiang depan kanan (menghadap gang)
    const sak = new THREE.Group(); sak.position.set(0.72, 1.25, 0.86); p.add(sak);
    kotak(sak, 0.36, 0.5, 0.16, GAYA.stkMerah, 0, 0, 0);
    const label = kanvas(256, 96, (c) => { c.fillStyle = "#fff8ec"; c.fillRect(0, 0, 256, 96); c.fillStyle = GAYA.dark; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `800 56px ${GAYA.font}`; c.fillText("UTAMA", 128, 50); });
    const lm = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.105), new THREE.MeshStandardMaterial({ map: label.t, roughness: 0.8, emissive: "#ffffff", emissiveMap: label.t, emissiveIntensity: 0.25 }));
    lm.position.set(0, 0.17, 0.085); sak.add(lm);
    this.tuas = new THREE.Group(); this.tuas.position.set(0, -0.05, 0.1); sak.add(this.tuas);
    kotak(this.tuas, 0.05, 0.32, 0.05, "#d8d8dc", 0, 0.16, 0).material = mat("#d8d8dc", 0.35, { metalness: 0.6 });
    tabung(this.tuas, 0.045, 0.14, "#1d1d22", 0, 0.34, 0, 10).rotation.z = Math.PI / 2;
    this.tuas.rotation.x = -0.5; // posisi "nyala" (atas)
  }

  // ---------------- Warkop STK kecil (kanan) ----------------
  bangunWarkop() {
    const w = new THREE.Group(); w.position.set(1.6, 0, 1.3); this.root.add(w);
    const kayu = bahan(texKayu(GAYA.kayu, 4, 12), 1, 1, 0.65);
    // gerobak/etalase + meja + atap terpal oranye-merah
    kotak(w, 0.55, 0.9, 1.9, bahan(texTembok(GAYA.stkKuning, 11), 1, 1, 0.9), 0.35, 0.45, -0.3);
    kotak(w, 0.57, 0.18, 1.92, GAYA.stkMerah, 0.35, 0.82, -0.3);
    kotak(w, 0.65, 0.05, 2.0, kayu, 0.3, 0.93, -0.3);
    kotak(w, 0.5, 0.45, 0.8, mat("#dfe9ee", 0.15, { transparent: true, opacity: 0.45 }), 0.38, 1.18, -0.7);
    for (let i = 0; i < 5; i++) kotak(w, 0.1, 0.04, 0.09, "#d9962f", 0.38, 1.0, -1.0 + i * 0.14, i * 0.4);
    tabung(w, 0.08, 0.32, "#c0353a", 0.35, 1.12, 0.25, 10); tabung(w, 0.09, 0.18, "#e9e4d6", 0.4, 1.04, 0.45, 10);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) kotak(w, 0.1, 0.14, 0.01, ["#c0353a", "#3a2a1e", "#e8c45a"][r], 0.62, 1.9 - i * 0.15, -1.0 + r * 0.25);
    for (const z of [-1.25, 0.65]) kotak(w, 0.07, 2.3, 0.07, GAYA.stkHitam, 0.05, 1.15, z);
    const terpal = kotak(w, 1.0, 0.04, 2.2, bahan(texKain(GAYA.primary, 4), 2, 2, 1), -0.05, 2.32, -0.3); terpal.rotation.z = 0.18;
    // bangku panjang kayu di depan warkop (Cak Warkop naik ke sini)
    kotak(w, 0.36, 0.05, 1.5, kayu, -0.25, 0.42, -0.3);
    for (const z of [-0.95, 0.35]) kotak(w, 0.3, 0.4, 0.05, "#7a4f2a", -0.25, 0.2, z);
    // papan nama menonjol ke gang, menghadap kamera
    const papan = kanvas(1024, 330, (g) => gambarPapan(g));
    const pm = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.435), new THREE.MeshStandardMaterial({ map: papan.t, roughness: 0.6, emissive: "#ffffff", emissiveMap: papan.t, emissiveIntensity: 0.35 }));
    pm.position.set(-0.35, 2.62, 0.75); w.add(pm);
    kotak(w, 1.42, 0.5, 0.05, GAYA.stkHitam, -0.35, 2.62, 0.72);
    kotak(w, 0.04, 0.04, 0.9, GAYA.stkHitam, 0.05, 2.9, 0.4);
    // bohlam warkop (praktis hangat #3, #4)
    for (const z of [-1.0, 0.3]) { tabung(w, 0.005, 0.3, "#222", -0.05, 2.15, z, 4); this.bohlam(w, -0.05, 1.98, z, 2.2, 5, 0.06); }
    // galon, krat, tong sampah di garis tanah
    tabung(w, 0.14, 0.42, mat("#6fb3e0", 0.15, { transparent: true, opacity: 0.75 }), 0.55, 0.21, 0.95, 14);
    kotak(w, 0.42, 0.26, 0.3, "#2f5f6a", 0.4, 0.13, -1.55, 0.1); kotak(w, 0.42, 0.26, 0.3, GAYA.stkMerah, 0.4, 0.39, -1.55, -0.05);
    tabung(w, 0.17, 0.5, "#3a6a3a", -0.05, 0.25, 1.15, 12);
  }

  // ---------------- benda yang dipegang / bergerak ----------------
  bangunProp() {
    // tusuk sate bambu + percikan kembang api yang tertusuk
    this.tusuk = new THREE.Group(); this.root.add(this.tusuk);
    const lidi = tabung(this.tusuk, 0.006, 0.55, "#d9b77a", 0, 0.275, 0, 5); lidi.castShadow = false;
    this.percikTusuk = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), new THREE.MeshStandardMaterial({ color: "#fff2c0", emissive: "#ffb03a", emissiveIntensity: 4, toneMapped: false }));
    this.percikTusuk.position.y = 0.5; this.tusuk.add(this.percikTusuk);
    this.percikLepas = this.percikTusuk.clone(); this.root.add(this.percikLepas);
    // sapu lidi
    this.sapu = new THREE.Group(); this.root.add(this.sapu);
    tabung(this.sapu, 0.014, 0.9, "#8a5a2b", 0, 0.45, 0, 6);
    const ikat = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.4, 10, 1, true), mat("#d9c27a", 0.95, { side: THREE.DoubleSide })); ikat.position.y = 1.05; this.sapu.add(ikat);
    // sandal jepit Cak Warkop (dilempar)
    this.sandal = kotak(this.root, 0.1, 0.025, 0.24, "#c0353a", 0, -5, 0);
    // topi kerucut tahun baru bocah (bergaris)
    this.topiBocah = new THREE.Group(); this.root.add(this.topiBocah);
    const garis = kanvas(64, 128, (c) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? GAYA.accent : GAYA.primary; c.fillRect(0, i * 16, 64, 16); } });
    const kerucut = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.22, 16), new THREE.MeshStandardMaterial({ map: garis.t, roughness: 0.7, emissive: "#ffffff", emissiveMap: garis.t, emissiveIntensity: 0.25 }));
    kerucut.position.y = 0.11; kerucut.castShadow = true; this.topiBocah.add(kerucut);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), mat("#ffffff")); pom.position.y = 0.23; this.topiBocah.add(pom);
    // ngengat kecil berputar di lampu jalan (atmosfer bergerak)
    this.ngengat = new THREE.InstancedMesh(new THREE.SphereGeometry(0.012, 5, 4), new THREE.MeshBasicMaterial({ color: "#fff2d0", transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }), 14);
    this.ngengat.frustumCulled = false; this.root.add(this.ngengat);
  }

  /** atur semua cahaya malam. nyala 0..1 = listrik kampung (padam saat saklar ditarik); kilat 0..1 = langit menyala dari kembang api */
  setCahaya(nyala: number, kilat: number, f: number) {
    this.langitU.kilat.value = kilat;
    this.bulan.intensity = 0.9 + 0.8 * kilat;
    this.hemi.intensity = 0.45 + 0.12 * nyala + 0.5 * kilat;
    this.isi.intensity = 0.15 + 0.25 * nyala;
    this.envKuat = 0.08 + 0.12 * nyala + 0.15 * kilat;
    for (const b of this.lampu) {
      (b.m.material as THREE.MeshStandardMaterial).emissiveIntensity = b.inti * nyala;
      if (b.l) b.l.intensity = b.kuat * nyala;
    }
    for (const h of this.hias) {
      const i = (h.userData.i as number) ?? 0;
      const kedip = h.userData.i !== undefined ? 0.65 + 0.35 * Math.sin(f * 0.18 + i * 1.3) : 1;
      (h.material as THREE.MeshStandardMaterial).emissiveIntensity = (h.userData.dasar as number) * nyala * kedip;
    }
    // ngengat di lampu jalan (hilang saat padam)
    const m4 = new THREE.Matrix4();
    for (let i = 0; i < this.ngengat.count; i++) {
      const a = f * (0.05 + 0.04 * hash(i, 1)) + i * 2.1, r = 0.15 + 0.2 * hash(i, 2);
      const s = nyala > 0.5 ? 1 : 0.0001;
      m4.makeScale(s, s, s).setPosition(this.pusatLampuJalan.x + Math.cos(a) * r, this.pusatLampuJalan.y - 0.15 + Math.sin(a * 1.3) * 0.12, this.pusatLampuJalan.z + Math.sin(a) * r);
      this.ngengat.setMatrixAt(i, m4);
    }
    this.ngengat.instanceMatrix.needsUpdate = true;
  }
}

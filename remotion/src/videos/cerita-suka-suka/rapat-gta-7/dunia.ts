// Dunia 3D rapat-gta-7: tiga set yang dibangun dari bentuk sederhana (kotak, silinder), gaya PBR cerah tanpa garis tinta.
// Set 1 Kamar Tegar di x = 0, Set 2 Gang di x = 40, Set 3 Warkop STK di x = 80. Semua ukuran dalam meter.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { GAYA } from "./gaya";
import { texAspal, texKain, texKayu, texKeramik, texSemen, texSeng, texTembok, ulang } from "./tekstur";

export const X_KAMAR = 0, X_GANG = 40, X_WARKOP = 80;
export type NamaSet = "kamar" | "gang" | "warkop";

const mat = (c: string, rough = 0.85, extra: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: 0, ...extra });

const kotak = (p: THREE.Object3D, w: number, h: number, d: number, c: string | THREE.Material, x: number, y: number, z: number, ry = 0) => {
  // tepi dibulatkan sedikit (look_gap.md fix 5: "bukan kotak sempurna"); benda sangat tipis tetap kotak biasa
  const rad = Math.min(0.03, Math.min(w, h, d) * 0.3);
  const geo = rad >= 0.004 ? new RoundedBoxGeometry(w, h, d, 2, rad) : new THREE.BoxGeometry(w, h, d);
  const m = new THREE.Mesh(geo, typeof c === "string" ? mat(c) : c);
  m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true; p.add(m); return m;
};
const tabung = (p: THREE.Object3D, r: number, h: number, c: string | THREE.Material, x: number, y: number, z: number, seg = 20) => {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), typeof c === "string" ? mat(c) : c);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; p.add(m); return m;
};

/** bahan bertekstur: tekstur diulang rx x ry kali pada permukaan */
const bahan = (t: THREE.Texture, rx: number, ry: number, rough = 0.85, extra: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ map: ulang(t, rx, ry), roughness: rough, metalness: 0, ...extra });
/** lampu hangat kecil (practical): inti bercahaya + cahaya titik tanpa bayangan */
const lampuHangat = (p: THREE.Object3D, x: number, y: number, z: number, kuat = 0.9, jarak = 3.5, r = 0.05) => {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), new THREE.MeshStandardMaterial({ color: "#fff1c0", emissive: "#ffc36a", emissiveIntensity: 3 }));
  m.position.set(x, y, z); p.add(m);
  const l = new THREE.PointLight("#ffb45a", kuat, jarak, 2); l.position.set(x, y - 0.05, z); p.add(l);
  return { m, l };
};

/** tekstur kanvas kecil (lantai keramik, batik, papan menu, papan nama) */
const kanvas = (w: number, h: number, gambar: (g: CanvasRenderingContext2D) => void) => {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  gambar(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return { cv, t };
};

/** papan nama STK: bisa digambar ulang dengan kata SEDULUR menyala (0..1) */
export const gambarPapan = (g: CanvasRenderingContext2D, nyala: number) => {
  const W = g.canvas.width, H = g.canvas.height;
  g.fillStyle = GAYA.stkHitam; g.fillRect(0, 0, W, H);
  g.fillStyle = GAYA.stkKuning; g.fillRect(14, 14, W - 28, H - 28);
  g.fillStyle = GAYA.stkMerah; g.fillRect(14, H - 150, W - 28, 136);
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = GAYA.stkHitam; g.font = `800 150px ${GAYA.font}`; g.fillText("WARKOP STK", W / 2, H * 0.33);
  g.font = `800 78px ${GAYA.font}`;
  const kata = ["SEDULUR", "TUNGGAL", "KOPI"], spasi = g.measureText(" ").width, lebar = kata.map((k) => g.measureText(k).width);
  let x = W / 2 - (lebar.reduce((a, b) => a + b, 0) + spasi * 2) / 2;
  kata.forEach((k, i) => {
    const tengah = x + lebar[i] / 2;
    if (i === 0 && nyala > 0) { g.save(); g.shadowColor = "#fff6c8"; g.shadowBlur = 40 * nyala; g.fillStyle = `rgba(255,236,150,${0.95 * nyala})`; g.fillRect(x - 12, H - 138, lebar[i] + 24, 112); g.restore(); }
    g.fillStyle = i === 0 && nyala > 0.5 ? GAYA.stkMerah : "#fff8ec";
    g.fillText(k, tengah, H - 82); x += lebar[i] + spasi;
  });
};

export class Dunia {
  root = new THREE.Group();
  sun = new THREE.DirectionalLight("#fff4e0", 3.2);
  hemi = new THREE.HemisphereLight("#cfe8ff", "#8a6a4a", 0.9);
  amb = new THREE.AmbientLight("#ffffff", 0.25);
  langit: THREE.Mesh;
  langitU = { atas: { value: new THREE.Color(GAYA.langit) }, bawah: { value: new THREE.Color("#e8f4ff") } };
  // benda bergerak
  tvLayar!: THREE.Mesh; tvGembung!: THREE.Mesh; tvCahaya = new THREE.PointLight("#7b5cff", 0, 6);
  gelasMeja!: THREE.Group; uap: THREE.Mesh[] = []; kipas!: THREE.Group; sepeda!: THREE.Group;
  tvKecilLayar!: THREE.Mesh; tvKecilCahaya = new THREE.PointLight("#9b8cff", 0, 4);
  bohlam: { m: THREE.Mesh; l: THREE.PointLight }[] = [];
  papan!: { cv: HTMLCanvasElement; t: THREE.CanvasTexture; nyala: number };
  bintang = new THREE.Group(); panah = new THREE.Group();
  label: THREE.Group[] = [];
  piksel!: THREE.InstancedMesh;
  gelasWarkop: THREE.Group[] = []; kipasGantung!: THREE.Group;
  sandal!: THREE.Mesh;
  pintu!: THREE.Group; kopiCair!: THREE.Mesh;

  /** kekuatan cahaya lingkungan (IBL) per set, dipakai RapatGta7 untuk scene.environmentIntensity */
  envKuat = 0.5;
  /** kabut jarak (warna = cakrawala): latar jauh jadi pudar kebiruan, memberi kedalaman */
  kabut = new THREE.Fog("#d4e8fb", 14, 60);
  debu!: THREE.InstancedMesh;
  constructor(mutu: "studio" | "render" = "studio") {
    this.sun.castShadow = true;
    // render akhir: peta bayangan 2048 (tepi lebih rapi); Studio tetap 1024 supaya pratinjau ringan
    const peta = mutu === "render" ? 2048 : 1024;
    this.sun.shadow.mapSize.set(peta, peta);
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.02;
    const sc = this.sun.shadow.camera; sc.left = -9; sc.right = 9; sc.top = 9; sc.bottom = -9; sc.near = 1; sc.far = 60;
    this.root.add(this.sun, this.sun.target, this.hemi, this.amb, this.tvCahaya, this.tvKecilCahaya);
    // langit: bola besar dengan gradasi vertikal
    this.langit = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, uniforms: this.langitU,
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
      fragmentShader: "uniform vec3 atas; uniform vec3 bawah; varying vec3 vP; void main(){ float t = smoothstep(-0.1, 0.6, vP.y); gl_FragColor = vec4(mix(bawah, atas, t), 1.0); }",
    }));
    this.root.add(this.langit);
    this.bangunKamar(); this.bangunGang(); this.bangunWarkop(); this.bangunEfek();
  }

  // ---------------- Set 1: kamar Tegar ----------------
  bangunKamar() {
    const k = new THREE.Group(); k.position.x = X_KAMAR; this.root.add(k);
    // keramik 40 cm: tiap ubin beda nada sedikit, nat, noda samar
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), bahan(texKeramik("#f1ebe0", "#cbbfac"), 3.75, 3.75, 0.45));
    fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, -0.2); fl.receiveShadow = true; k.add(fl);
    const dinding = bahan(texTembok(GAYA.light, 1), 2.5, 1.25, 0.95);
    kotak(k, 6, 3, 0.15, dinding, 0, 1.5, -2.6);                 // dinding belakang
    kotak(k, 0.15, 3, 5.5, dinding, -3, 1.5, -0.2);              // dinding kiri
    kotak(k, 0.15, 3, 2.2, dinding, 3, 1.5, -1.9);               // dinding kanan (bagian belakang)
    // dinding kanan bagian depan dengan PINTU (celah z 1,15-2,05) supaya tokoh keluar lewat pintu, bukan menembus tembok
    kotak(k, 0.15, 3, 0.25, dinding, 3, 1.5, 1.025);
    kotak(k, 0.15, 3, 0.55, dinding, 3, 1.5, 2.325);
    kotak(k, 0.15, 0.85, 0.9, dinding, 3, 2.575, 1.6);
    for (const z of [1.14, 2.06]) kotak(k, 0.2, 2.15, 0.06, "#7a4f2a", 3, 1.075, z);
    kotak(k, 0.2, 0.06, 0.98, "#7a4f2a", 3, 2.15, 1.6);
    this.pintu = new THREE.Group(); this.pintu.position.set(3, 0, 2.05); k.add(this.pintu);
    kotak(this.pintu, 0.05, 2.08, 0.9, bahan(texKayu("#9a6a3c", 3, 4), 1, 1, 0.7), 0, 1.04, -0.45);
    tabung(this.pintu, 0.025, 0.04, "#e8c45a", 0.05, 1.0, -0.8, 8).rotation.z = Math.PI / 2;
    const teras = new THREE.Mesh(new THREE.PlaneGeometry(4, 6), bahan(texSemen("#bdb6a8", 7), 2, 3, 0.95)); teras.rotation.x = -Math.PI / 2; teras.position.set(5, 0.002, 0); teras.receiveShadow = true; k.add(teras);
    kotak(k, 0.15, 0.9, 1.7, dinding, 3, 0.45, 0.05);            // bawah jendela
    kotak(k, 0.15, 0.55, 1.7, dinding, 3, 2.72, 0.05);           // atas jendela
    // jendela nako: kaca bening (langit tampak) + kisi
    for (let i = 0; i < 6; i++) kotak(k, 0.04, 0.03, 1.6, mat("#dfe9ee", 0.2, { transparent: true, opacity: 0.55 }), 3, 1.0 + i * 0.25, 0.05);
    // cat mengelupas di sudut
    kotak(k, 0.5, 0.35, 0.02, "#e5d9c2", -2.4, 2.5, -2.52);
    // kalender
    kotak(k, 0.4, 0.55, 0.02, "#ffffff", 1.8, 1.9, -2.52); kotak(k, 0.4, 0.12, 0.025, GAYA.primary, 1.8, 2.12, -2.51);
    // rak TV + TV tabung 21 inci (hero prop)
    const kayuK = bahan(texKayu(GAYA.kayu, 4, 2), 1, 1, 0.7);
    kotak(k, 1.4, 0.5, 0.55, kayuK, 0, 0.25, -2.15);
    const tv = new THREE.Group(); tv.position.set(0, 0.5, -2.15); k.add(tv);
    kotak(tv, 0.78, 0.62, 0.62, "#2b2b31", 0, 0.31, 0);
    kotak(tv, 0.62, 0.3, 0.3, "#24242a", 0, 0.31, -0.42);
    this.tvLayar = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.46), new THREE.MeshStandardMaterial({ color: "#3a5ab0", emissive: "#6a8cff", emissiveIntensity: 0.6, roughness: 0.3 }));
    this.tvLayar.position.set(-0.04, 0.33, 0.315); tv.add(this.tvLayar);
    this.tvGembung = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: "#5b4cff", emissive: GAYA.secondary, emissiveIntensity: 1.5, roughness: 0.25 }));
    this.tvGembung.rotation.x = Math.PI / 2; this.tvGembung.position.set(-0.04, 0.33, 0.315); this.tvGembung.scale.set(1, 0.05, 0.78); tv.add(this.tvGembung);
    kotak(tv, 0.05, 0.05, 0.05, "#d33", 0.31, 0.1, 0.31);           // lampu power
    const antena = tabung(tv, 0.008, 0.5, "#888", 0.15, 0.8, -0.1); antena.rotation.z = -0.5;
    const antena2 = tabung(tv, 0.008, 0.5, "#888", -0.15, 0.8, -0.1); antena2.rotation.z = 0.5;
    tv.userData = { antena, antena2 };
    this.tvCahaya.position.set(0, 0.9, -1.6);
    // konsol generik + stik
    kotak(k, 0.36, 0.08, 0.26, "#18181c", 0.45, 0.54, -2.05);
    kotak(k, 0.16, 0.05, 0.1, "#202026", 0.35, 0.03, 0.75);
    // karpet merah-oranye
    const karpet = kotak(k, 2.2, 0.02, 1.5, GAYA.primary, 0.1, 0.01, 0.4); karpet.castShadow = false;
    // sofa bekas hijau tua + bantal batik
    const sofa = new THREE.Group(); sofa.position.set(-2.25, 0, -0.3); k.add(sofa);
    const kainA = bahan(texKain("#2f5d46"), 3, 3, 1), kainB = bahan(texKain("#2a5340", 7), 3, 3, 1);
    kotak(sofa, 0.85, 0.42, 1.9, kainA, 0, 0.21, 0); kotak(sofa, 0.25, 0.8, 1.9, kainB, -0.32, 0.6, 0);
    kotak(sofa, 0.85, 0.6, 0.22, kainB, 0, 0.3, 1.0); kotak(sofa, 0.85, 0.6, 0.22, kainB, 0, 0.3, -1.0);
    const batik = kanvas(128, 128, (g) => { g.fillStyle = "#7a3b1e"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#e9c27a";
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(16 + i * 32, 16 + j * 32, 9, 0, 7); g.fill(); } });
    kotak(sofa, 0.18, 0.4, 0.4, new THREE.MeshStandardMaterial({ map: batik.t, roughness: 0.9 }), -0.12, 0.62, 0.45, 0.2);
    // meja pendek + gelas belimbing kopi + pisang goreng
    kotak(k, 0.9, 0.06, 0.6, kayuK, 1.25, 0.38, 0.2);
    for (const [x, z] of [[0.85, -0.05], [1.65, -0.05], [0.85, 0.45], [1.65, 0.45]]) kotak(k, 0.05, 0.36, 0.05, "#8a5a2b", x, 0.18, z);
    // dingklik kayu kecil di kiri aku + gelas belimbing kopi hitam (terlihat sejak frame pertama, lalu diambil CJ)
    kotak(k, 0.32, 0.04, 0.26, kayuK, -0.42, 0.27, 0.55);
    for (const [x, z] of [[-0.55, 0.45], [-0.29, 0.45], [-0.55, 0.65], [-0.29, 0.65]]) kotak(k, 0.035, 0.26, 0.035, "#8a5a2b", x, 0.13, z);
    this.gelasMeja = new THREE.Group(); this.gelasMeja.position.set(-0.42, 0.29, 0.55); k.add(this.gelasMeja);
    tabung(this.gelasMeja, 0.05, 0.13, mat("#e8f2f4", 0.1, { transparent: true, opacity: 0.45 }), 0, 0.065, 0, 10);
    this.kopiCair = tabung(this.gelasMeja, 0.045, 0.1, "#3b2416", 0, 0.05, 0, 10);
    this.kopiCair.geometry.translate(0, 0.05, 0); this.kopiCair.position.y = 0;
    for (let i = 0; i < 3; i++) {
      const u = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.5 }));
      u.position.set(0, 0.16, 0); this.gelasMeja.add(u); this.uap.push(u);
    }
    kotak(k, 0.3, 0.02, 0.2, "#ffffff", 1.45, 0.42, 0.25);
    for (let i = 0; i < 3; i++) kotak(k, 0.07, 0.03, 0.14, "#d9962f", 1.38 + i * 0.07, 0.445, 0.25, 0.3);
    // kipas angin berdiri (menggeleng, baling berputar)
    const kipas = new THREE.Group(); kipas.position.set(2.3, 0, -1.9); k.add(kipas);
    tabung(kipas, 0.16, 0.04, "#e9e9ea", 0, 0.02, 0); tabung(kipas, 0.025, 1.1, "#e9e9ea", 0, 0.57, 0);
    const kepala = new THREE.Group(); kepala.position.y = 1.15; kipas.add(kepala);
    const cincin = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.012, 6, 24), mat("#cfd6dc", 0.4)); kepala.add(cincin);
    const baling = new THREE.Group(); kepala.add(baling);
    for (let i = 0; i < 3; i++) { const b = kotak(baling, 0.06, 0.18, 0.01, "#7fb7e8", 0, 0.1, 0); b.geometry.translate(0, 0, 0); b.rotation.z = (i * Math.PI * 2) / 3; b.position.set(Math.sin(b.rotation.z) * -0.1, Math.cos(b.rotation.z) * 0.1, 0); }
    kipas.userData = { kepala, baling };
    this.kipas = kipas;
    // handuk di jemuran pintu
    kotak(k, 0.5, 0.02, 0.02, "#999", -1.4, 2.05, -2.5); kotak(k, 0.35, 0.6, 0.02, "#e86e78", -1.4, 1.75, -2.49);
    // ---- isi kamar tambahan (look_gap.md: interior >= 12 jenis benda, deretan benda kecil di garis lantai-dinding) ----
    // plint (list bawah tembok) supaya sambungan lantai-dinding tidak polos
    const plint = mat("#cbbba0", 0.8);
    kotak(k, 6, 0.1, 0.03, plint, 0, 0.05, -2.51); kotak(k, 0.03, 0.1, 5.5, plint, -2.91, 0.05, -0.2);
    kotak(k, 0.03, 0.1, 2.2, plint, 2.91, 0.05, -1.9);
    // jam dinding
    const jam = tabung(k, 0.16, 0.03, "#fdfaf2", -0.9, 2.3, -2.5, 24); jam.rotation.x = Math.PI / 2;
    const bingkai = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.015, 6, 24), mat("#3a2a1e", 0.5)); bingkai.position.set(-0.9, 2.3, -2.49); k.add(bingkai);
    kotak(k, 0.012, 0.1, 0.005, "#222", -0.9, 2.34, -2.48); kotak(k, 0.07, 0.01, 0.005, "#222", -0.87, 2.3, -2.48);
    // rak dinding + buku & kaleng
    kotak(k, 0.9, 0.03, 0.2, kayuK, 1.0, 1.55, -2.42);
    ["#c0353a", "#2f5f6a", "#e8c45a", "#5b4a8a", "#3d6e8c", "#d9962f"].forEach((c, i) => kotak(k, 0.05, 0.2 + (i % 3) * 0.03, 0.15, c, 0.65 + i * 0.06, 1.67 + (i % 3) * 0.015, -2.42, (i % 2) * 0.05));
    tabung(k, 0.05, 0.12, "#b7bcc2", 1.3, 1.63, -2.42, 12);
    // pot tanaman di pojok + guling
    tabung(k, 0.16, 0.3, "#b5603a", -2.65, 0.15, -2.25, 14);
    const daunPot = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 1), mat(GAYA.daun, 0.9)); daunPot.position.set(-2.65, 0.55, -2.25); daunPot.scale.y = 1.3; daunPot.castShadow = true; k.add(daunPot);
    const guling = tabung(sofa, 0.1, 0.6, "#f0e2c8", 0.05, 0.52, -0.5, 14); guling.rotation.x = Math.PI / 2;
    // tumpukan kardus & stopkontak + kabel
    kotak(k, 0.45, 0.3, 0.35, "#b98a5a", 2.66, 0.15, -1.15, 0.08); kotak(k, 0.35, 0.22, 0.3, "#c79a68", 2.66, 0.41, -1.15, -0.12);
    kotak(k, 0.08, 0.1, 0.02, "#f4f1e6", 0.75, 0.35, -2.5); kotak(k, 0.02, 0.02, 0.35, "#1a1a1a", 0.75, 0.01, -2.33);
    // keset di depan pintu + sandal
    kotak(k, 0.5, 0.015, 0.7, "#8a6a4a", 2.6, 0.008, 1.6);
    kotak(k, 0.1, 0.02, 0.22, "#c0353a", 2.4, 0.01, 1.2, 0.3); kotak(k, 0.1, 0.02, 0.22, "#c0353a", 2.52, 0.01, 1.25, 0.1);
    // lampu dinding hangat (practical #1) di kiri, lampu meja kecil (practical #2) di dekat TV
    kotak(k, 0.12, 0.18, 0.08, "#e8dcc0", -2.9, 2.15, -1.0);
    lampuHangat(k, -2.84, 2.15, -1.0, 1.1, 3.5, 0.055);
    tabung(k, 0.06, 0.03, "#3a2a1e", -0.6, 0.515, -2.2, 12); tabung(k, 0.012, 0.28, "#3a2a1e", -0.6, 0.66, -2.2, 6);
    const kap = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.12, 16, 1, true), mat("#f3d9a8", 0.9, { side: THREE.DoubleSide, emissive: "#ffb45a", emissiveIntensity: 0.35 })); kap.position.set(-0.6, 0.82, -2.2); k.add(kap);
    lampuHangat(k, -0.6, 0.78, -2.2, 0.7, 2.5, 0.03);
    // sepeda BMX kecil (ikut keluar bersama CJ)
    this.sepeda = new THREE.Group(); k.add(this.sepeda);
    for (const x of [-0.28, 0.28]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 8, 24), mat("#1d1d22", 0.6)); r.position.set(x, 0.18, 0); r.castShadow = true; this.sepeda.add(r); }
    const rangka = kotak(this.sepeda, 0.56, 0.04, 0.04, GAYA.stkMerah, 0, 0.32, 0); rangka.rotation.z = 0.1;
    kotak(this.sepeda, 0.04, 0.22, 0.04, GAYA.stkMerah, -0.12, 0.28, 0); kotak(this.sepeda, 0.12, 0.03, 0.06, "#222", -0.12, 0.4, 0);
    kotak(this.sepeda, 0.04, 0.3, 0.04, GAYA.stkMerah, 0.26, 0.33, 0); kotak(this.sepeda, 0.03, 0.03, 0.3, "#333", 0.26, 0.48, 0);
    // sandal jepit (dipakai saat aku terseret, lepas sebelah)
    this.sandal = kotak(k, 0.1, 0.02, 0.22, "#3d6ec9", 0, -5, 0);
  }

  // ---------------- Set 2: gang kampung ----------------
  bangunGang() {
    const g = new THREE.Group(); g.position.x = X_GANG; this.root.add(g);
    const jalan = new THREE.Mesh(new THREE.PlaneGeometry(4, 30), bahan(texSemen("#8d8a84", 8), 2, 15, 0.95)); jalan.rotation.x = -Math.PI / 2; jalan.receiveShadow = true; g.add(jalan);
    const warnaRumah = ["#f2d3a2", "#cfe3c8", "#f4c4b0", "#d6d9f0", "#f6e6a8", "#e9c7d8"];
    for (let i = 0; i < 6; i++) {
      for (const sisi of [-1, 1]) {
        const z = -12 + i * 4.2, c = warnaRumah[(i + (sisi > 0 ? 3 : 0)) % 6];
        kotak(g, 1.2, 3 + (i % 2) * 0.6, 4, bahan(texTembok(c, i + 2), 2, 1.5, 0.95), sisi * 2.6, 1.5 + (i % 2) * 0.3, z);
        kotak(g, 0.05, 1.8, 0.9, "#7a4f2a", sisi * 1.98, 0.9, z + 0.6);   // pintu
        kotak(g, 1.6, 0.08, 4.2, "#a33a2a", sisi * 2.3, 3.2 + (i % 2) * 0.6, z); // atap
      }
    }
    // kabel listrik semrawut
    for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 5.4, 4), mat("#1a1a1a")); c.rotation.z = Math.PI / 2 + Math.sin(i) * 0.08; c.position.set(0, 3.4 + i * 0.07, -9 + i * 3.3); g.add(c); }
    // pohon mangga
    tabung(g, 0.15, 2.4, "#6b4a2b", 1.6, 1.2, -3); const daun = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 1), mat(GAYA.daun)); daun.position.set(1.6, 2.9, -3); daun.castShadow = true; g.add(daun);
    // motor parkir miring, gerobak sayur, ember tanaman
    const motor = new THREE.Group(); motor.position.set(-1.3, 0, 2); motor.rotation.y = 0.5; motor.rotation.z = 0.12; g.add(motor);
    kotak(motor, 0.3, 0.35, 1.2, GAYA.primary, 0, 0.5, 0); for (const z of [-0.5, 0.5]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 8, 20), mat("#1d1d22")); r.rotation.y = Math.PI / 2; r.position.set(0, 0.24, z); motor.add(r); }
    kotak(g, 1.0, 0.6, 0.7, "#5a9bd5", 1.3, 0.7, 5); for (let i = 0; i < 5; i++) kotak(g, 0.15, 0.15, 0.15, i % 2 ? "#4caf50" : "#e57a2c", 1.0 + i * 0.13, 1.08, 5);
    tabung(g, 0.18, 0.3, "#3a6fb0", -1.5, 0.15, -6); const tan = new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 0), mat(GAYA.daun)); tan.position.set(-1.5, 0.5, -6); g.add(tan);
  }

  // ---------------- Set 3: Warkop STK ----------------
  bangunWarkop() {
    const w = new THREE.Group(); w.position.x = X_WARKOP; this.root.add(w);
    const tanah = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), bahan(texSemen("#9a958c", 9), 14, 14, 0.95)); tanah.rotation.x = -Math.PI / 2; tanah.receiveShadow = true; w.add(tanah);
    const jalan = new THREE.Mesh(new THREE.PlaneGeometry(40, 5), bahan(texAspal(GAYA.aspal), 16, 2, 0.9)); jalan.rotation.x = -Math.PI / 2; jalan.position.set(0, 0.005, 6); jalan.receiveShadow = true; w.add(jalan);
    const lantai = new THREE.Mesh(new THREE.PlaneGeometry(9, 5.5), bahan(texSemen("#b9b3a7", 10), 4, 2.5, 0.8)); lantai.rotation.x = -Math.PI / 2; lantai.position.set(0, 0.01, -0.5); lantai.receiveShadow = true; w.add(lantai);
    // dinding belakang bercat kuning-hitam-merah + tiang
    const tembokKuning = bahan(texTembok(GAYA.stkKuning, 11), 3.5, 1.25, 0.9);
    kotak(w, 9, 3.2, 0.2, tembokKuning, 0, 1.6, -3.2);
    kotak(w, 9, 0.6, 0.22, GAYA.stkHitam, 0, 0.3, -3.19);
    kotak(w, 9, 0.18, 0.23, GAYA.stkMerah, 0, 0.68, -3.18);
    kotak(w, 0.2, 3.2, 5.5, tembokKuning, -4.5, 1.6, -0.5);
    for (const x of [-4.4, -1.5, 1.5, 4.4]) { kotak(w, 0.22, 3.0, 0.22, GAYA.stkHitam, x, 1.5, 2.1); kotak(w, 0.24, 0.3, 0.24, GAYA.stkMerah, x, 0.15, 2.1); }
    // atap seng (sedikit miring)
    const atap = kotak(w, 9.6, 0.06, 6.2, bahan(texSeng(), 1, 6, 0.5, { metalness: 0.3 }), 0, 3.25, -0.5); atap.rotation.x = 0.06;
    // papan nama di balok depan (menghadap jalan)
    kotak(w, 9.2, 0.5, 0.25, GAYA.stkHitam, 0, 3.0, 2.15);
    const papan = kanvas(1024, 430, (g) => gambarPapan(g, 0));
    this.papan = { cv: papan.cv, t: papan.t, nyala: 0 };
    const papanM = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.09), new THREE.MeshStandardMaterial({ map: papan.t, roughness: 0.6, emissive: "#ffffff", emissiveMap: papan.t, emissiveIntensity: 0.15 }));
    papanM.position.set(0, 3.75, 2.3); w.add(papanM);
    kotak(w, 2.8, 1.25, 0.1, GAYA.stkHitam, 0, 3.75, 2.24);
    // meja panjang + bangku panjang + kursi plastik merah
    // meja panjang RENDAH & ramping (versi 1 terlalu besar menutupi tokoh)
    // meja panjang rendah MEMANJANG KE ARAH KAMERA (z -2,15 .. 0,45), tokoh berdiri di kiri-kanan, CJ di ujung jauh
    const kayuW = bahan(texKayu(GAYA.kayu, 3, 12), 1, 1, 0.65);
    kotak(w, 0.55, 0.05, 2.6, kayuW, 0, 0.42, -0.85);
    for (const x of [-0.24, 0.24]) for (const z of [-2.1, 0.4]) kotak(w, 0.05, 0.4, 0.05, "#7a4f2a", x, 0.2, z);
    for (const x of [3.2, 3.7]) { kotak(w, 0.42, 0.05, 0.42, GAYA.stkMerah, x, 0.42, 0.9); kotak(w, 0.42, 0.4, 0.05, GAYA.stkMerah, x, 0.64, 0.7); }
    // gelas-gelas di meja (dipakai saat "ngopi" serempak & ketukan)
    const tempatGelas: [number, number][] = [[0, -1.95], [-0.16, -1.65], [0.16, -1.45], [-0.16, -0.95], [0.16, -0.7], [-0.16, -0.25], [0.16, 0.05]];
    for (let i = 0; i < 7; i++) {
      const gl = new THREE.Group(); gl.position.set(tempatGelas[i][0], 0.445, tempatGelas[i][1]); w.add(gl); this.gelasWarkop.push(gl);
      tabung(gl, 0.045, 0.12, mat("#e8f2f4", 0.1, { transparent: true, opacity: 0.45 }), 0, 0.06, 0, 8);
      tabung(gl, 0.04, 0.08, i === 2 ? "#c9893a" : "#3b2416", 0, 0.04, 0, 8);
    }
    // etalase gorengan + renteng sachet kopi + termos + toples
    kotak(w, 1.8, 0.9, 0.6, mat("#dfe9ee", 0.15, { transparent: true, opacity: 0.5 }), -2.6, 0.95, -2.75);
    kotak(w, 1.8, 0.5, 0.6, "#c0353a", -2.6, 0.25, -2.75);
    for (let i = 0; i < 8; i++) kotak(w, 0.12, 0.05, 0.1, "#d9962f", -3.3 + i * 0.2, 0.95, -2.75, i * 0.3);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) kotak(w, 0.11, 0.16, 0.01, ["#c0353a", "#3a2a1e", "#e8c45a", "#2f5f6a"][r], 0.4 + r * 0.32, 2.6 - i * 0.17, -3.06);
    tabung(w, 0.1, 0.4, "#c0353a", 1.9, 1.1, -2.9); tabung(w, 0.12, 0.22, "#e9e4d6", 2.3, 1.0, -2.9);
    kotak(w, 1.6, 0.06, 0.4, kayuW, 2.1, 0.88, -2.95);
    // papan menu tulisan tangan (tanpa merek)
    const menu = kanvas(256, 320, (g) => { g.fillStyle = "#1d2b22"; g.fillRect(0, 0, 256, 320); g.fillStyle = "#f4f1e6"; g.font = `600 30px ${GAYA.font}`;
      ["Kopi hitam", "Kopi susu", "Es teh", "Mi rebus"].forEach((t, i) => g.fillText(t, 22, 70 + i * 62)); });
    const menuM = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.0), new THREE.MeshStandardMaterial({ map: menu.t, roughness: 0.9 })); menuM.position.set(-0.6, 2.0, -3.08); w.add(menuM);
    // TV kecil di pojok (pintu pulang para tokoh)
    kotak(w, 0.9, 0.06, 0.5, kayuW, -3.6, 2.05, -2.85);
    kotak(w, 0.7, 0.5, 0.45, "#2b2b31", -3.6, 2.33, -2.85);
    this.tvKecilLayar = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.38), new THREE.MeshStandardMaterial({ color: "#2a3a70", emissive: "#6a8cff", emissiveIntensity: 0.4 }));
    this.tvKecilLayar.position.set(-3.6, 2.34, -2.62); w.add(this.tvKecilLayar);
    this.tvKecilCahaya.position.set(X_WARKOP - 3.6, 2.3, -2.2);
    // kipas gantung
    const kg = new THREE.Group(); kg.position.set(1.2, 3.0, -0.5); w.add(kg); this.kipasGantung = kg;
    for (let i = 0; i < 3; i++) { const b = kotak(kg, 0.7, 0.02, 0.12, "#e9e4d6", 0.35, 0, 0); b.geometry.translate(0, 0, 0); const p = new THREE.Group(); p.rotation.y = (i * Math.PI * 2) / 3; p.add(b); kg.add(p); }
    // bohlam kuning (menyala saat "Hasil rapat")
    for (let i = 0; i < 4; i++) {
      const x = -2.4 + i * 1.6;
      tabung(w, 0.006, 0.45, "#222", x, 2.95, -0.2, 4);
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), new THREE.MeshStandardMaterial({ color: "#fff1c0", emissive: "#ffcf6a", emissiveIntensity: 0 }));
      m.position.set(x, 2.68, -0.2); w.add(m);
      const l = new THREE.PointLight("#ffc66a", 0, 5, 1.6); l.position.set(X_WARKOP + x, 2.6, -0.2); this.root.add(l);
      this.bohlam.push({ m, l });
    }
    // motor-motor parkir di depan
    for (let i = 0; i < 4; i++) { const m = new THREE.Group(); m.position.set(-3.5 + i * 1.4, 0, 3.6); m.rotation.y = 0.35; w.add(m);
      kotak(m, 0.3, 0.35, 1.2, ["#2f5f6a", GAYA.primary, "#1d1d22", "#e8e8e8"][i], 0, 0.5, 0); }
    // rumah seberang (latar buram)
    for (let i = 0; i < 6; i++) kotak(w, 3.2, 3 + (i % 3) * 0.8, 2, bahan(texTembok(["#f2d3a2", "#cfe3c8", "#f4c4b0", "#d6d9f0", "#f6e6a8", "#e9c7d8"][i], 20 + i), 2, 2, 0.95), -9 + i * 3.6, 1.6, 11);
    // ---- isi warkop tambahan: bangku panjang, galon, krat botol, tempat sampah, sandal, pot, lampu hias ----
    kotak(w, 1.8, 0.05, 0.35, kayuW, 3.3, 0.42, -2.3); for (const x of [2.5, 4.1]) kotak(w, 0.05, 0.4, 0.3, "#7a4f2a", x, 0.2, -2.3);
    tabung(w, 0.15, 0.45, mat("#6fb3e0", 0.15, { transparent: true, opacity: 0.75 }), 4.05, 0.85, -2.85, 16); kotak(w, 0.4, 0.62, 0.4, "#2d2d33", 4.05, 0.31, -2.85);
    for (let i = 0; i < 3; i++) kotak(w, 0.45, 0.28, 0.32, ["#c0353a", "#2f5f6a", "#c0353a"][i], -4.0, 0.14 + i * 0.29, -1.6, i * 0.06);
    tabung(w, 0.18, 0.5, "#2f6a3a", 1.2, 0.25, 1.85, 14);
    for (let i = 0; i < 5; i++) kotak(w, 0.1, 0.02, 0.22, ["#3d6ec9", "#c0353a", "#2d2d33", "#e8c45a", "#3d6ec9"][i], 0.6 + i * 0.16, 0.012, 2.4 + (i % 2) * 0.1, i * 0.4);
    tabung(w, 0.2, 0.4, "#b5603a", 4.75, 0.2, 2.0, 14);
    const daunW = new THREE.Mesh(new THREE.IcosahedronGeometry(0.4, 1), mat(GAYA.daun, 0.9)); daunW.position.set(4.75, 0.7, 2.0); daunW.castShadow = true; w.add(daunW);
    // lampu hias kecil berderet di balok depan (aksen terang kecil + bloom; tanpa cahaya titik supaya ringan)
    const kabelHias = tabung(w, 0.005, 8.6, "#1a1a1a", 0, 2.72, 2.3, 4); kabelHias.rotation.z = Math.PI / 2; kabelHias.castShadow = false;
    for (let i = 0; i < 18; i++) {
      const x = -4.2 + i * 0.494, kendur = -0.08 * Math.sin(((i % 6) / 5) * Math.PI);
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), new THREE.MeshStandardMaterial({ color: "#fff1c0", emissive: ["#ffc36a", "#ff8a5a", "#ffe08a"][i % 3], emissiveIntensity: 2.6 }));
      b.position.set(x, 2.66 + kendur, 2.3); w.add(b);
    }
    // pohon di samping warkop
    tabung(w, 0.18, 2.6, "#6b4a2b", 5.6, 1.3, 1.5); const daun = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 1), mat(GAYA.daun)); daun.position.set(5.6, 3.2, 1.5); daun.castShadow = true; w.add(daun);
  }

  // ---------------- efek 3D: bintang wanted, panah giliran, label harga, kepingan piksel ----------------
  bangunEfek() {
    const bentuk = new THREE.Shape();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.045 : 0.1, a = (i / 10) * Math.PI * 2 + Math.PI / 2; const x = Math.cos(a) * r, y = Math.sin(a) * r; if (i) bentuk.lineTo(x, y); else bentuk.moveTo(x, y); }
    const gb = new THREE.ExtrudeGeometry(bentuk, { depth: 0.02, bevelEnabled: false });
    for (let i = 0; i < 5; i++) {
      const s = new THREE.Mesh(gb, new THREE.MeshStandardMaterial({ color: GAYA.accent, emissive: "#ffb000", emissiveIntensity: 0.6, transparent: true }));
      s.position.x = (i - 2) * 0.22; this.bintang.add(s);
    }
    this.root.add(this.bintang);
    const kerucut = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 4), new THREE.MeshStandardMaterial({ color: GAYA.accent, emissive: "#ffb000", emissiveIntensity: 0.5 }));
    kerucut.rotation.x = Math.PI; this.panah.add(kerucut); this.root.add(this.panah);
    for (let i = 0; i < 2; i++) {
      const lg = new THREE.Group();
      const tali = tabung(lg, 0.004, 0.22, "#333", 0, -0.11, 0, 4); tali.castShadow = false;
      const harga = kanvas(256, 150, (c) => { c.fillStyle = "#ff8a2a"; c.fillRect(0, 0, 256, 150); c.fillStyle = "#fff8ec"; c.beginPath(); c.arc(28, 75, 12, 0, 7); c.fill();
        c.fillStyle = GAYA.dark; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `800 74px ${GAYA.font}`; c.fillText(i ? "$79.99" : "$69.99", 140, 80); });
      const kartu = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.176), new THREE.MeshStandardMaterial({ map: harga.t, roughness: 0.7, side: THREE.DoubleSide })); kartu.position.y = -0.3; lg.add(kartu);
      this.label.push(lg); this.root.add(lg);
    }
    this.piksel = new THREE.InstancedMesh(new THREE.BoxGeometry(0.035, 0.035, 0.035), new THREE.MeshStandardMaterial({ color: "#5fbf5a", emissive: "#2f7d34", emissiveIntensity: 0.3 }), 60);
    this.piksel.castShadow = true; this.root.add(this.piksel);
    // debu halus melayang di cahaya (look_gap.md fix 7: partikel di ~90 % shot referensi); posisinya diatur per frame
    this.debu = new THREE.InstancedMesh(new THREE.SphereGeometry(0.006, 5, 4), new THREE.MeshBasicMaterial({ color: "#fff2d0", transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }), 90);
    this.debu.frustumCulled = false; this.root.add(this.debu);
  }

  /** gambar ulang papan nama bila tingkat nyala SEDULUR berubah */
  setPapan(nyala: number) {
    const n = Math.round(nyala * 20) / 20;
    if (n === this.papan.nyala) return;
    this.papan.nyala = n; gambarPapan(this.papan.cv.getContext("2d")!, n); this.papan.t.needsUpdate = true;
  }

  /** cahaya per set & waktu: kamar siang, gang menjelang sore, warkop sore keemasan -> senja ungu */
  setCahaya(set: NamaSet, detik: number) {
    // Disetel untuk tone map NEUTRAL + cahaya lingkungan (IBL), lihat references/reports/lighting.md di skill:
    // bayangan hangat (bukan abu-abu), langit biru jenuh di atas dan pucat di cakrawala, kabut = warna cakrawala.
    const cx = set === "kamar" ? X_KAMAR : set === "gang" ? X_GANG : X_WARKOP;
    const senja = set === "warkop" ? Math.min(1, Math.max(0, (detik - 60) / 8)) : 0;
    const sore = set === "kamar" ? 0 : set === "gang" ? 0.5 : 1;
    const sunCol = new THREE.Color("#fff3e2").lerp(new THREE.Color("#ffc27a"), sore).lerp(new THREE.Color("#c58cff"), senja * 0.6);
    this.sun.color.copy(sunCol);
    this.sun.intensity = (set === "kamar" ? 2.4 : 2.7) * (1 - 0.55 * senja);
    const tinggi = set === "kamar" ? 7 : 4.5 - 2.5 * senja;
    this.sun.position.set(cx + (set === "kamar" ? 6 : 7), tinggi, set === "kamar" ? 2.5 : 5);
    this.sun.target.position.set(cx, 0, -0.5);
    // langit memantul (biru) dari atas, pantulan lantai HANGAT dari bawah: sisi bayangan tetap berwarna
    this.hemi.intensity = (set === "kamar" ? 0.8 : 0.6) * (1 - 0.4 * senja);
    this.hemi.color.set(new THREE.Color("#cfe4ff").lerp(new THREE.Color("#8a6cff"), senja));
    this.hemi.groundColor.set(new THREE.Color("#a07c62").lerp(new THREE.Color("#6a4a7a"), senja));
    this.amb.intensity = set === "kamar" ? 0.18 : 0.1;
    this.envKuat = (set === "kamar" ? 0.5 : 0.38) * (1 - 0.5 * senja);
    const atas = new THREE.Color("#2f86ef").lerp(new THREE.Color("#ffb36b"), sore * 0.4).lerp(new THREE.Color("#4b2f8a"), senja);
    const bawah = new THREE.Color("#d4e8fb").lerp(new THREE.Color("#ffd9a0"), sore).lerp(new THREE.Color("#ff8a6a"), senja);
    this.langitU.atas.value.copy(atas); this.langitU.bawah.value.copy(bawah);
    this.langit.position.set(cx, 0, 0);
    this.kabut.color.copy(bawah);
    this.kabut.near = set === "kamar" ? 40 : 14; this.kabut.far = set === "kamar" ? 120 : 60;
  }
}

// Tokoh kartu 2D chibi (digambar toon.ts di canvas) yang berdiri di dunia 3D, menerima cahaya & bayangan,
// dan selalu menghadap kamera (putar sumbu Y saja). Semua tokoh orisinal.
import * as THREE from "three";
import { texBlob } from "./tekstur";
import { Pen, bodyFront, INK, type Outfit, type FrontOpts } from "./toon";

export const SU = 0.00216; // meter per unit desain (1000 unit = 2,16 m), lalu diskalakan per tokoh
const K = 0.7; // piksel canvas per unit desain (diturunkan dari 0,9 agar gambar ulang lebih ringan)
const TOP = 180; // ruang di atas kepala (rambut, tangan terangkat)
// kanvas: atas = y desain -TOP, bawah = y desain 1000; telapak kaki (y 975) diletakkan di y = 0 lokal
const GEO = (() => {
  const g = new THREE.PlaneGeometry(600 * SU, (1000 + TOP) * SU);
  g.translate(0, ((1000 + TOP) / 2 - 25) * SU, 0);
  return g;
})();
const BLOB_GEO = new THREE.PlaneGeometry(260 * SU, 170 * SU);
/** blob mengalikan warna lantai yang sudah tergambar (putih = tak berubah): digambar setelah lantai, sebelum kartu */
const BLOB_MAT = new THREE.MeshBasicMaterial({
  map: texBlob(), depthWrite: false, toneMapped: false, fog: false,
  blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor,
  polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide,
});
GEO.computeBoundingBox();

const kulit = { sawo: "#C68A5E", gelap: "#7A4A2E", cokelat: "#6e4329", terang: "#EBC9A8", kuning: "#f0cfb0", merah: "#f2c2a8", sawoMuda: "#b98a64", warkop: "#a8754f" };

/** ukuran chibi (±2,5 kepala): build "kid" + skala per tokoh (Tegar = 1,0) */
/** Pemeran "Hitung Mundur Ngelag" (semua orisinal, gambar sendiri):
 *  aku     : Tegar, kemeja putih + dasi navy, rambut cokelat tua belah tengah
 *  warkop  : Cak Warkop dari ep. 1 (kaos krem, kumis)
 *  pakrt   : Pak RT, peci hitam, kemeja batik cokelat, sarung hijau, kumis tipis, badan gemuk
 *  ibu     : ibu berdaster merah muda + kerudung
 *  bapak   : bapak berkaos abu + sarung biru tosca
 *  bocah   : bocah berkaos biru (topi kerucut tahun baru = benda 3D di atas kepala)
 *  mbak    : mbak berjaket ungu, rambut dicepol */
export const OUTFIT: Record<string, Outfit> = {
  aku: { jacket: "#f4f4f2", pants: "#3a3f4a", boots: "#4b4b52", hat: "hair", hair: "#4A2C1A", skin: kulit.sawo, tie: "#1F2A5A", build: "kid" },
  warkop: { jacket: "#f1e7c4", pants: "#46505e", boots: "#6b5a48", hat: "hair", hair: "#1b1410", moustache: "#1b1410", skin: kulit.warkop, build: "stout" },
  pakrt: { jacket: "#8a5a32", shirtBatik: "#3d2414", pants: "#2d3a2f", boots: "#3a2a20", hat: "peci", cap: "#1c1a1e", moustache: "#1b1410", jarik: "#3f7a4a", skin: kulit.warkop, build: "stout" },
  ibu: { jacket: "#e58aa8", pants: "#c86a8a", boots: "#7a4a5a", hat: "hijab", cap: "#7a3a6a", jarik: "#d77fa0", jarikPlain: true, skin: kulit.sawoMuda, build: "kid" },
  bapak: { jacket: "#b9b4a8", pants: "#2f3a44", boots: "#4a3a2a", hat: "hair", hair: "#2a2420", hairTop: 0.3, jarik: "#2f6a7a", skin: kulit.sawo, build: "stout" },
  bocah: { jacket: "#3d8ad9", pants: "#2d3a55", boots: "#f4f4f2", hat: "hair", hair: "#1a1412", hairTop: 0.3, skin: kulit.sawo, build: "kid" },
  mbak: { jacket: "#6a4fc9", pants: "#2d2d33", boots: INK, hat: "hair", hair: "#1a1412", hairdo: "bun", skin: kulit.terang, build: "kid" },
};

/** skala tokoh (Tegar = 0,62 x 1,2 seperti ep. 1); bocah lebih kecil */
const UKURAN: Record<string, number> = { aku: 0.62, warkop: 0.66, pakrt: 0.66, ibu: 0.6, bapak: 0.63, bocah: 0.46, mbak: 0.6 };
export const SKALA: Record<string, number> = Object.fromEntries(Object.entries(UKURAN).map(([k, v]) => [k, v * 1.2]));

export class Kartu {
  mesh: THREE.Mesh;
  mat: THREE.MeshLambertMaterial;
  cv: HTMLCanvasElement;
  tex: THREE.CanvasTexture;
  key = "";
  blob: THREE.Mesh;
  constructor(parent: THREE.Object3D, public o: Outfit, public skala: number) {
    this.cv = document.createElement("canvas");
    this.cv.width = Math.round(600 * K);
    this.cv.height = Math.round((1000 + TOP) * K);
    this.tex = new THREE.CanvasTexture(this.cv);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = 8;
    // emissiveMap = gambar tokoh sendiri, sedikit: wajah tetap terang di bawah bayangan (lighting.md bagian 5:
    // kepala referensi tidak pernah lebih gelap dari V .86), tapi tetap ikut warna cahaya adegan
    this.mat = new THREE.MeshLambertMaterial({ map: this.tex, alphaTest: 0.5, side: THREE.DoubleSide, emissive: "#ffffff", emissiveMap: this.tex, emissiveIntensity: 0.3 }); // malam: wajah tetap terbaca (ep. 1 siang = 0,14)
    this.mesh = new THREE.Mesh(GEO, this.mat);
    // bayangan kontak lembut di bawah kaki (lighting.md 10 #5): tokoh "menapak", tidak melayang
    this.blob = new THREE.Mesh(BLOB_GEO, BLOB_MAT);
    this.blob.rotation.x = -Math.PI / 2; this.blob.renderOrder = 0.5; this.mesh.add(this.blob);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = false;
    this.mesh.renderOrder = 1;
    parent.add(this.mesh);
  }
  /** gambar ulang hanya bila pose/ekspresi berubah */
  draw(opts: FrontOpts) {
    const key = JSON.stringify(opts);
    if (key === this.key) return;
    this.key = key;
    const g = this.cv.getContext("2d")!;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, this.cv.width, this.cv.height);
    g.setTransform(K, 0, 0, K, 0, TOP * K);
    bodyFront(new Pen(g), this.o, opts);
    g.setTransform(1, 0, 0, 1, 0, 0);
    this.tex.needsUpdate = true;
  }
  /** berdiri di (x, y, z), kartu diputar menghadap kamera; sx/sy = squash & stretch */
  place(x: number, y: number, z: number, cam: THREE.Camera, sx = 1, sy = 1, roll = 0) {
    this.mesh.position.set(x, y, z);
    this.mesh.rotation.set(0, Math.atan2(cam.position.x - x, cam.position.z - z), roll);
    this.mesh.scale.set(this.skala * sx, this.skala * sy, this.skala);
    // blob tetap di lantai walau tokoh melompat; mengecil & memudar saat tinggi, disembunyikan saat berputar (tersedot)
    const naik = Math.max(0, y), kecil = Math.max(0.35, 1 - naik / 1.2);
    this.blob.visible = Math.abs(roll) < 0.05 && naik < 1.5;
    this.blob.position.set(0, (0.004 - naik) / (this.skala * sy), 0);
    this.blob.scale.setScalar(kecil);
  }
  /** tinggi ubun-ubun (m) di atas kaki, untuk menaruh benda di atas kepala (build kid ±600 unit) */
  get tinggi() {
    return 610 * SU * this.mesh.scale.y;
  }
}

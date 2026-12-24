// Tokoh kartu 2D chibi (digambar toon.ts di canvas) yang berdiri di dunia 3D, menerima cahaya & bayangan,
// dan selalu menghadap kamera (putar sumbu Y saja). Semua tokoh GTA = parodi chibi gambar sendiri, tanpa logo.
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
/** Ciri khas wajah & kostum (parodi chibi gambar sendiri, tanpa logo, bukan jiplakan artwork resmi):
 *  CJ       : rambut cepak sangat pendek, kumis tipis + jenggot kecil di dagu, singlet putih, jin biru, sepatu putih
 *  Niko     : rambut pendek cokelat tua, brewok tipis, kantung mata (lelah), jaket cokelat di atas kaos abu
 *  Michael  : rambut beruban disisir ke belakang, kerut dahi, kantung mata, kemeja biru muda, celana krem
 *  Franklin : rambut cepak, jenggot kecil di dagu, kaos hijau, jin, sepatu putih
 *  Trevor   : botak di atas dengan rambut tipis di samping, bekas luka di kepala, brewok kusam, mata lelah, kaos putih kotor
 *  Lucia    : rambut hitam panjang dikepang, anting bulat emas, atasan hitam, jin
 *  Jason    : rambut pendek, brewok tebal + kumis, kaos abu, celana gelap */
export const OUTFIT: Record<string, Outfit> = {
  aku: { jacket: "#f4f4f2", pants: "#3a3f4a", boots: "#4b4b52", hat: "hair", hair: "#4A2C1A", skin: kulit.sawo, tie: "#1F2A5A", build: "kid" },
  cj: { jacket: "#f7f7f2", pants: "#3B5BA9", boots: "#f4f4f2", hat: "hair", hair: "#17120f", hairTop: 0.22, skin: kulit.gelap, moustache: "#17120f", goatee: "#17120f", build: "kid" },
  niko: { jacket: "#6b4a2e", pants: "#2d2d33", boots: INK, hat: "hair", hair: "#3b2a1e", hairTop: 0.3, skin: kulit.terang, stubble: "#3b2a1e", eyebags: true, build: "kid" },
  michael: { jacket: "#a9c8e8", pants: "#d9c9a3", boots: "#3a2a20", hat: "hair", hair: "#a9a5a0", hairTop: 0.36, skin: kulit.kuning, wrinkles: true, eyebags: true, stubble: "#8a8580", build: "kid" },
  franklin: { jacket: "#3E9B4F", pants: "#3b5b9a", boots: "#f4f4f2", hat: "hair", hair: "#151210", hairTop: 0.22, skin: kulit.cokelat, goatee: "#151210", build: "kid" },
  trevor: { jacket: "#e9e4d6", pants: "#5c6f8f", boots: "#5a4636", skin: kulit.merah, sideHair: "#6b5040", scar: true, stubble: "#6b5040", eyebags: true, build: "kid" },
  lucia: { jacket: "#1f1f24", pants: "#4466a0", boots: INK, hat: "hair", hair: "#141012", hairdo: "braid", earrings: "#e8c45a", skin: kulit.sawoMuda, build: "kid" },
  jason: { jacket: "#8b8f95", pants: "#3c4a63", boots: "#3a2a20", hat: "hair", hair: "#3a2a1e", hairTop: 0.3, moustache: "#3a2a1e", stubble: "#3a2a1e", skin: kulit.kuning, build: "kid" },
  warkop: { jacket: "#f1e7c4", pants: "#46505e", boots: "#6b5a48", hat: "hair", hair: "#1b1410", moustache: "#1b1410", skin: kulit.warkop, build: "stout" },
  mhs: { jacket: "#5b6cd1", pants: "#2e3442", boots: "#f4f4f2", hat: "hair", hair: "#1a1412", glasses: true, skin: kulit.sawo, build: "kid" },
  bapak1: { jacket: "#c98a3d", shirtBatik: "#6b3a1e", pants: "#3a3a40", boots: "#4a3a2a", hat: "hair", hair: "#2a2420", skin: kulit.warkop, build: "stout" },
  bapak2: { jacket: "#3d6e8c", pants: "#3a3a40", boots: "#4a3a2a", hat: "cap", cap: "#c0353a", skin: kulit.sawo, build: "stout" },
  pengamen: { jacket: "#8c3b4a", pants: "#2d2d33", boots: INK, hat: "cap", cap: "#2f5f6a", skin: kulit.sawo, build: "kid" },
};

/** skala tokoh (diperbesar ×1,2 dari versi pertama supaya tokoh lebih jelas terhadap set) */
const UKURAN: Record<string, number> = {
  aku: 0.62, cj: 0.68, niko: 0.65, michael: 0.68, franklin: 0.65, trevor: 0.65, lucia: 0.62, jason: 0.68, warkop: 0.66,
  mhs: 0.6, bapak1: 0.6, bapak2: 0.6, pengamen: 0.6,
};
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
    this.mat = new THREE.MeshLambertMaterial({ map: this.tex, alphaTest: 0.5, side: THREE.DoubleSide, emissive: "#ffffff", emissiveMap: this.tex, emissiveIntensity: 0.14 });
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

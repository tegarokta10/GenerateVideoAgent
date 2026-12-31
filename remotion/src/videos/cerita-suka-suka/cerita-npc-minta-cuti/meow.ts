// Tokoh Meowtroblast (milik Tegar) sebagai kartu 2D yang berdiri di dunia 3D, menghadap kamera, menerima cahaya:
// - Monster Meow: kucing hitam pekat, 2 mata putih bulat beda ukuran, kaki melengkung (dari MonsterMeow-single.png)
// - Peluru: bintang oranye bertepi cokelat (dari BulletgameMeow.png), diberi mata kecil & tangan garis supaya bisa berakting
import * as THREE from "three";
import { GAYA } from "./gaya";
import { texBlob } from "./tekstur";

const BLOB = new THREE.MeshBasicMaterial({
  map: texBlob(), depthWrite: false, toneMapped: false, fog: false,
  blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor,
  polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide,
});

export type PoseMeow = {
  kedip?: number; talk?: number; lihat?: number; kacamata?: number; plester?: boolean; tunjuk?: number; tunjukAtas?: boolean;
  geleng?: number; ekspresi?: "datar" | "senang" | "kesal";
};
export type PosePeluru = {
  kedip?: number; talk?: number; lihat?: number; ekspresi?: "datar" | "senang" | "sedih" | "kesal" | "kaget";
  lipat?: boolean; handuk?: boolean; helm?: boolean; keringat?: boolean; lambai?: number;
};

/** kartu gambar umum: kanvas -> tekstur, bidang berdiri di y = 0 lokal, blob bayangan di kaki */
class KartuGambar<P> {
  mesh: THREE.Mesh; mat: THREE.MeshLambertMaterial; cv: HTMLCanvasElement; tex: THREE.CanvasTexture; blob: THREE.Mesh; key = "";
  constructor(parent: THREE.Object3D, public lebar: number, public tinggi: number, px: number, private gambar: (g: CanvasRenderingContext2D, W: number, H: number, p: P) => void) {
    this.cv = document.createElement("canvas"); this.cv.width = px; this.cv.height = Math.round((px * tinggi) / lebar);
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    this.mat = new THREE.MeshLambertMaterial({ map: this.tex, alphaTest: 0.5, side: THREE.DoubleSide, emissive: "#ffffff", emissiveMap: this.tex, emissiveIntensity: 0.32 });
    const geo = new THREE.PlaneGeometry(lebar, tinggi); geo.translate(0, tinggi / 2, 0);
    this.mesh = new THREE.Mesh(geo, this.mat); this.mesh.castShadow = true; this.mesh.renderOrder = 1;
    this.blob = new THREE.Mesh(new THREE.PlaneGeometry(lebar * 0.9, lebar * 0.55), BLOB);
    this.blob.rotation.x = -Math.PI / 2; this.blob.renderOrder = 0.5; this.mesh.add(this.blob);
    parent.add(this.mesh);
  }
  draw(p: P) {
    const key = JSON.stringify(p); if (key === this.key) return; this.key = key;
    const g = this.cv.getContext("2d")!; g.clearRect(0, 0, this.cv.width, this.cv.height);
    this.gambar(g, this.cv.width, this.cv.height, p); this.tex.needsUpdate = true;
  }
  /** berdiri di (x, y, z) menghadap kamera; lantai di yLantai untuk blob; sx/sy = squash & stretch */
  place(x: number, y: number, z: number, cam: THREE.Camera, yLantai: number, sx = 1, sy = 1, roll = 0) {
    this.mesh.position.set(x, y, z);
    this.mesh.rotation.set(0, Math.atan2(cam.position.x - x, cam.position.z - z), roll);
    this.mesh.scale.set(sx, sy, 1);
    const naik = Math.max(0, y - yLantai);
    this.blob.visible = Math.abs(roll) < 0.1 && naik < this.tinggi * 2;
    this.blob.position.set(0, (0.002 - naik) / sy, 0);
    this.blob.scale.setScalar(Math.max(0.35, 1 - naik / (this.tinggi * 2)));
  }
}

const garisTepi = (g: CanvasRenderingContext2D, w: number) => { g.lineWidth = w; g.strokeStyle = GAYA.dark; g.lineJoin = "round"; g.lineCap = "round"; g.stroke(); };

/** Monster Meow (tinggi ±0,25 m) */
export class KartuMeow extends KartuGambar<PoseMeow> {
  constructor(parent: THREE.Object3D) {
    super(parent, 0.24, 0.3, 360, (g, W, H, p) => {
      const s = W / 240; g.save(); g.scale(s, s); // ruang desain 240 x 300
      const gl = p.geleng ?? 0;
      // kaki melengkung (dua lengkung tebal seperti gambar asli)
      g.fillStyle = GAYA.meow;
      for (const sisi of [-1, 1]) {
        g.beginPath(); g.moveTo(120 + sisi * 22, 190); g.quadraticCurveTo(120 + sisi * 70, 205, 120 + sisi * 52, 288);
        g.lineTo(120 + sisi * 28, 288); g.quadraticCurveTo(120 + sisi * 40, 225, 120 + sisi * 8, 200); g.closePath(); g.fill(); garisTepi(g, 5);
      }
      // sandal jepit di bawah kaki
      g.fillStyle = "#3d6ec9"; for (const sisi of [-1, 1]) { g.beginPath(); g.ellipse(120 + sisi * 40, 292, 22, 6, 0, 0, Math.PI * 2); g.fill(); garisTepi(g, 3); }
      // kepala + badan (bentuk kucing dengan telinga)
      g.save(); g.translate(120 + gl * 6, 0);
      g.beginPath(); g.moveTo(-95, 120); g.lineTo(-92, 20); g.lineTo(-55, 62); g.quadraticCurveTo(0, 48, 55, 62); g.lineTo(98, 18); g.lineTo(100, 125);
      g.quadraticCurveTo(105, 205, 0, 210); g.quadraticCurveTo(-110, 205, -95, 120); g.closePath(); g.fillStyle = GAYA.meow; g.fill(); garisTepi(g, 6);
      // mata putih beda ukuran (bergerak ke arah lihat), kedip = menyipit
      const lx = (p.lihat ?? 0) * 6, k = 1 - 0.9 * (p.kedip ?? 0);
      g.fillStyle = "#ffffff";
      g.beginPath(); g.ellipse(-35 + lx, 120, 17, 22 * k, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(28 + lx, 112, 26, 31 * k, 0, 0, Math.PI * 2); g.fill();
      if (p.ekspresi === "kesal") { g.strokeStyle = "#ffffff"; g.lineWidth = 5; g.beginPath(); g.moveTo(-55, 88); g.lineTo(-18, 98); g.moveTo(55, 80); g.lineTo(10, 90); g.stroke(); }
      // kacamata hitam (0 = di dahi, 1 = di mata)
      const km = p.kacamata ?? 0;
      if (km > 0) {
        const y = 75 + 40 * km; g.fillStyle = "#0a0a0c"; g.strokeStyle = "#5a5a66"; g.lineWidth = 4;
        g.beginPath(); g.roundRect(-62, y, 50, 34, 10); g.fill(); g.stroke(); g.beginPath(); g.roundRect(0, y - 4, 60, 38, 10); g.fill(); g.stroke();
        g.beginPath(); g.moveTo(-12, y + 12); g.lineTo(0, y + 10); g.stroke();
        g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(-55, y + 5, 14, 6); g.fillRect(8, y + 2, 16, 6);
      }
      // mulut bicara (garis putih kecil)
      const t = p.talk ?? 0; g.fillStyle = "#ffffff";
      if (t > 0.05) { g.beginPath(); g.ellipse(0, 165, 12, 3 + 9 * t, 0, 0, Math.PI * 2); g.fill(); }
      else if (p.ekspresi === "senang") { g.strokeStyle = "#ffffff"; g.lineWidth = 4; g.beginPath(); g.arc(0, 158, 12, 0.2, Math.PI - 0.2); g.stroke(); }
      // plester di kepala (bekas ditembak)
      if (p.plester) { g.save(); g.translate(-50, 52); g.rotate(-0.5); g.fillStyle = "#f2c9a0"; g.beginPath(); g.roundRect(-26, -9, 52, 18, 7); g.fill(); garisTepi(g, 3);
        g.fillStyle = "#e0ae80"; g.fillRect(-8, -7, 16, 14); g.restore(); }
      g.restore();
      // lengan kecil menunjuk (muncul dari sisi badan)
      const tj = p.tunjuk ?? 0;
      if (tj > 0) { g.strokeStyle = GAYA.meow; g.lineWidth = 14; g.lineCap = "round"; g.beginPath(); g.moveTo(195, 170);
        g.lineTo(195 + 30 * tj, p.tunjukAtas ? 170 - 70 * tj : 170 - 15 * tj); g.stroke(); }
      g.restore();
    });
  }
}

/** Peluru bintang (tinggi ±0,08 m) */
export class KartuPeluru extends KartuGambar<PosePeluru> {
  constructor(parent: THREE.Object3D) {
    super(parent, 0.085, 0.1, 200, (g, W, H, p) => {
      const s = W / 170; g.save(); g.scale(s, s); // ruang desain 170 x 200
      const cx = 85, cy = 118;
      // tangan garis
      g.strokeStyle = GAYA.peluruTepi; g.lineWidth = 7; g.lineCap = "round";
      const lb = p.lambai ?? 0;
      if (p.lipat) { g.beginPath(); g.moveTo(52, 132); g.lineTo(118, 128); g.moveTo(118, 132); g.lineTo(52, 128); g.stroke(); }
      else { g.beginPath(); g.moveTo(30, 130); g.lineTo(12, 150 - 40 * lb); g.moveTo(140, 130); g.lineTo(158, 150); g.stroke(); }
      // bintang
      g.beginPath();
      for (let i = 0; i < 10; i++) { const r = i % 2 ? 34 : 72, a = -Math.PI / 2 + (i * Math.PI) / 5; const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.95; i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.closePath(); g.fillStyle = GAYA.peluru; g.fill(); g.lineWidth = 9; g.strokeStyle = GAYA.peluruTepi; g.lineJoin = "round"; g.stroke();
      // mata
      const lx = (p.lihat ?? 0) * 3, k = 1 - 0.85 * (p.kedip ?? 0), e = p.ekspresi ?? "datar";
      g.fillStyle = GAYA.dark;
      if (e === "senang") { g.lineWidth = 5; g.strokeStyle = GAYA.dark; for (const x of [70, 100]) { g.beginPath(); g.arc(x + lx, 116, 7, Math.PI + 0.3, -0.3); g.stroke(); } }
      else for (const x of [70, 100]) { g.beginPath(); g.ellipse(x + lx, 114, e === "kaget" ? 7 : 5.5, (e === "kaget" ? 9 : 7) * k, 0, 0, Math.PI * 2); g.fill(); }
      if (e === "sedih" || e === "kesal") { g.lineWidth = 4; g.strokeStyle = GAYA.dark; g.beginPath();
        if (e === "sedih") { g.moveTo(60, 100); g.lineTo(76, 96); g.moveTo(110, 100); g.lineTo(94, 96); } else { g.moveTo(60, 96); g.lineTo(76, 102); g.moveTo(110, 96); g.lineTo(94, 102); } g.stroke(); }
      // mulut
      const t = p.talk ?? 0;
      if (t > 0.05) { g.beginPath(); g.ellipse(85, 136, 7, 2 + 6 * t, 0, 0, Math.PI * 2); g.fill(); }
      else { g.lineWidth = 4; g.strokeStyle = GAYA.dark; g.beginPath(); if (e === "sedih") g.arc(85, 142, 7, Math.PI + 0.4, -0.4); else g.arc(85, 130, 7, 0.4, Math.PI - 0.4); g.stroke(); }
      // keringat
      if (p.keringat) { g.fillStyle = "#7fd0ff"; g.beginPath(); g.moveTo(128, 70); g.quadraticCurveTo(138, 90, 128, 94); g.quadraticCurveTo(118, 90, 128, 70); g.fill(); }
      // handuk kecil di kepala
      if (p.handuk) { g.fillStyle = "#ffffff"; g.beginPath(); g.roundRect(55, 38, 60, 22, 8); g.fill(); g.lineWidth = 3; g.strokeStyle = "#9ab"; g.stroke(); g.fillStyle = "#e86e78"; g.fillRect(55, 52, 60, 5); }
      // helm kerja "LEMBUR"
      if (p.helm) {
        g.fillStyle = GAYA.accent; g.beginPath(); g.arc(85, 62, 38, Math.PI, 0); g.lineTo(130, 64); g.lineTo(40, 64); g.closePath(); g.fill(); g.lineWidth = 5; g.strokeStyle = GAYA.dark; g.stroke();
        g.fillStyle = GAYA.dark; g.font = `400 11px ${GAYA.piksel}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("LEMBUR", 85, 50);
      }
      g.restore();
    });
  }
}

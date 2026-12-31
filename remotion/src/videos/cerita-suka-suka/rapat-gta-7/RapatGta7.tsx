// Video "Rapat Darurat: GTA 7 Ada Nggak?" (rapat-gta-7): tokoh kartu 2D chibi di dunia 3D (three.js), VO final,
// caption ikut kata. Rencana: proyek/cerita-suka-suka/rapat-gta-7/rencana-adegan.md. Agen tidak merender; pengguna cek di Remotion Studio.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, Audio, Sequence, continueRender, delayRender, getRemotionEnvironment, staticFile, useCurrentFrame } from "remotion";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette, ToneMapping, N8AO, HueSaturation, BrightnessContrast } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { DURASI_FRAME, F, FPS, GAYA, TRANSKRIP, waktuAdegan, waktuVo } from "./gaya";
import { Dunia, X_KAMAR, X_WARKOP } from "./dunia";
import { Kartu, OUTFIT, SKALA } from "./tokoh";
import { BURAM, SEMUA, eo, io, kameraPada, keadaanTokoh, ofsSet, pop, seg } from "./adegan";
import { CaptionKartun } from "./CaptionKartun";

export const DURASI_RAPAT_GTA_7 = DURASI_FRAME;

/** tulisan pop (sprite) di dunia 3D: "!?", "13 TAHUN", "sedulur = saudara" */
const teksSprite = (teks: string, ukuran: number, warna: string, garis = GAYA.dark) => {
  const cv = document.createElement("canvas"), g = cv.getContext("2d")!;
  g.font = `800 ${ukuran}px ${GAYA.font}`;
  const w = Math.ceil(g.measureText(teks).width + ukuran * 0.8), h = Math.ceil(ukuran * 1.5);
  cv.width = w; cv.height = h;
  g.font = `800 ${ukuran}px ${GAYA.font}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = ukuran * 0.18; g.strokeStyle = garis; g.strokeText(teks, w / 2, h / 2);
  g.fillStyle = warna; g.fillText(teks, w / 2, h / 2);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true, toneMapped: false }));
  s.userData.rasio = w / h; s.renderOrder = 10; s.visible = false;
  return s;
};
const hash = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const tmp = new THREE.Object3D();

const Adegan: React.FC = () => {
  // waktu ADEGAN (linimasa lama); VO baru memperpanjang "Seri pitu kapan?" (lihat gaya.ts)
  const t = waktuAdegan(useCurrentFrame() / FPS);
  const f = Math.round(t * FPS);
  const { camera, scene, gl: renderer } = useThree();
  // render akhir = mutu penuh (bayangan 2048, AO resolusi penuh); Studio = lebih ringan supaya pratinjau lancar
  const mutu = getRemotionEnvironment().isRendering ? "render" : "studio";
  const dunia = useMemo(() => new Dunia(mutu), [mutu]);
  // cahaya lingkungan (IBL) dari ruangan studio bawaan three.js (tanpa unduhan): pantulan lembut di kaca, logam, lantai,
  // dan cahaya pantul dari segala arah, jadi sisi bayangan tidak mati/abu-abu
  const lingkungan = useMemo(() => { const pm = new THREE.PMREMGenerator(renderer); const tx = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose(); return tx; }, [renderer]);
  const kartu = useMemo(() => Object.fromEntries(SEMUA.map((n) => [n, new Kartu(dunia.root, OUTFIT[n], SKALA[n])])) as Record<string, Kartu>, [dunia]);
  const sprite = useMemo(() => {
    const s = { kagetAku: teksSprite("!?", 140, GAYA.accent), kagetWarkop: teksSprite("!?", 140, GAYA.accent), tahun: teksSprite("13 TAHUN", 120, GAYA.accent),
      saudara: teksSprite("sedulur = saudara", 90, "#ffffff"), hening: teksSprite("...", 140, "#ffffff") };
    Object.values(s).forEach((x) => dunia.root.add(x));
    return s;
  }, [dunia]);
  useEffect(() => { scene.background = null; }, [scene]);

  // ---------- kamera ----------
  const cam = camera as THREE.PerspectiveCamera;
  const k = kameraPada(t);
  cam.position.copy(k.pos); cam.up.set(0, 1, 0); cam.lookAt(k.look); cam.rotateZ(k.roll);
  if (Math.abs(cam.fov - k.fov) > 0.01) { cam.fov = k.fov; cam.updateProjectionMatrix(); }
  cam.near = 0.05; cam.far = 1000;
  dunia.setCahaya(k.set, t);
  scene.environment = lingkungan; scene.environmentIntensity = dunia.envKuat; scene.fog = dunia.kabut;
  // debu halus melayang di area bercahaya (kamar dekat jendela, warkop di bawah atap); gang tanpa debu
  {
    const area = k.set === "kamar" ? { x: [0.6, 2.9], y: [0.3, 2.4], z: [-1.4, 1.6], o: X_KAMAR } : k.set === "warkop" ? { x: [-2.2, 2.6], y: [0.5, 2.7], z: [-2.2, 2.0], o: X_WARKOP } : null;
    dunia.debu.visible = !!area;
    if (area) {
      const m4 = new THREE.Matrix4();
      for (let i = 0; i < dunia.debu.count; i++) {
        const hx = hash(i, 11), hy = hash(i, 12), hz = hash(i, 13), sp = 0.02 + 0.03 * hash(i, 14);
        const y = area.y[0] + (((hy * (area.y[1] - area.y[0]) + t * sp) % (area.y[1] - area.y[0])));
        const x = area.o + area.x[0] + hx * (area.x[1] - area.x[0]) + 0.05 * Math.sin(t * 0.6 + i);
        const z = area.z[0] + hz * (area.z[1] - area.z[0]) + 0.05 * Math.cos(t * 0.5 + i * 1.3);
        m4.makeScale(0.6 + hash(i, 15), 0.6 + hash(i, 15), 0.6 + hash(i, 15)).setPosition(x, y, z);
        dunia.debu.setMatrixAt(i, m4);
      }
      dunia.debu.instanceMatrix.needsUpdate = true;
    }
  }

  // ---------- tokoh ----------
  const posisi: Record<string, THREE.Vector3> = {};
  for (const n of SEMUA) {
    const s = keadaanTokoh(n, t, f), c = kartu[n];
    // animasi "on twos/threes" ala kartun: pose & ekspresi diperbarui tiap 2 frame (yang bicara) atau 3 frame (lainnya);
    // posisi, kamera, dan efek tetap halus tiap frame. Menghemat gambar ulang kanvas tokoh (penyebab FPS turun).
    const lang = s.opts.talk ? 2 : 3, fl = Math.floor(f / lang) * lang;
    const lalu = fl === f ? s : keadaanTokoh(n, fl / FPS, fl);
    const pose = lalu.tampak && lalu.set === s.set ? lalu.opts : s.opts; // baru muncul: pakai pose sekarang
    c.mesh.visible = s.tampak && s.set === k.set;
    posisi[n] = new THREE.Vector3(s.x + ofsSet(s.set), s.y, s.z);
    if (!c.mesh.visible) continue;
    c.draw(pose);
    c.place(posisi[n].x, s.y, s.z, cam, s.sx, s.sy, s.roll ?? 0);
  }
  const atasKepala = (n: string, tambah = 0.12) => posisi[n].clone().add(new THREE.Vector3(0, kartu[n].tinggi + tambah, 0));

  // ---------- TV kamar: menggembung saat tokoh keluar ----------
  const gembungan: [number, number][] = [[0.5, 1.44], [9.9, 10.32], [18.7, 19.02], [19.55, 19.82], [20.45, 20.73]];
  let g = 0;
  for (const [a, b] of gembungan) g = Math.max(g, t >= a && t < b + 0.15 ? (t < b ? eo(seg(t, a, b)) * (1 + 0.08 * Math.sin(f * 2.2)) : 1 - seg(t, b, b + 0.15)) : 0);
  dunia.tvGembung.scale.set(1 + 0.15 * g, 0.05 + 0.9 * g, 0.78 + 0.12 * g);
  dunia.tvCahaya.intensity = 6 * g + (t < 26.4 ? 0.6 : 0);
  (dunia.tvLayar.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.6 + 1.5 * g;
  const tvGroup = dunia.tvLayar.parent!;
  tvGroup.scale.set(1 + 0.04 * g * Math.sin(f * 3), 1 + 0.05 * g, 1);
  const { antena, antena2 } = tvGroup.userData as { antena: THREE.Mesh; antena2: THREE.Mesh };
  antena.rotation.z = -0.5 + 0.25 * g * Math.sin(f * 1.7); antena2.rotation.z = 0.5 - 0.25 * g * Math.sin(f * 1.9 + 1);

  // ---------- kopi di meja kamar + uap ----------
  // gelas kopi: dari dingklik diambil CJ (4,46), diangkat ke mulut & diseruput (4,86-6,6), lalu dipegang kosong
  {
    const meja = new THREE.Vector3(-0.42, 0.29, 0.55), cj = posisi.cj.clone().setX(posisi.cj.x - X_KAMAR), sk = kartu.cj.mesh.scale.y;
    const tangan = cj.clone().add(new THREE.Vector3(-0.2 * sk, 0.42 * sk, 0.08)), mulut = cj.clone().add(new THREE.Vector3(-0.06 * sk, 0.86 * sk, 0.1));
    const ambil = io(seg(t, 4.46, 4.86)), angkat = io(seg(t, 4.86, 5.3)) * (1 - io(seg(t, 6.6, 7.2))), taruh = io(seg(t, 26.4, 26.8));
    const p = meja.clone().lerp(tangan, ambil * (1 - taruh)).lerp(mulut, angkat);
    dunia.gelasMeja.position.copy(p);
    dunia.gelasMeja.rotation.z = -1.25 * angkat * (0.6 + 0.4 * seg(t, 5.3, 6.4));
    dunia.kopiCair.scale.y = Math.max(0.02, 1 - seg(t, 5.0, 6.4));
    dunia.gelasMeja.visible = k.set === "kamar";
  }
  dunia.uap.forEach((u, i) => { u.visible = t < 5.0; const p = ((f / 45 + i / 3) % 1); u.position.set(Math.sin(p * 6 + i) * 0.02, 0.15 + p * 0.25, 0); u.scale.setScalar(0.6 + p); (u.material as THREE.MeshBasicMaterial).opacity = 0.45 * (1 - p); });
  // kipas berdiri
  const kp = dunia.kipas.userData as { kepala: THREE.Group; baling: THREE.Group };
  kp.kepala.rotation.y = Math.sin(f * 0.03) * 0.7; kp.baling.rotation.z = f * 0.9;
  // sepeda ikut terbang bersama CJ
  dunia.sepeda.visible = t >= 1.44 && k.set === "kamar";
  if (dunia.sepeda.visible) {
    const kb = seg(t, 1.44, 2.1);
    dunia.sepeda.position.set(THREE.MathUtils.lerp(-0.04, -1.25, kb), THREE.MathUtils.lerp(0.75, 0, kb) + Math.sin(Math.PI * kb) * 1.0, THREE.MathUtils.lerp(-1.8, 1.1, kb));
    dunia.sepeda.rotation.set(0, 0.4, (1 - kb) * 2.5);
  }
  // pintu kamar terbuka saat CJ bilang "Darurat, Rek!" (26,9-27,4), tertutup lagi setelah semua keluar
  dunia.pintu.rotation.y = -1.5 * eo(seg(t, 26.9, 27.4)) * (1 - io(seg(t, 28.0, 28.4)));
  // sandal jepit lepas saat aku terseret
  if (t >= 27.2 && t < 28) { dunia.sandal.position.set(posisi.aku.x - X_KAMAR - 0.3, 0.01, posisi.aku.z); } else if (t < 27.2) dunia.sandal.position.y = -5;

  // ---------- warkop ----------
  dunia.kipasGantung.rotation.y = f * 0.25;
  for (let i = 0; i < 7; i++) {
    const gl = dunia.gelasWarkop[i];
    const ketuk = [30.2, 30.7, 32.03].reduce((m, a) => Math.max(m, t >= a && t < a + 0.25 ? Math.sin(Math.PI * seg(t, a, a + 0.25)) : 0), 0);
    gl.position.y = 0.445 + 0.05 * ketuk * (0.6 + hash(i, 1) * 0.6);
    gl.visible = !(t >= 53.0 && t < 56.0); // diangkat saat ngopi serempak (dipegang tokoh)
  }
  dunia.bohlam.forEach((b, i) => { const n = io(seg(t, 51.28 + i * 0.35, 51.5 + i * 0.35)); (b.m.material as THREE.MeshStandardMaterial).emissiveIntensity = 3 * n; b.l.intensity = 2.5 * n; });
  const kedipTv = (t >= 62.3 && t < 64.2) || t >= 70.6 ? 0.5 + 0.5 * Math.sin(f * 1.9) : 0;
  (dunia.tvKecilLayar.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.4 + 2.2 * kedipTv;
  dunia.tvKecilCahaya.intensity = 3 * kedipTv;
  dunia.setPapan(io(seg(t, 68.3, 68.9)));

  // bintang wanted Trevor: padam satu per satu "Bintang ... hilang" (34,76 -> 35,82)
  dunia.bintang.visible = t >= 30.75 && t < 37.5 && k.set === "warkop";
  if (dunia.bintang.visible) {
    dunia.bintang.position.copy(atasKepala("trevor", 0.16)); dunia.bintang.lookAt(cam.position);
    dunia.bintang.children.forEach((s, i) => { const mati = io(seg(t, 34.76 + i * 0.21, 34.95 + i * 0.21)); const m = (s as THREE.Mesh).material as THREE.MeshStandardMaterial; m.opacity = 1 - mati; s.scale.setScalar(1 + 0.6 * Math.sin(Math.PI * mati)); s.rotation.z = f * 0.04 + i; });
  }
  // panah giliran: Franklin (22,63) lalu Trevor (24,94)
  const giliran = t >= 22.63 && t < 24.94 ? "franklin" : t >= 24.94 && t < 26.4 ? "trevor" : null;
  dunia.panah.visible = !!giliran && k.set === "kamar";
  if (giliran) { dunia.panah.position.copy(atasKepala(giliran, 0.18 + 0.05 * Math.sin(f * 0.3))); dunia.panah.rotation.y = f * 0.08; }
  // label harga Lucia & Jason
  (["lucia", "jason"] as const).forEach((n, i) => {
    const l = dunia.label[i]; l.visible = kartu[n].mesh.visible && t < 62.3;
    if (l.visible) { // label harga tergantung di kerah BAJU (dada), sedikit di depan kartu tokoh supaya tidak menutupi wajah
      const keKamera = cam.position.clone().sub(posisi[n]).setY(0).normalize().multiplyScalar(0.07);
      l.position.copy(posisi[n]).add(new THREE.Vector3(0, kartu[n].tinggi * 0.6, 0)).add(keKamera);
      l.scale.setScalar(0.62);
      l.rotation.set(0, Math.atan2(cam.position.x - l.position.x, cam.position.z - l.position.z), Math.sin(f * 0.18 + i) * 0.15);
    }
  });
  // uang game pecah jadi kepingan piksel ("game" 59,34)
  const tp = t - 59.34;
  dunia.piksel.visible = tp >= 0 && tp < 3.5 && k.set === "warkop";
  if (dunia.piksel.visible) {
    const asal = posisi.cj.clone().add(new THREE.Vector3(0.18, 0.55, 0.12));
    for (let i = 0; i < 60; i++) {
      const vx = (hash(i, 1) - 0.5) * 1.6, vy = 0.6 + hash(i, 2) * 1.6, vz = (hash(i, 3) - 0.2) * 1.2;
      const y = Math.max(0.02, asal.y + vy * tp - 4.9 * tp * tp);
      tmp.position.set(asal.x + vx * tp, y, asal.z + vz * tp); tmp.rotation.set(tp * 6 * hash(i, 4), tp * 5, 0); tmp.scale.setScalar(1 - seg(tp, 2.5, 3.5));
      tmp.updateMatrix(); dunia.piksel.setMatrixAt(i, tmp.matrix);
    }
    dunia.piksel.instanceMatrix.needsUpdate = true;
  }

  // ---------- tulisan pop ----------
  const tampil = (s: THREE.Sprite, mulai: number, akhir: number, di: THREE.Vector3, tinggi: number) => {
    const p = pop(t, mulai), on = t >= mulai && t < akhir;
    s.visible = on;
    if (on) { s.position.copy(di); const keluar = 1 - seg(t, akhir - 0.2, akhir); s.scale.set(tinggi * s.userData.rasio * p * keluar, tinggi * p * keluar, 1); }
  };
  tampil(sprite.kagetAku, 1.44, 3.2, atasKepala("aku", 0.15), 0.22);
  tampil(sprite.kagetWarkop, 60.78, 62.3, atasKepala("warkop", 0.12), 0.2);
  tampil(sprite.tahun, 46.83, 48.9, posisi.jason.clone().add(new THREE.Vector3(0.05, kartu.jason.tinggi + 0.05, -0.4)), 0.17);
  tampil(sprite.hening, 64.9, 66.3, atasKepala("aku", 0.12), 0.16); // jeda hening sebelum "Aku."
  tampil(sprite.saudara, 68.35, 71.6, new THREE.Vector3(X_WARKOP, 2.55, 2.5), 0.3);

  return (
    <>
      <primitive object={dunia.root} dispose={null} />
      {/* urutan dari skill (templates/diorama/Court.tsx): AO PERTAMA selagi depth masih utuh (autoClear off),
          lalu bloom, tone map NEUTRAL (warna lebih jujur dari ACES), sedikit saturasi & kontras, vignette.
          AO = gelap halus di sudut, sambungan lantai-dinding, dan di bawah benda: benda terasa "menapak". */}
      <EffectComposer multisampling={mutu === "render" ? 4 : 2} autoClear={false}>
        <N8AO aoRadius={0.5} distanceFalloff={0.5} intensity={2.0} color="#2a1a2e" aoSamples={mutu === "render" ? 16 : 8} denoiseSamples={mutu === "render" ? 8 : 4} denoiseRadius={8} halfRes={mutu !== "render"} />
        <Bloom intensity={0.7} luminanceThreshold={0.9} luminanceSmoothing={0.25} mipmapBlur />
        <ToneMapping mode={ToneMappingMode.NEUTRAL} />
        <HueSaturation saturation={0.06} />
        <BrightnessContrast contrast={0.05} />
        <Vignette offset={0.3} darkness={0.48} />
      </EffectComposer>
    </>
  );
};

/** tunggu font Poppins siap sebelum menggambar papan nama & tulisan pop di kanvas */
const useFontSiap = () => {
  const [siap, setSiap] = useState(false);
  const [h] = useState(() => delayRender("font rapat-gta-7"));
  useEffect(() => {
    Promise.all([document.fonts.load(`800 52px ${GAYA.font}`), document.fonts.load(`600 30px ${GAYA.font}`)])
      .catch(() => undefined).then(() => { setSiap(true); continueRender(h); });
  }, [h]);
  return siap;
};

const Wordmark: React.FC = () => (
  <div style={{ position: "absolute", top: 62, right: 70, textAlign: "right", fontFamily: GAYA.font }}>
    <div style={{ fontWeight: 800, fontSize: 64, lineHeight: 1, color: GAYA.secondary, WebkitTextStroke: "3px #ffffff", paintOrder: "stroke" }}>TV.</div>
    <div style={{ marginTop: 10, fontWeight: 600, fontSize: 26, color: "#ffffff", textShadow: `0 2px 0 ${GAYA.dark}, 0 0 6px ${GAYA.dark}` }}>{GAYA.labelSeri}</div>
  </div>
);

const Ajakan: React.FC = () => {
  const f = useCurrentFrame(), t = waktuAdegan(f / FPS), mulai = 69.6;
  if (t < mulai) return null;
  const k = pop(t, mulai, 0.4);
  return (
    <div style={{ position: "absolute", top: 260, left: 80, right: 80, textAlign: "center", fontFamily: GAYA.font, fontWeight: 800, fontSize: 50, lineHeight: 1.2,
      color: "#ffffff", WebkitTextStroke: `10px ${GAYA.dark}`, paintOrder: "stroke", transform: `scale(${k})` }}>
      GTA 7 rilis tahun berapa?<br /><span style={{ color: GAYA.accent }}>Tebak di komen.</span>
    </div>
  );
};

/** efek suara (dibuat dengan ElevenLabs Sound Effects, proyek/cerita-suka-suka/rapat-gta-7/audio/sfx/): [berkas, detik, volume] */
const EFEK: [string, number, number][] = [
  ...[1.44, 10.32, 19.02, 19.82, 20.73].map((d): [string, number, number] => ["pop", d, 0.45]),
  ["seruput", 4.86, 0.5],
  ["getar-hp", 11.88, 0.45], ["getar-hp", 17.66, 0.45],
  ...[30.2, 30.7, 32.03].map((d): [string, number, number] => ["ketuk-gelas", d, 0.5]),
  ...[0, 1, 2, 3, 4].map((i): [string, number, number] => ["ding", 34.76 + i * 0.21, 0.35]),
  ["pintu", 40.0, 0.4],
  ...[0, 1, 2, 3].map((i): [string, number, number] => ["klik-bohlam", 51.28 + i * 0.35, 0.35]),
  ["piksel", 59.34, 0.5],
  ...[10.3, 27.9, 28.6, 43.15, 62.32, 67.6].map((d): [string, number, number] => ["whoosh", d, 0.3]),
  ["rimshot", 70.95, 0.45],
];

/** musik ≤ 0,15: masuk pelan, diam sejenak di "Yang bayar? … Aku." (65,8–67,6), keluar pelan di akhir */
const volumeMusik = (f: number) => {
  const t = waktuAdegan(f / FPS), dasar = 0.12;
  const masuk = seg(t, 0, 0.8), hening = 1 - seg(t, 65.6, 66.0) + seg(t, 67.4, 67.9), keluar = 1 - seg(f / FPS, DURASI_FRAME / FPS - 1.2, DURASI_FRAME / FPS);
  return dasar * masuk * Math.min(1, Math.max(0, hening)) * keluar;
};

export const RapatGta7: React.FC = () => {
  const siap = useFontSiap();
  const f = useCurrentFrame(), t = waktuAdegan(f / FPS);
  const buram = BURAM.reduce((m, [a, b]) => Math.max(m, t >= a && t < b ? Math.sin(Math.PI * seg(t, a, b)) : 0), 0);
  return (
    <AbsoluteFill style={{ background: GAYA.langit }}>
      <Audio src={staticFile("rapat-gta-7/vo.mp3")} />
      {/* musik latar "Happy Quirky Loop" (ispeakwaves, CC BY 4.0, kredit di proyek/cerita-suka-suka/rapat-gta-7/kredit-audio.md), diulang */}
      <Audio src={staticFile("rapat-gta-7/audio/musik-happy-quirky-loop.mp3")} loop volume={volumeMusik} />
      {EFEK.map(([nama, detik, vol], i) => (
        <Sequence key={i} from={F(waktuVo(detik))} durationInFrames={F(2)} layout="none">
          <Audio src={staticFile(`rapat-gta-7/audio/sfx/${nama}.mp3`)} volume={vol} />
        </Sequence>
      ))}
      {siap && (
        <AbsoluteFill style={{ filter: buram > 0.01 ? `blur(${(buram * 14).toFixed(1)}px)` : undefined }}>
          <ThreeCanvas width={1080} height={1920} shadows="soft" camera={{ fov: 40, near: 0.05, far: 1000 }}
            gl={{ antialias: false, stencil: false, powerPreference: "high-performance" }}>
            <Adegan />
          </ThreeCanvas>
        </AbsoluteFill>
      )}
      <Wordmark />
      <Ajakan />
      <CaptionKartun kata={TRANSKRIP.kata} />
    </AbsoluteFill>
  );
};

// Catatan: X_KAMAR diimpor agar posisi sandal relatif ke set kamar tetap jelas bila set dipindah.
void X_KAMAR;

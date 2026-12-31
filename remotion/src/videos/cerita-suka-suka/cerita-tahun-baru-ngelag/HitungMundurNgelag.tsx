// Video "Hitung Mundur Ngelag" (cerita-tahun-baru-ngelag): tokoh kartu 2D chibi di gang kampung 3D malam tahun baru (three.js).
// Rencana: proyek/cerita-suka-suka/cerita-tahun-baru-ngelag/rencana-adegan.md. Agen tidak merender; pengguna cek di Remotion Studio.
// Loop: frame terakhir (kembang api baru membeku + loading muncul, kamera di posisi pembuka) = frame 0.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, Audio, Sequence, continueRender, delayRender, getRemotionEnvironment, getStaticFiles, staticFile, useCurrentFrame } from "remotion";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette, ToneMapping, N8AO, HueSaturation, BrightnessContrast } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { DURASI_DETIK, DURASI_FRAME, F, FPS, GAYA, SUSUNAN, T, TRANSKRIP } from "./gaya";
import { Dunia } from "./dunia";
import { Langit } from "./langit";
import { Kartu, OUTFIT, SKALA } from "./tokoh";
import { BANGKU, SEMUA, eo, io, kameraPada, keadaanTokoh, pop, seg } from "./adegan";
import { CaptionKartun } from "./CaptionKartun";

export const DURASI_HITUNG_MUNDUR = DURASI_FRAME;
const NAMA = "cerita-tahun-baru-ngelag";

/** tulisan pop (sprite) di dunia 3D: "!?" */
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

/** listrik kampung: padam di "dimatikan", menyala berkedip di "Dihidupkan" */
const nyalaListrik = (t: number, f: number) => {
  if (t < T.mati) return 1;
  if (t < T.hidup) return t < T.mati + 0.08 ? 0.4 : 0;
  const k = seg(t, T.hidup, T.hidup + 0.7);
  return k >= 1 ? 1 : (Math.sin(f * 2.1) > 0.2 ? 1 : 0.2) * (0.4 + 0.6 * k);
};

const Adegan: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const { camera, scene, gl: renderer } = useThree();
  const mutu = getRemotionEnvironment().isRendering ? "render" : "studio";
  const dunia = useMemo(() => new Dunia(mutu), [mutu]);
  const langit = useMemo(() => new Langit(dunia.root), [dunia]);
  const lingkungan = useMemo(() => { const pm = new THREE.PMREMGenerator(renderer); const tx = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose(); return tx; }, [renderer]);
  const kartu = useMemo(() => Object.fromEntries(SEMUA.map((n) => [n, new Kartu(dunia.root, OUTFIT[n], SKALA[n])])) as Record<string, Kartu>, [dunia]);
  const kaget = useMemo(() => { const s = teksSprite("!?", 140, GAYA.accent); dunia.root.add(s); return s; }, [dunia]);
  useEffect(() => { scene.background = null; }, [scene]);

  // ---------- kamera ----------
  const cam = camera as THREE.PerspectiveCamera;
  const k = kameraPada(t, f);
  cam.position.copy(k.pos); cam.up.set(0, 1, 0); cam.lookAt(k.look); cam.rotateZ(k.roll);
  if (Math.abs(cam.fov - k.fov) > 0.01) { cam.fov = k.fov; cam.updateProjectionMatrix(); }
  cam.near = 0.05; cam.far = 1000;

  // ---------- langit & cahaya ----------
  const kilat = langit.update(t, f, DURASI_DETIK);
  const nyala = nyalaListrik(t, f);
  dunia.setCahaya(nyala, kilat, f);
  dunia.langit.position.copy(cam.position);
  scene.environment = lingkungan; scene.environmentIntensity = dunia.envKuat; scene.fog = dunia.kabut;

  // ---------- tokoh ----------
  const posisi: Record<string, THREE.Vector3> = {};
  for (const n of SEMUA) {
    const s = keadaanTokoh(n, t, f), c = kartu[n];
    // pose "on twos/threes": ekspresi & pose diperbarui tiap 2 frame (bicara) atau 3 frame; posisi & kamera tetap halus
    const lang = s.opts.talk ? 2 : 3, fl = Math.floor(f / lang) * lang;
    const pose = fl === f ? s.opts : keadaanTokoh(n, fl / FPS, fl).opts;
    c.mesh.visible = s.tampak;
    posisi[n] = new THREE.Vector3(s.x, s.y, s.z);
    if (!c.mesh.visible) continue;
    c.draw(pose);
    c.place(s.x, s.y, s.z, cam, s.sx, s.sy, s.roll ?? 0);
  }
  const atasKepala = (n: string, tambah = 0.12) => posisi[n].clone().add(new THREE.Vector3(0, kartu[n].tinggi + tambah, 0));
  const tangan = (n: string, dx: number, dy: number) => posisi[n].clone().add(new THREE.Vector3(dx * kartu[n].mesh.scale.x, dy * kartu[n].mesh.scale.y, 0.05));

  // topi kerucut bocah
  dunia.topiBocah.position.copy(atasKepala("bocah", -0.04));
  dunia.topiBocah.rotation.set(0, 0, 0.18 + Math.sin(f * 0.1) * 0.05);

  // tuas saklar: turun di "dimatikan", naik di "Dihidupkan"
  dunia.tuas.rotation.x = t < T.mati - 0.05 ? -0.5 : t < T.hidup - 0.1 ? THREE.MathUtils.lerp(-0.5, 0.6, eo(seg(t, T.mati - 0.05, T.mati + 0.08))) : THREE.MathUtils.lerp(0.6, -0.5, eo(seg(t, T.hidup - 0.1, T.hidup + 0.05)));

  // tusuk sate: diangkat Cak Warkop, menusuk percikan yang mengambang tepat di "macet"
  const tusukOn = t >= T.macet - 0.9 && t < T.tulisan + 1.2;
  dunia.tusuk.visible = tusukOn;
  const pegangan = tangan("warkop", 0.16, 0.95), SUDUT = 0.12;
  if (tusukOn) {
    const naik = io(seg(t, T.macet - 0.6, T.macet));
    dunia.tusuk.position.copy(pegangan);
    dunia.tusuk.rotation.set(0, 0, THREE.MathUtils.lerp(-0.9, SUDUT, naik));
  }
  // sebelum ditusuk: percikan mengambang diam di titik yang akan dicapai ujung tusuk
  dunia.percikLepas.visible = t < T.macet;
  if (t >= T.macet - 1.4 && t < T.macet) dunia.percikLepas.position.copy(pegangan).add(new THREE.Vector3(-Math.sin(SUDUT) * 0.5, Math.cos(SUDUT) * 0.5, 0));
  else if (t < T.macet - 1.4) dunia.percikLepas.position.set(BANGKU[0] - 0.2, 2.1, BANGKU[2] - 0.1);
  dunia.percikTusuk.visible = t >= T.macet;
  (dunia.percikTusuk.material as THREE.MeshStandardMaterial).emissiveIntensity = 4 * (0.8 + 0.2 * Math.sin(f * 0.8));

  // sapu: dipegang saat naik bangku & melompat, memukul tombol di "ae"
  const sapuOn = t >= T.utang - 0.35 && t < T.ditolak + 0.9;
  dunia.sapu.visible = sapuOn;
  if (sapuOn) {
    const h = tangan("warkop", 0.18, 0.9), ayun = t < T.ae ? -0.4 + 0.3 * seg(t, T.ae - 0.4, T.ae - 0.05) : -0.1 - 1.6 * eo(seg(t, T.ae, T.ae + 0.15));
    dunia.sapu.position.copy(h); dunia.sapu.rotation.set(0, 0, ayun);
  }
  // sandal: dilempar ke gulungan di "iku", memantul, jatuh mengenai kepala Cak Warkop sendiri
  const tL = T.iku - 0.05, tKena = T.iku + 0.55;
  if (t >= tL && t < T.yaWis + 1.0) {
    const kepala = atasKepala("warkop", 0.02), dari = tangan("warkop", 0.18, 0.9);
    let p: THREE.Vector3;
    if (t < tKena) { const kk = seg(t, tL, tKena); p = dari.clone().lerp(kepala, kk); p.y += Math.sin(Math.PI * kk) * 2.6; }
    else { p = kepala.clone(); p.y += 0.01 * Math.sin(Math.PI * seg(t, tKena, tKena + 0.25)) * 4; }
    const lepas = seg(t, T.yaWis + 0.4, T.yaWis + 1.0); p.y -= lepas * lepas * 1.6; p.x += lepas * 0.25;
    dunia.sandal.position.copy(p); dunia.sandal.rotation.set(t < tKena ? f * 0.6 : 0.2, 0, t < tKena ? f * 0.4 : 0.3);
  } else dunia.sandal.position.y = -5;

  // "!?" di atas kepalaku (frame 0,85 dtk)
  const on = t >= 0.85 && t < 2.4;
  kaget.visible = on;
  if (on) { const p = pop(t, 0.85); kaget.position.copy(atasKepala("aku", 0.16)); const s = 0.24 * p * (1 - seg(t, 2.2, 2.4)); kaget.scale.set(s * kaget.userData.rasio, s, 1); }

  return (
    <>
      <primitive object={dunia.root} dispose={null} />
      {/* urutan skill: AO -> bloom (kuat, untuk kembang api & UI langit) -> tone map NEUTRAL -> saturasi & kontras -> vignette */}
      <EffectComposer multisampling={mutu === "render" ? 4 : 2} autoClear={false}>
        <N8AO aoRadius={0.5} distanceFalloff={0.5} intensity={2.0} color="#140a24" aoSamples={mutu === "render" ? 16 : 8} denoiseSamples={mutu === "render" ? 8 : 4} denoiseRadius={8} halfRes={mutu !== "render"} />
        <Bloom intensity={1.1} luminanceThreshold={0.82} luminanceSmoothing={0.3} mipmapBlur />
        <ToneMapping mode={ToneMappingMode.NEUTRAL} />
        <HueSaturation saturation={0.1} />
        <BrightnessContrast contrast={0.06} />
        <Vignette offset={0.3} darkness={0.5} />
      </EffectComposer>
    </>
  );
};

/** tunggu font Poppins siap sebelum menggambar UI langit & papan nama di kanvas */
const useFontSiap = () => {
  const [siap, setSiap] = useState(false);
  const [h] = useState(() => delayRender("font hitung mundur"));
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

/** ajakan komentar (tanpa VO): muncul setelah lemparan sandal, pudar sebelum loop */
const Ajakan: React.FC = () => {
  const t = useCurrentFrame() / FPS, mulai = T.iku + 0.7, akhir = DURASI_DETIK - 0.45;
  if (t < mulai || t >= akhir) return null;
  const k = pop(t, mulai, 0.4), keluar = 1 - seg(t, akhir - 0.35, akhir);
  return (
    <div style={{ position: "absolute", top: 250, left: 80, right: 80, textAlign: "center", fontFamily: GAYA.font, fontWeight: 800, fontSize: 54, lineHeight: 1.2,
      color: "#ffffff", WebkitTextStroke: `10px ${GAYA.dark}`, paintOrder: "stroke", transform: `scale(${k})`, opacity: keluar }}>
      Kamu mau hapus apa<br /><span style={{ color: GAYA.accent }}>dari 2026? 👇</span>
    </div>
  );
};

/** glitch layar 4 frame di "ngelag": geser warna + kotak piksel (2D, di atas kanvas 3D) */
const Glitch: React.FC = () => {
  const f = useCurrentFrame(), a = F(T.ngelag), d = f - a;
  if (d < 0 || d >= 5) return null;
  const kotak = Array.from({ length: 9 }, (_, i) => { const h = (k: number) => { const x = Math.sin((i + d * 13) * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
    return { x: h(1) * 1000, y: h(2) * 1200, w: 80 + h(3) * 380, hh: 14 + h(4) * 60, c: ["#ff3df0", "#3dfcff", "#ffffff"][i % 3] }; });
  return (
    <AbsoluteFill style={{ mixBlendMode: "screen", pointerEvents: "none" }}>
      {kotak.map((k, i) => <div key={i} style={{ position: "absolute", left: k.x, top: k.y, width: k.w, height: k.hh, background: k.c, opacity: 0.55 }} />)}
    </AbsoluteFill>
  );
};

/** pengali semua efek suara (revisi 27 Des: efek & musik terlalu keras dibanding narator & tokoh) */
const SFX = 0.6;
/** efek suara: [berkas, detik, volume]. audio/<id>.mp3 = ElevenLabs (kredit "ElevenLabs"), audio/sfx/ dari ep. 1 (ElevenLabs) */
const EFEK: [string, number, number][] = [
  ["macet", T.ngelag, 0.5],
  ["sfx/pop", 0.85, 0.45],
  ["sfx/whoosh", T.macet - 1.1, 0.3], ["sfx/pop", T.macet, 0.4],
  ["sfx/piksel", T.tulisan - 0.3, 0.35], ["macet", T.p99, 0.35],
  ["sfx/whoosh", T.pateni - 0.6, 0.3],
  ["saklar", T.mati - 0.05, 0.6], ["nyala", T.hidup - 0.05, 0.5],
  ["jangkrik", T.masih99 + 0.3, 0.45],
  ["sfx/pop", T.pesan, 0.45], ["sfx/whoosh", T.utang - 0.1, 0.3], ["sfx/pop", T.ae, 0.4],
  ["buzzer", T.ditolak - 0.05, 0.5],
  ["sfx/whoosh", T.hapusFile + 0.75, 0.3], ["buang-sampah", T.begadang - 0.15, 0.5],
  ["sfx/ding", T.p100, 0.5],
  ["kembang-api-ledak", T.selamat - 0.05, 0.55], ["sorak", T.selamat, 0.45],
  ["gulungan", T.catatan - 0.5, 0.45], ["sfx/rimshot", T.senin + 0.7, 0.35],
  ["sandal", T.iku - 0.05, 0.5],
  ["kembang-api-luncur", T.sepuluh - 0.1, 0.45],
];

/** musik latar: "Comedy" oleh Aderito CARAPITO (CC BY-SA 3.0, Openverse/Jamendo; kredit di proyek/cerita-suka-suka/cerita-tahun-baru-ngelag/kredit-audio.md): ±0,12, turun saat ada suara (ducking),
 *  diam di "Masih 99%" dan sebelum "hari Senin", masuk pelan di awal & keluar pelan di akhir (loop) */
const bobotBicara = (t: number) => SUSUNAN.reduce((m, p) => Math.max(m, t >= p.mulai - 0.1 && t <= p.selesai + 0.15 ? 1 : 0), 0);
const volumeMusik = (fr: number) => {
  const t = fr / FPS;
  const hening = Math.min(1, (1 - seg(t, T.masih - 0.2, T.masih)) + seg(t, T.pesan - 0.3, T.pesan + 0.3)) * Math.min(1, (1 - seg(t, T.perbaikan, T.perbaikan + 0.3)) + seg(t, T.sopo - 0.2, T.sopo + 0.3));
  const tepi = seg(t, 0, 0.6) * (1 - seg(t, DURASI_DETIK - 0.6, DURASI_DETIK));
  const pesta = t >= T.selamat && t < T.catatan ? 0.05 : 0;
  // musik "Comedy": 0,06 saat bicara (±25 dB di bawah suara), 0,14 di jeda (revisi 27 Des: lebih pelan)
  return (0.14 - 0.08 * bobotBicara(t) + pesta) * Math.max(0, hening) * tepi;
};

export const HitungMundurNgelag: React.FC = () => {
  const siap = useFontSiap();
  const adaMusik = useMemo(() => getStaticFiles().some((s) => s.name === `${NAMA}/audio/musik.mp3`), []);
  return (
    <AbsoluteFill style={{ background: GAYA.langitAtas }}>
      <Audio src={staticFile(`${NAMA}/vo.mp3`)} />
      {adaMusik && <Audio src={staticFile(`${NAMA}/audio/musik.mp3`)} loop volume={volumeMusik} />}
      {EFEK.map(([nama, detik, vol], i) => (
        <Sequence key={i} from={Math.max(0, F(detik))} durationInFrames={F(2.5)} layout="none">
          <Audio src={staticFile(`${NAMA}/audio/${nama}.mp3`)} volume={vol * SFX} />
        </Sequence>
      ))}
      {siap && (
        <AbsoluteFill>
          <ThreeCanvas width={1080} height={1920} shadows="soft" camera={{ fov: 54, near: 0.05, far: 1000 }}
            gl={{ antialias: false, stencil: false, powerPreference: "high-performance" }}>
            <Adegan />
          </ThreeCanvas>
        </AbsoluteFill>
      )}
      <Glitch />
      <Wordmark />
      <Ajakan />
      <CaptionKartun kata={TRANSKRIP.kata} />
    </AbsoluteFill>
  );
};

// Video "NPC Minta Cuti" (cerita-npc-minta-cuti): tokoh Meowtroblast (milik Tegar) keluar dari laptop & minta cuti akhir tahun.
// Tokoh kartu 2D di kamar 3D malam + dunia game piksel (three.js). Rencana: proyek/cerita-suka-suka/cerita-npc-minta-cuti/rencana-adegan.md.
// Agen tidak merender; pengguna cek di Remotion Studio. Loop: laptop menutup di akhir = laptop tertutup di frame 0.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, Audio, Sequence, continueRender, delayRender, getRemotionEnvironment, getStaticFiles, staticFile, useCurrentFrame } from "remotion";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette, ToneMapping, N8AO, HueSaturation, BrightnessContrast } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { DURASI_DETIK, DURASI_FRAME, F, FPS, GAYA, SUSUNAN, T, TRANSKRIP } from "./gaya";
import { Dunia, LAPTOP, MEJA_Y, X_GAME } from "./dunia";
import { Kartu, OUTFIT, SKALA } from "./tokoh";
import { KartuMeow, KartuPeluru } from "./meow";
import { MEOW_DARAT, TANGAN, BURAM, BUS_DATANG, BUS_NYANGKUT, DALAM_GAME, LAYAR, POOL, bukaLaptop, eo, gelapAkhir, io, kameraPada, keadaanAku, keadaanLembur, keadaanMeow, keadaanPeluru, lepasKardus, pakaiKardus, peluruJendela, pop, seg, tutupLaptop } from "./adegan";
import { CaptionKartun } from "./CaptionKartun";

export const DURASI_NPC = DURASI_FRAME;
const NAMA = "cerita-npc-minta-cuti";

const teksSprite = (teks: string, ukuran: number, warna: string, font: string = GAYA.font, berat = 800) => {
  const cv = document.createElement("canvas"), g = cv.getContext("2d")!;
  g.font = `${berat} ${ukuran}px ${font}`;
  const w = Math.ceil(g.measureText(teks).width + ukuran * 0.8), h = Math.ceil(ukuran * 1.6);
  cv.width = w; cv.height = h;
  g.font = `${berat} ${ukuran}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.lineWidth = ukuran * 0.2; g.strokeStyle = GAYA.dark; g.strokeText(teks, w / 2, h / 2); g.fillStyle = warna; g.fillText(teks, w / 2, h / 2);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true, toneMapped: false }));
  s.userData.rasio = w / h; s.renderOrder = 10; s.visible = false; return s;
};
const tampilSprite = (s: THREE.Sprite, t: number, mulai: number, akhir: number, di: THREE.Vector3, tinggi: number) => {
  const on = t >= mulai && t < akhir; s.visible = on;
  if (on) { const p = pop(t, mulai) * (1 - seg(t, akhir - 0.2, akhir)); s.position.copy(di); s.scale.set(tinggi * s.userData.rasio * p, tinggi * p, 1); }
};

const Adegan: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const { camera, scene, gl: renderer } = useThree();
  const mutu = getRemotionEnvironment().isRendering ? "render" : "studio";
  const dunia = useMemo(() => new Dunia(mutu), [mutu]);
  const lingkungan = useMemo(() => { const pm = new THREE.PMREMGenerator(renderer); const tx = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose(); return tx; }, [renderer]);
  const aku = useMemo(() => new Kartu(dunia.root, OUTFIT.aku, SKALA.aku), [dunia]);
  const meow = useMemo(() => new KartuMeow(dunia.root), [dunia]);
  const peluru = useMemo(() => Array.from({ length: 6 }, () => new KartuPeluru(dunia.root)), [dunia]);
  const lembur = useMemo(() => new KartuPeluru(dunia.root), [dunia]);
  const jendela = useMemo(() => new KartuPeluru(dunia.root), [dunia]);
  const sp = useMemo(() => {
    const s = { kaget: teksSprite("!?", 140, GAYA.accent), hp: teksSprite("-1 HP", 90, GAYA.hp, GAYA.piksel, 400), label: teksSprite("Monster Meow · Meowtroblast", 60, "#ffffff"),
      bar: teksSprite("HP ■■■■■", 60, GAYA.hp, GAYA.piksel, 400), bar2: teksSprite("HP ■■■■□", 60, GAYA.hp, GAYA.piksel, 400) };
    Object.values(s).forEach((x) => dunia.root.add(x)); return s;
  }, [dunia]);
  useEffect(() => { scene.background = new THREE.Color(GAYA.langitMalam); }, [scene]);

  // ---------- kamera ----------
  const cam = camera as THREE.PerspectiveCamera, k = kameraPada(t, f);
  cam.position.copy(k.pos); cam.up.set(0, 1, 0); cam.lookAt(k.look); cam.rotateZ(k.roll);
  if (Math.abs(cam.fov - k.fov) > 0.01) { cam.fov = k.fov; cam.updateProjectionMatrix(); }
  cam.near = 0.01; cam.far = 200;
  const dalamGame = k.pos.x > X_GAME / 2;

  // ---------- laptop & layar ----------
  const buka = bukaLaptop(t);
  dunia.engsel.rotation.x = THREE.MathUtils.lerp(Math.PI / 2 - 0.02, -0.22, buka);
  const mode = buka < 0.25 ? "mati" : t >= T.lalu + 0.35 && t < tutupLaptop ? "notif" : "cuti";
  dunia.setLayar(mode, f);
  dunia.setCahaya(mode === "mati" ? 0 : buka, mode === "notif" ? "#ffd78a" : "#7b8cff", dalamGame, f);
  scene.environment = lingkungan; scene.environmentIntensity = dunia.envKuat; scene.fog = dunia.kabut;
  (scene.background as THREE.Color)?.set?.(dalamGame ? "#0d2226" : GAYA.langitMalam);

  // ---------- aku ----------
  const sa = keadaanAku(t, f);
  const langA = 3, flA = Math.floor(f / langA) * langA;
  aku.draw(flA === f ? sa.opts : keadaanAku(flA / FPS, flA).opts);
  aku.place(sa.x, sa.y, sa.z, cam, sa.sx, sa.sy, sa.roll);
  const duduk = !(t >= DALAM_GAME[0] && t < DALAM_GAME[1]);
  const kepalaAku = new THREE.Vector3(sa.x, sa.y + (duduk ? 0.535 : 0.81) * (aku.mesh.scale.y / SKALA.aku), sa.z);
  const keKamera = (p: THREE.Vector3, d: number) => p.clone().add(cam.position.clone().sub(p).setY(0).normalize().multiplyScalar(d));
  const tanganAku = new THREE.Vector3(...TANGAN); // benda yang kupegang: di depan dadaku, di atas tepi belakang meja
  const BESAR = 1.8; // benda pegangan diperbesar supaya terbaca di bingkai vertikal

  // ---------- Monster Meow ----------
  const sm = keadaanMeow(t, f);
  meow.mesh.visible = sm.tampak;
  if (sm.tampak) { meow.draw(sm.pose); meow.place(sm.x, sm.y, sm.z, cam, MEJA_Y, sm.sx, sm.sy, sm.roll); }
  // ---------- peluru ----------
  peluru.forEach((c, i) => { const s = keadaanPeluru(i, t, f); c.mesh.visible = s.tampak; if (s.tampak) { c.draw(s.pose); c.place(s.x, s.y, s.z, cam, MEJA_Y, s.sx, s.sy, s.roll); } });
  const sl = keadaanLembur(t, f);
  lembur.mesh.visible = sl.tampak && dalamGame;
  if (lembur.mesh.visible) { lembur.draw(sl.pose); lembur.place(sl.x, sl.y, sl.z, cam, 0, sl.sx, sl.sy, sl.roll); }

  // ---------- koper, surat, POOL, kartu XP, gantungan, dompet, ngengat ----------
  dunia.koper.visible = sm.tampak && t >= T.meow + 0.2;
  if (dunia.koper.visible) { const off = keKamera(new THREE.Vector3(sm.x + 0.11, MEJA_Y, sm.z - 0.01), 0.0); dunia.koper.position.copy(off); dunia.koper.position.y = sm.y; dunia.koper.rotation.y = 0.3; }
  dunia.surat.visible = t >= T.meowSelesai + 0.3 && t < T.ayo;
  if (dunia.surat.visible) { const d = eo(seg(t, T.meowSelesai + 0.3, T.meowSelesai + 0.7)); dunia.surat.position.set(LAPTOP[0] + 0.02, MEJA_Y + 0.03 + 0.08 * (1 - d), LAPTOP[2] + 0.02); dunia.surat.rotation.z = 0.15; }
  dunia.pool.visible = t >= T.pooling - 0.15 && t < T.mulih + 0.4;
  if (dunia.pool.visible) { dunia.pool.position.set(POOL[0], MEJA_Y, POOL[1]); dunia.pool.scale.setScalar(Math.max(0.001, pop(t, T.pooling - 0.15, 0.4) * (1 - seg(t, T.mulih + 0.1, T.mulih + 0.4))));
    (dunia.pool.userData.air as THREE.Mesh).position.y = 0.046 + 0.002 * Math.sin(f * 0.4); }
  dunia.kartuXP.visible = t >= T.xp - 0.3 && t < T.dobel + 0.9;
  if (dunia.kartuXP.visible) {
    const naik = io(seg(t, T.xp - 0.3, T.xp + 0.1)), r = seg(t, T.dobel, T.dobel + 0.8);
    dunia.kartuXP.position.copy(tanganAku).add(new THREE.Vector3(0, 0.05 * naik, 0)); dunia.kartuXP.lookAt(cam.position); dunia.kartuXP.scale.setScalar(BESAR);
    dunia.kartuXP.children.forEach((h, i) => { const s = i ? 1 : -1; h.position.set(s * 0.02 * r, -0.25 * r * r, 0); h.rotation.z = s * 0.8 * r; });
  }
  dunia.gantungan.visible = t >= T.skin - 0.15 && t < T.bonus + 0.3;
  if (dunia.gantungan.visible) { dunia.gantungan.position.copy(tanganAku).add(new THREE.Vector3(0, 0.02, 0)); dunia.gantungan.rotation.set(0, Math.atan2(cam.position.x - tanganAku.x, cam.position.z - tanganAku.z), Math.sin(f * 0.2) * 0.1);
    dunia.gantungan.scale.setScalar(BESAR * pop(t, T.skin - 0.15, 0.3)); }
  // amplop BONUS? diangkat di "Bonus akhir tahun?", semua menatapnya lalu diam (jangkrik)
  dunia.amplop.visible = t >= T.bonus - 0.1 && t < T.iku + 0.1;
  if (dunia.amplop.visible) { dunia.amplop.position.copy(tanganAku).add(new THREE.Vector3(0, 0.03 + 0.005 * Math.sin(f * 0.3), 0)); dunia.amplop.lookAt(cam.position); dunia.amplop.scale.setScalar(BESAR * pop(t, T.bonus - 0.1, 0.3)); }
  dunia.dompet.visible = t >= T.dompete - 0.5 && t < T.yaWis + 0.2;
  if (dunia.dompet.visible) { dunia.dompet.position.copy(tanganAku); dunia.dompet.rotation.set(0.5, Math.atan2(cam.position.x - tanganAku.x, cam.position.z - tanganAku.z), 0);
    (dunia.dompet.userData.atas as THREE.Group).rotation.x = -1.6 * eo(seg(t, T.dompete, T.dompete + 0.2)); dunia.dompet.scale.setScalar(BESAR); }
  const tNg = T.dompete + 0.05;
  dunia.ngengat.visible = t >= tNg && t < tutupLaptop;
  if (dunia.ngengat.visible) {
    const kk = seg(t, tNg, tNg + 1.4), lampu = new THREE.Vector3(-0.62, MEJA_Y + 0.3, -0.12);
    const p = tanganAku.clone().lerp(lampu, eo(kk)); const a = t * 5;
    p.add(new THREE.Vector3(Math.cos(a) * 0.05 * kk, Math.sin(a * 1.3) * 0.03, Math.sin(a) * 0.05 * kk)); p.y += Math.sin(Math.PI * kk) * 0.1;
    dunia.ngengat.position.copy(p); dunia.ngengat.lookAt(cam.position); dunia.ngengat.scale.set(Math.abs(Math.sin(f * 1.4)) * 0.8 + 0.2, 1, 1);
  }

  // ---------- kardus kepala kucing (turun di "monsternya", penyok setelah ditembak) ----------
  dunia.kardus.visible = pakaiKardus(t); // dilepas sebelum punchline: wajahku terlihat di "Lha aku cutine kapan?"
  if (dunia.kardus.visible) {
    const turun = eo(seg(t, T.monsternya + 0.1, T.monsternya + 0.45)), penyok = t >= T.tugas + 0.1 ? 1 : 0;
    const s = 1.35 * (aku.mesh.scale.y / SKALA.aku);
    const angkat = io(seg(t, lepasKardus, lepasKardus + 0.35)); // diangkat ke atas lalu hilang
    dunia.kardus.position.copy(keKamera(kepalaAku, 0.04)).add(new THREE.Vector3(0, -0.2 * s + (1 - turun) * 0.35 + angkat * 0.6, 0));
    dunia.kardus.rotation.set(0, Math.atan2(cam.position.x - kepalaAku.x, cam.position.z - kepalaAku.z), sa.roll * 0.8 + penyok * 0.15 + Math.sin(f * 0.6) * 0.03 * (duduk ? 0 : 1));
    dunia.kardus.scale.set(s * (1 + 0.06 * penyok), s * (1 - 0.15 * penyok), s);
  }

  // ---------- bus mudik ----------
  const tBus = T.ayo - 0.2, tPergi = T.surungen;
  dunia.bus.visible = t >= tBus && t < tPergi + 0.9 && !dalamGame;
  if (dunia.bus.visible) {
    const datang = eo(seg(t, tBus, tBus + 0.8)), pergi = io(seg(t, tPergi, tPergi + 0.9));
    const x = THREE.MathUtils.lerp(THREE.MathUtils.lerp(BUS_DATANG[0], BUS_NYANGKUT[0], datang), -1.25, pergi);
    const selip = t >= T.busnya && t < tPergi ? Math.sin(f * 2.2) * 0.003 : 0;
    const jatuh = x < -0.85 ? (x + 0.85) * (x + 0.85) * 6 : 0; // lewat tepi meja -> jatuh
    dunia.bus.position.set(x + selip, MEJA_Y + 0.004 - jatuh + (t >= T.busnya && t < tPergi ? Math.abs(Math.sin(f * 1.1)) * 0.004 : 0), BUS_NYANGKUT[1]);
    dunia.bus.rotation.set(0, 0, (t >= T.busnya && t < tPergi ? Math.sin(f * 1.7) * 0.03 : 0) + (x < -0.85 ? (x + 0.85) * 2.5 : 0));
    const putar = t < tBus + 0.8 ? (t - tBus) * 40 : t >= T.busnya && t < tPergi ? (t - T.busnya) * 60 : t >= tPergi ? (t - tPergi) * 40 : 0;
    dunia.roda.forEach((r) => (r.rotation.y = putar));
  }
  jendela.mesh.visible = peluruJendela(t) && dunia.bus.visible;
  if (jendela.mesh.visible) { jendela.draw({ ekspresi: "senang", talk: t < T.surungen + 0.3 ? Math.max(0, Math.sin(f * 1.25)) : 0, lambai: Math.sin(f * 0.6) > 0 ? 1 : 0, kedip: 0 });
    jendela.place(dunia.bus.position.x - 0.05, MEJA_Y + 0.11, BUS_NYANGKUT[1] + 0.06, cam, 10, 0.8, 0.8); }
  // termos peluru lembur di dunia game
  dunia.termos.visible = sl.tampak && dalamGame && t < T.tugas - 0.3;
  if (dunia.termos.visible) { dunia.termos.position.set(sl.x + 0.18, 0.12 + 0.12 * Math.max(0, Math.sin(f * 0.15)), sl.z + 0.05); dunia.termos.scale.setScalar(5); }

  // ---------- tulisan pop ----------
  tampilSprite(sp.kaget, t, T.cuti, T.cuti + 1.4, kepalaAku.clone().add(new THREE.Vector3(0, 0.32, 0)), 0.11);
  tampilSprite(sp.label, t, T.meowSelesai + 0.2, T.peluruMulai - 0.2, new THREE.Vector3(MEOW_DARAT[0], MEJA_Y + 0.34, MEOW_DARAT[1]), 0.03);
  tampilSprite(sp.bar, t, DALAM_GAME[0] + 0.2, T.tugas + 0.1, kepalaAku.clone().add(new THREE.Vector3(0, 0.55, 0)), 0.07);
  tampilSprite(sp.bar2, t, T.tugas + 0.1, DALAM_GAME[1], kepalaAku.clone().add(new THREE.Vector3(0, 0.55, 0)), 0.07);
  tampilSprite(sp.hp, t, T.tugas + 0.1, T.tugas + 1.3, kepalaAku.clone().add(new THREE.Vector3(0.15, 0.4 + 0.3 * seg(t, T.tugas + 0.1, T.tugas + 1.3), 0)), 0.12);

  return (
    <>
      <primitive object={dunia.root} dispose={null} />
      <EffectComposer multisampling={mutu === "render" ? 4 : 2} autoClear={false}>
        <N8AO aoRadius={0.12} distanceFalloff={0.3} intensity={1.8} color="#140a24" aoSamples={mutu === "render" ? 16 : 8} denoiseSamples={mutu === "render" ? 8 : 4} denoiseRadius={6} halfRes={mutu !== "render"} />
        <Bloom intensity={0.9} luminanceThreshold={0.85} luminanceSmoothing={0.3} mipmapBlur />
        <ToneMapping mode={ToneMappingMode.NEUTRAL} />
        <HueSaturation saturation={0.08} />
        <BrightnessContrast contrast={0.05} />
        <Vignette offset={0.3} darkness={0.5} />
      </EffectComposer>
    </>
  );
};

const useFontSiap = () => {
  const [siap, setSiap] = useState(false);
  const [h] = useState(() => delayRender("font npc minta cuti"));
  useEffect(() => {
    Promise.all([document.fonts.load(`800 52px ${GAYA.font}`), document.fonts.load(`600 30px ${GAYA.font}`), document.fonts.load(`400 30px ${GAYA.piksel}`)])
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
  const t = useCurrentFrame() / FPS, mulai = T.npc + 0.6, akhir = tutupLaptop + 0.4;
  if (t < mulai || t >= akhir) return null;
  const k = pop(t, mulai, 0.4), keluar = 1 - seg(t, akhir - 0.35, akhir);
  return (
    <div style={{ position: "absolute", top: 250, left: 80, right: 80, textAlign: "center", fontFamily: GAYA.font, fontWeight: 800, fontSize: 54, lineHeight: 1.2,
      color: "#ffffff", WebkitTextStroke: `10px ${GAYA.dark}`, paintOrder: "stroke", transform: `scale(${k})`, opacity: keluar }}>
      Kalau kamu NPC,<br /><span style={{ color: GAYA.accent }}>minta cuti berapa hari? 👇</span>
    </div>
  );
};

/** kamar menggelap sesaat setelah laptop menutup (kardus dilepas dalam gelap), lalu terang lagi = frame 0 */
const Gelap: React.FC = () => { const o = gelapAkhir(useCurrentFrame() / FPS); return o > 0.001 ? <AbsoluteFill style={{ background: "#05060c", opacity: o }} /> : null; };

/** pengali semua efek suara (revisi 27 Des: efek & musik terlalu keras dibanding narator & tokoh) */
const SFX = 0.6;
/** efek suara: [berkas, detik, volume]. audio/<id>.mp3 = ElevenLabs (kredit "ElevenLabs"); jangkrik dari Hitung Mundur (ElevenLabs) */
const EFEK: [string, number, number][] = [
  ["laptop-buka", 0.1, 0.5], ["sfx/pop", T.cuti, 0.45],
  ["sfx/whoosh", T.meow - 0.25, 0.3], ["koper", T.meow + 0.5, 0.4], ["sfx/pop", T.meow + 0.55, 0.35],
  ["sfx/piksel", T.peluruMulai - 0.3, 0.35], ["tembak", T.tembak1, 0.4], ["sfx/whoosh", T.disimpen, 0.25], ["tembak", T.tembak2, 0.4],
  ["sfx/pop", T.pooling - 0.15, 0.4], ["retak", T.dobel, 0.5], ["sfx/ding", T.skin - 0.1, 0.3],
  ["jangkrik", T.bonusSelesai, 0.5], ["ngengat", T.dompete + 0.05, 0.5],
  ["kardus", T.monsternya + 0.35, 0.5], ["sfx/whoosh", DALAM_GAME[0] - 0.3, 0.35], ["sfx/piksel", DALAM_GAME[0] + 0.1, 0.3],
  ["tembak", T.tugas, 0.5], ["kena", T.tugas + 0.1, 0.55],
  ["sfx/whoosh", DALAM_GAME[1] - 0.1, 0.3], ["klakson", T.ayo + 0.1, 0.45], ["roda-selip", T.busnya + 0.1, 0.45],
  ["klakson", T.surungen + 0.15, 0.4], ["sfx/ding", T.lalu + 0.35, 0.45], ["sfx/rimshot", T.cutine + 0.6, 0.35],
  ["laptop-tutup", tutupLaptop + 0.22, 0.55],
];

/** musik latar: "Comedy" oleh Aderito CARAPITO (CC BY-SA 3.0, kredit di proyek/cerita-suka-suka/cerita-npc-minta-cuti/kredit-audio.md): ducking saat ada suara, diam di "Bonus akhir tahun?" & sebelum punchline */
const bobotBicara = (t: number) => SUSUNAN.reduce((m, p) => Math.max(m, t >= p.mulai - 0.1 && t <= p.selesai + 0.15 ? 1 : 0), 0);
const volumeMusik = (fr: number) => {
  const t = fr / FPS;
  const hening = Math.min(1, (1 - seg(t, T.bonus - 0.2, T.bonus)) + seg(t, T.iku - 0.3, T.iku + 0.2)) * Math.min(1, (1 - seg(t, T.lha - 0.6, T.lha - 0.3)) + seg(t, tutupLaptop + 0.3, tutupLaptop + 0.6));
  const tepi = seg(t, 0, 0.6) * (1 - seg(t, DURASI_DETIK - 0.6, DURASI_DETIK));
  return (0.14 - 0.08 * bobotBicara(t)) * Math.max(0, hening) * tepi;
};

export const NpcMintaCuti: React.FC = () => {
  const siap = useFontSiap();
  const f = useCurrentFrame(), t = f / FPS;
  const adaMusik = useMemo(() => getStaticFiles().some((s) => s.name === `${NAMA}/audio/musik.mp3`), []);
  const buram = BURAM.reduce((m, [a, b]) => Math.max(m, t >= a && t < b ? Math.sin(Math.PI * seg(t, a, b)) : 0), 0);
  return (
    <AbsoluteFill style={{ background: GAYA.langitMalam }}>
      <Audio src={staticFile(`${NAMA}/vo.mp3`)} />
      {adaMusik && <Audio src={staticFile(`${NAMA}/audio/musik.mp3`)} loop volume={volumeMusik} />}
      {EFEK.map(([nama, detik, vol], i) => (
        <Sequence key={i} from={Math.max(0, F(detik))} durationInFrames={F(2.5)} layout="none">
          <Audio src={staticFile(`${NAMA}/audio/${nama}.mp3`)} volume={vol * SFX} />
        </Sequence>
      ))}
      {siap && (
        <AbsoluteFill style={{ filter: buram > 0.01 ? `blur(${(buram * 14).toFixed(1)}px)` : undefined }}>
          <ThreeCanvas width={1080} height={1920} shadows="soft" camera={{ fov: 40, near: 0.01, far: 200 }}
            gl={{ antialias: false, stencil: false, powerPreference: "high-performance" }}>
            <Adegan />
          </ThreeCanvas>
        </AbsoluteFill>
      )}
      <Gelap />
      <Wordmark />
      <Ajakan />
      <CaptionKartun kata={TRANSKRIP.kata} />
    </AbsoluteFill>
  );
};


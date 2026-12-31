// Tegar mini (three.js, bentuk orisinal sederhana) berlari di puncak bola. Kamera sama dengan gerak.ts.
import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { WARNA, type Waktu } from "./gaya";
import { ARAH_PELARI, JARAK_KAMERA, POROS, R_BOLA, halus, jepit, kameraPada, keluar } from "./gerak";

const TINGGI = 124;
const LANGKAH = 2.6; // langkah penuh per detik

const Bahan: React.FC<{ warna: string }> = ({ warna }) => <meshStandardMaterial color={warna} roughness={0.75} />;

/** batang membulat, berawal dari engsel di atas */
const Batang: React.FC<{ r: number; p: number; warna: string }> = ({ r, p, warna }) => (
  <mesh position={[0, -p / 2, 0]}>
    <capsuleGeometry args={[r, p, 6, 14]} />
    <Bahan warna={warna} />
  </mesh>
);

const Kaki: React.FC<{ sisi: 1 | -1; f: number }> = ({ sisi, f }) => {
  const paha = -Math.sin(f) * 0.75 - 0.15;
  const lutut = 0.25 + Math.max(0, Math.cos(f + 0.5)) * 1.15;
  return (
    <group position={[0.062 * sisi, 0.36, 0]} rotation={[paha, 0, 0]}>
      <Batang r={0.056} p={0.14} warna={WARNA.hitam} />
      <group position={[0, -0.16, 0]} rotation={[lutut, 0, 0]}>
        <Batang r={0.043} p={0.13} warna={WARNA.hitam} />
        <mesh position={[0, -0.165, 0.03]} scale={[0.052, 0.036, 0.09]}>
          <sphereGeometry args={[1, 18, 12]} />
          <Bahan warna={WARNA.sepatu} />
        </mesh>
        <mesh position={[0, -0.192, 0.03]} scale={[0.05, 0.014, 0.09]}>
          <sphereGeometry args={[1, 18, 8]} />
          <Bahan warna={WARNA.oranye} />
        </mesh>
      </group>
    </group>
  );
};

const Lengan: React.FC<{ sisi: 1 | -1; f: number }> = ({ sisi, f }) => (
  <group position={[0.135 * sisi, 0.575, 0]} rotation={[Math.sin(f) * 0.8, 0, 0.16 * sisi]}>
    <Batang r={0.041} p={0.11} warna={WARNA.kaus} />
    <group position={[0, -0.125, 0]} rotation={[-1.45, 0, 0]}>
      <Batang r={0.036} p={0.1} warna={WARNA.kaus} />
      <mesh position={[0, -0.135, 0]}>
        <sphereGeometry args={[0.04, 14, 12]} />
        <Bahan warna={WARNA.kulit} />
      </mesh>
    </group>
  </group>
);

const Tubuh: React.FC<{ t: number }> = ({ t }) => {
  const f = t * LANGKAH * Math.PI * 2 * 0.5;
  return (
    <group position={[0, 0.035 + Math.abs(Math.sin(f)) * 0.045, 0]} rotation={[0.13, 0, 0]}>
      <Kaki sisi={1} f={f} />
      <Kaki sisi={-1} f={f + Math.PI} />
      <Lengan sisi={1} f={f} />
      <Lengan sisi={-1} f={f + Math.PI} />
      <mesh position={[0, 0.5, 0]} scale={[1.05, 1, 0.8]}>
        <capsuleGeometry args={[0.108, 0.13, 8, 20]} />
        <Bahan warna={WARNA.kaus} />
      </mesh>
      {/* rompi lari: dua tali depan + panel punggung */}
      {[1, -1].map((s) => (
        <mesh key={s} position={[0.056 * s, 0.525, 0.072]} rotation={[-0.08, 0, 0.1 * s]}>
          <capsuleGeometry args={[0.027, 0.13, 6, 12]} />
          <Bahan warna={WARNA.hitam} />
        </mesh>
      ))}
      <mesh position={[0, 0.53, -0.055]} scale={[0.1, 0.105, 0.05]}>
        <sphereGeometry args={[1, 20, 14]} />
        <Bahan warna={WARNA.hitam} />
      </mesh>
      <mesh position={[0, 0.375, 0]} scale={[1.05, 0.6, 0.85]}>
        <sphereGeometry args={[0.11, 20, 14]} />
        <Bahan warna={WARNA.hitam} />
      </mesh>
      <group position={[0, 0.81, 0.02]} rotation={[-0.1, 0, 0]}>
        <mesh>
          <sphereGeometry args={[0.158, 28, 22]} />
          <Bahan warna={WARNA.kulit} />
        </mesh>
        {/* rambut: tempurung + belah tengah */}
        <mesh position={[0, 0.03, -0.022]} rotation={[-0.42, 0, 0]}>
          <sphereGeometry args={[0.17, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
          <meshStandardMaterial color={WARNA.hitam} roughness={0.6} side={2} />
        </mesh>
        {[1, -1].map((s) => (
          <group key={s}>
            <mesh position={[0.068 * s, 0.104, 0.108]} rotation={[0.5, 0, 0.6 * s]} scale={[0.075, 0.035, 0.045]}>
              <sphereGeometry args={[1, 18, 12]} />
              <Bahan warna={WARNA.hitam} />
            </mesh>
            <mesh position={[0.156 * s, -0.01, 0]}>
              <sphereGeometry args={[0.03, 12, 10]} />
              <Bahan warna={WARNA.kulit} />
            </mesh>
            <mesh position={[0.056 * s, 0.0, 0.146]} scale={[0.018, 0.026, 0.012]}>
              <sphereGeometry args={[1, 14, 12]} />
              <meshBasicMaterial color={WARNA.gelap} />
            </mesh>
          </group>
        ))}
        {/* senyum */}
        <mesh position={[0, -0.05, 0.142]} rotation={[0.3, 0, Math.PI]}>
          <torusGeometry args={[0.034, 0.007, 8, 18, Math.PI]} />
          <meshBasicMaterial color={WARNA.gelap} />
        </mesh>
      </group>
    </group>
  );
};

export const Pelari: React.FC<{ t: number; w: Waktu }> = ({ t, w }) => {
  const mulai = w.bolaUtuh - 0.1;
  if (t < mulai) return null;
  const c = kameraPada(t, w);
  const u = t - mulai;
  // jatuh, mendarat, memantul sekali
  const tinggi = u < 0.35 ? 90 * (1 - (u / 0.35) ** 2) : 22 * Math.sin(Math.PI * jepit((u - 0.35) / 0.28));
  const muncul = keluar(u / 0.22);
  const gepeng = 1 - 0.16 * Math.sin(Math.PI * jepit((u - 0.3) / 0.16));
  const s = TINGGI * muncul;
  return (
    <ThreeCanvas
      flat
      width={1080}
      height={1920}
      style={{ position: "absolute", inset: 0 }}
      camera={{ fov: (2 * Math.atan(960 / JARAK_KAMERA) * 180) / Math.PI, position: [0, 0, JARAK_KAMERA], near: 100, far: 5000 }}
    >
      <ambientLight intensity={1.7} color="#FFF1E2" />
      <directionalLight position={[-400, 900, 900]} intensity={2.1} color="#FFF6EA" />
      <directionalLight position={[700, 200, -300]} intensity={1.3} color={WARNA.oranye} />
      <group position={POROS} rotation={[c.angguk, c.toleh, 0]} scale={c.zoom}>
        <group position={[0, R_BOLA + 2, 0]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.8, 1]}>
            <circleGeometry args={[34 - tinggi * 0.12, 32]} />
            <meshBasicMaterial color="#7A3410" transparent opacity={0.3 * halus(u / 0.3)} depthWrite={false} />
          </mesh>
          <group
            position={[0, tinggi, 0]}
            rotation={[0, Math.PI / 2 - ARAH_PELARI, 0]}
            scale={[s * (2 - gepeng), s * gepeng, s * (2 - gepeng)]}
          >
            <Tubuh t={t} />
          </group>
        </group>
      </group>
    </ThreeCanvas>
  );
};

import React, { useEffect, useMemo, useState } from "react";
import { continueRender, delayRender, random } from "remotion";
import { FONT, JUDUL_SIAP, L, PERGI, TIBA, W, type Titik } from "../gaya";
import { Kanvas, type Huruf } from "./Teks";

// ---------- Huruf menjadi titik ----------
const simpanan = new Map<string, Titik[]>();

const baca = (huruf: Huruf[], langkah: number): Titik[] => {
  const kanvas = document.createElement("canvas");
  kanvas.width = 1080;
  kanvas.height = 1920;
  const ctx = kanvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  for (const h of huruf) {
    ctx.font = `800 ${h.ukuran}px ${FONT.judul}`;
    ctx.fillText(h.teks, h.x, h.y);
  }
  const { data } = ctx.getImageData(0, 0, 1080, 1920);
  const titik: Titik[] = [];
  for (let y = 0; y < 1920; y += langkah) {
    for (let x = 0; x < 1080; x += langkah) {
      if (data[(y * 1080 + x) * 4 + 3] > 120) titik.push({ x, y });
    }
  }
  return titik;
};

/** Titik-titik yang membentuk huruf (font judul). `huruf` harus konstanta di luar komponen. */
export const useTitikHuruf = (huruf: Huruf[], langkah: number): Titik[] => {
  const kunci = `${langkah}|${JSON.stringify(huruf)}`;
  const [titik, setTitik] = useState<Titik[]>(() => simpanan.get(kunci) ?? []);
  // Ditahan sejak komponen dibuat, supaya tidak ada frame yang terender sebelum titiknya siap.
  const [tunggu] = useState(() =>
    simpanan.has(kunci) ? null : delayRender(`Membaca bentuk huruf ${huruf.map((h) => h.teks).join(" ")}`),
  );
  useEffect(() => {
    if (tunggu === null) return;
    let batal = false;
    JUDUL_SIAP.then(() => {
      const hasil = simpanan.get(kunci) ?? baca(huruf, langkah);
      simpanan.set(kunci, hasil);
      if (!batal) setTitik(hasil);
    }).finally(() => continueRender(tunggu));
    return () => {
      batal = true;
    };
  }, [kunci, huruf, langkah, tunggu]);
  return titik;
};

// ---------- Butiran ----------
/** Satu kotak kecil dalam bentuk path, agar ribuan butir tetap ringan. */
export const butir = (x: number, y: number, s: number) =>
  `M${(x - s / 2).toFixed(1)} ${(y - s / 2).toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`;

const TINGKAT = [0.2, 0.45, 0.7, 1];

type PropsAbu = {
  f: number;
  titik: Titik[];
  /** kumpul = abu menjadi huruf; runtuh = huruf menjadi abu. */
  mode: "kumpul" | "runtuh";
  mulai: number;
  /** Lama satu butir bergerak (frame). */
  lama: number;
  /** Lama sapuan dari kiri ke kanan (frame). */
  sapuan: number;
  /** Arah dan jauhnya butir terbawa. */
  angin: Titik;
  warna?: string;
  ukuran?: number;
  benih: string;
};

export const Abu: React.FC<PropsAbu> = ({
  f,
  titik,
  mode,
  mulai,
  lama,
  sapuan,
  angin,
  warna = W.terang,
  ukuran = 9,
  benih,
}) => {
  const tetap = useMemo(() => {
    const xs = titik.map((t) => t.x);
    const kiri = Math.min(...xs, 1080);
    const lebar = Math.max(1, Math.max(...xs, 0) - kiri);
    return titik.map((t, i) => ({
      ...t,
      u: (t.x - kiri) / lebar,
      a: random(`${benih}-a${i}`),
      b: random(`${benih}-b${i}`),
      c: random(`${benih}-c${i}`),
    }));
  }, [titik, benih]);

  if (f < mulai || f > mulai + sapuan + lama * 1.25 + 14) return null;

  const jalur = ["", "", "", ""];
  for (const t of tetap) {
    const awal = mulai + t.u * sapuan + t.a * 10;
    const p = L(f, [awal, awal + lama * (0.65 + 0.6 * t.b)], [0, 1]);
    if (p <= 0 || (mode === "runtuh" && p >= 1)) continue;
    const jauh = mode === "runtuh" ? PERGI(p) : 1 - TIBA(p);
    const putar = Math.sin(p * 5 + t.c * 6.28) * 34 * jauh;
    const x = t.x + angin.x * jauh * (0.4 + 1.1 * t.c) + putar + (t.b - 0.5) * 150 * jauh;
    const y = t.y + angin.y * jauh * (0.45 + 0.9 * t.a) + putar * 0.5;
    const terang = mode === "runtuh" ? 1 - p : p;
    jalur[Math.min(3, Math.floor(terang * 4))] += butir(x, y, ukuran * (0.55 + 0.7 * t.b) * (1 - 0.5 * jauh));
  }
  return (
    <Kanvas>
      {jalur.map((d, i) => (d ? <path key={i} d={d} fill={warna} opacity={TINGKAT[i]} /> : null))}
    </Kanvas>
  );
};

/** Topeng untuk huruf utuh, seirama dengan sapuan <Abu>. x0/x1 = tepi kiri dan kanan huruf. */
export const topengSapu = (
  f: number,
  mode: "kumpul" | "runtuh",
  mulai: number,
  sapuan: number,
  x0: number,
  x1: number,
): React.CSSProperties => {
  const x = L(f, [mulai, mulai + sapuan], [x0 - 70, x1 + 70]);
  const [kiri, kanan] = mode === "runtuh" ? ["transparent", "#000"] : ["#000", "transparent"];
  const g = `linear-gradient(90deg, ${kiri} ${(x - 45).toFixed(1)}px, ${kanan} ${(x + 45).toFixed(1)}px)`;
  return { maskImage: g, WebkitMaskImage: g };
};

/** Abu halus yang selalu melayang di udara. */
export const AbuUdara: React.FC<{ f: number; warna?: string; opacity?: number }> = ({
  f,
  warna = W.terang,
  opacity = 0.22,
}) => {
  let d = "";
  for (let i = 0; i < 70; i++) {
    const a = random(`udara-a${i}`);
    const b = random(`udara-b${i}`);
    const c = random(`udara-c${i}`);
    const y = (((b * 2000 + f * (0.5 + 1.3 * c)) % 2000) + 2000) % 2000;
    const x = a * 1120 - 20 + Math.sin(f / (50 + 40 * b) + c * 6.28) * 36;
    d += butir(x, y - 40, 2 + 4.5 * c);
  }
  return (
    <Kanvas style={{ opacity }}>
      <path d={d} fill={warna} />
    </Kanvas>
  );
};

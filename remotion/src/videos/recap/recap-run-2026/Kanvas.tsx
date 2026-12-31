// Kalender, rute, dan bola garis: digambar di kanvas 2D memakai proyeksi dari gerak.ts.
import React, { useLayoutEffect, useMemo, useRef } from "react";
import { HURUF, WARNA, type Waktu } from "./gaya";
import {
  KOTAK, POROS, R_BOLA, campur, denyutPada, gambarSorot, halus, jepit, kameraPada, keLayar, lihat, mulaiLari,
  DURASI_GAMBAR, progresLari, pusatKotak, seg, sorotPada, susunJalur, terbangPada, titikRute,
  type DataLari, type TitikTampil,
} from "./gerak";

const BULAN = ["JAN", "FEB", "MAR", "APR", "MEI", "JUN", "JUL", "AGU", "SEP", "OKT", "NOV", "DES"];
const LAPIS = 7;

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const warnaCampur = (a: string, b: string, p: number) => {
  const [x, y] = [rgb(a), rgb(b)];
  return `rgb(${x.map((v, i) => Math.round(campur(v, y[i], p))).join(",")})`;
};

type Gores = { warna: string; tebal: number; alfa: number; cahaya: number };

/** garis + cahaya lembut; titik dikelompokkan menurut terang supaya sisi belakang bola redup */
const goreskan = (k: CanvasRenderingContext2D, titik: TitikTampil[], g: Gores, saring?: (terang: number) => boolean) => {
  if (titik.length < 2) return;
  const tingkat = titik.map((p) => Math.round(p.terang * LAPIS));
  k.strokeStyle = g.warna;
  k.lineJoin = "round";
  k.lineCap = "butt";
  let a = 0;
  while (a < titik.length - 1) {
    let b = a + 1;
    while (b < titik.length - 1 && tingkat[b] === tingkat[a]) b++;
    const terang = tingkat[a] / LAPIS;
    if (!saring || saring(terang)) {
      k.beginPath();
      k.moveTo(titik[a].x, titik[a].y);
      for (let i = a + 1; i <= b; i++) k.lineTo(titik[i].x, titik[i].y);
      if (g.cahaya > 0.01) {
        for (const [kali, alfa] of [[7, 0.07], [4, 0.11], [2.2, 0.18]]) {
          k.lineWidth = g.tebal * kali;
          k.globalAlpha = jepit(g.alfa * terang * alfa * g.cahaya);
          k.stroke();
        }
      }
      k.lineWidth = g.tebal;
      k.globalAlpha = jepit(g.alfa * terang);
      k.stroke();
    }
    a = b;
  }
  k.globalAlpha = 1;
};

const ujung = (k: CanvasRenderingContext2D, p: TitikTampil, warna: string, r: number, alfa: number) => {
  const c = k.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 4);
  c.addColorStop(0, warna);
  c.addColorStop(1, "rgba(255,255,255,0)");
  k.globalAlpha = 0.55 * alfa;
  k.fillStyle = c;
  k.beginPath();
  k.arc(p.x, p.y, r * 4, 0, Math.PI * 2);
  k.fill();
  k.globalAlpha = alfa;
  k.fillStyle = "#FFFFFF";
  k.beginPath();
  k.arc(p.x, p.y, r, 0, Math.PI * 2);
  k.fill();
  k.globalAlpha = 1;
};

const potong = (titik: TitikTampil[], p: number) => titik.slice(0, Math.max(1, Math.ceil(p * titik.length)));

const gambar = (k: CanvasRenderingContext2D, d: DataLari, jalur: ReturnType<typeof susunJalur>, t: number, w: Waktu, ungu: string) => {
  const n = d.lari.length;
  const c = kameraPada(t, w);
  const denyut = denyutPada(t, w);
  const sorot = sorotPada(t, w);
  const redup = campur(1, 0.25, sorot);
  k.clearRect(0, 0, 1080, 1920);

  // kotak bulan yang sedang terisi terangkat ke arah penonton
  const angkat = BULAN.map((_, b) => {
    let x = 0;
    d.lari.forEach((l, i) => {
      if (l.bulan === b + 1) {
        const a = mulaiLari(i, n, w);
        x = Math.max(x, Math.sin(Math.PI * seg(t, a - 0.35, a + DURASI_GAMBAR + 0.35)));
      }
    });
    return x * 46;
  });

  const kotak = 1 - halus(seg(t, w.lepas - 0.05, w.lepas + 0.45));
  if (kotak > 0) {
    BULAN.forEach((nama, b) => {
      const isi = d.lari.some((l) => l.bulan === b + 1);
      const m = pusatKotak(b + 1);
      const proy = (x: number, y: number) => keLayar(lihat([m[0] + x, m[1] + y, angkat[b]], c));
      const [x, y] = [KOTAK.w / 2, KOTAK.h / 2];
      const s = [proy(-x, y), proy(x, y), proy(x, -y), proy(-x, -y)];
      k.globalAlpha = kotak * (isi ? 0.62 : 0.24);
      k.fillStyle = "#FFFFFF";
      k.shadowColor = "rgba(184,67,10,0.22)";
      k.shadowBlur = angkat[b] * 0.6;
      k.shadowOffsetY = angkat[b] * 0.3;
      k.beginPath();
      k.moveTo((s[0][0] + s[1][0]) / 2, (s[0][1] + s[1][1]) / 2);
      for (let i = 1; i <= 4; i++) k.arcTo(s[i % 4][0], s[i % 4][1], s[(i + 1) % 4][0], s[(i + 1) % 4][1], 20);
      k.closePath();
      k.fill();
      k.shadowColor = "transparent";
      k.globalAlpha = kotak * (isi ? 1 : 0.42);
      k.fillStyle = isi ? WARNA.gelap : WARNA.pendukung;
      k.font = `800 28px ${HURUF}`;
      k.textBaseline = "middle";
      const l = proy(-x + 16, y - 24);
      k.fillText(nama, l[0], l[1]);
      k.globalAlpha = 1;
    });
  }

  const semua = jalur.map((j) => ({ j, titik: titikRute(j, jalur.length, t, w, c, angkat[j.bulan - 1]) }));
  const gores = (indeks: number, urut: number): Gores => {
    const a = mulaiLari(indeks, n, w) + DURASI_GAMBAR;
    const panas = t < a ? 1 : 1 - halus((t - a) / 0.9);
    const p = terbangPada(t, urut, jalur.length, w);
    return {
      warna: WARNA.oranye,
      tebal: campur(campur(2.6, 5, panas), 4, p) + denyut * 5,
      alfa: campur(campur(0.8, 1, panas), 0.92, p) * redup,
      cahaya: Math.max(panas, 0.45 * p, Math.sin(Math.PI * p)) * redup + denyut * 1.6,
    };
  };

  // sisi belakang bola -> badan bola -> sisi depan
  const bola = halus(seg(t, w.bolaUtuh - 0.8, w.bolaUtuh));
  const belakang = (x: number) => x < 0.5;
  if (bola > 0) {
    for (const { j, titik } of semua) if (!(j.sorotan && sorot > 0)) goreskan(k, titik, gores(j.indeks, j.urut), belakang);
    const [px, py] = keLayar(lihat(POROS, c));
    const r = (R_BOLA + 3) * c.zoom * 1.012;
    const isi = k.createRadialGradient(px - r * 0.3, py - r * 0.35, r * 0.1, px, py, r);
    isi.addColorStop(0, "rgba(255,255,255,0.75)");
    isi.addColorStop(0.75, "rgba(255,240,226,0.42)");
    isi.addColorStop(1, "rgba(252,100,18,0.20)");
    k.globalAlpha = bola;
    k.fillStyle = isi;
    k.beginPath();
    k.arc(px, py, r, 0, Math.PI * 2);
    k.fill();
    k.globalAlpha = 1;
  }
  for (const { j, titik } of semua) {
    if (j.sorotan && sorot > 0) continue;
    const p = progresLari(t, j.indeks, n, w);
    if (p <= 0) continue;
    const tampil = p < 1 ? potong(titik, p) : titik;
    goreskan(k, tampil, gores(j.indeks, j.urut), bola > 0 ? (x) => !belakang(x) : undefined);
    if (p < 1) ujung(k, tampil[tampil.length - 1], WARNA.oranye, 5.5, jepit((1 - p) * 8));
  }

  const s = semua.find((x) => x.j.sorotan);
  if (s && sorot > 0) {
    const warna = warnaCampur(WARNA.oranye, ungu, sorot);
    const p = gambarSorot(t, w);
    goreskan(k, s.titik, { warna, tebal: 4, alfa: campur(0.92, 0.35, sorot), cahaya: 0 });
    if (p > 0) {
      const tampil = potong(s.titik, p);
      goreskan(k, tampil, { warna, tebal: campur(4, 10, sorot), alfa: 1, cahaya: sorot });
      if (p < 1) ujung(k, tampil[tampil.length - 1], ungu, 10, jepit((1 - p) * 8));
    }
  }
};

export const Kanvas: React.FC<{ data: DataLari; t: number; w: Waktu; ungu: string; siap: boolean }> = ({ data, t, w, ungu, siap }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const jalur = useMemo(() => susunJalur(data), [data]);
  useLayoutEffect(() => {
    const k = ref.current?.getContext("2d");
    if (k) gambar(k, data, jalur, t, w, ungu);
  }, [data, jalur, t, w, ungu, siap]); // siap: gambar ulang setelah huruf dimuat
  return <canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", inset: 0 }} />;
};


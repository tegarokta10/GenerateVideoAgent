// Video "Kata Jadi Wajah: I'm Sorry, Natty". Dibuka di Studio, TIDAK dirender oleh agen.
// Naskah: TegarVideo/musik-lirik/VideoSoryy/naskah.md (v2) · Rencana: proyek/musik-lirik/kata-jadi-wajah-natty/rencana-adegan.md
// Semua teks di layar berbahasa Inggris; hanya lagunya yang berbahasa Indonesia.
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  cancelRender,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { DURASI, FONT, KALIMAT, LAGU, MOZAIK, NAMA, SERIF_SIAP, T, TEKS_MIRING, TITIK, Titik, W } from "./gaya";
import { Mozaik as DataMozaik, buatMozaik, gambarMozaik, kamera, keLayar } from "./mozaik";
import { PanelKode } from "./PanelKode";

const klem = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const muncul = (f: number, a: number, b: number, lama = 10) =>
  interpolate(f, [a, a + lama, b - lama, b], [0, 1, 1, 0], klem);
const angka = (n: number) => n.toLocaleString("en-US");

// ---------- Mozaik (kanvas) ----------
const Mozaik: React.FC<{ data: DataMozaik }> = ({ data }) => {
  const f = useCurrentFrame();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (ctx) gambarMozaik(ctx, f, data);
  }, [f, data]);
  return (
    <canvas
      ref={ref}
      width={MOZAIK.lebar}
      height={MOZAIK.tinggi}
      style={{ position: "absolute", left: 0, top: 0, width: MOZAIK.lebar, height: MOZAIK.tinggi }}
    />
  );
};

// ---------- Kursor & label kalimat maaf ----------
const Kursor: React.FC = () => {
  const f = useCurrentFrame();
  const mulai = T.kursorMasuk;
  const akhir = T.selesaiTitik;
  if (f < mulai || f > akhir + 12) return null;
  // Tiba di tiap titik pada ketukannya, diam, lalu pindah ±14 frame sebelum titik berikutnya.
  const fr: number[] = [mulai];
  const xs: number[] = [1000];
  const ys: number[] = [1020];
  TITIK.forEach((t, i) => {
    if (i > 0) {
      fr.push(t.tiba - 14);
      xs.push(TITIK[i - 1].x);
      ys.push(TITIK[i - 1].y);
    }
    fr.push(t.tiba);
    xs.push(t.x);
    ys.push(t.y);
  });
  const o = { ...klem, easing: Easing.inOut(Easing.cubic) };
  const s = keLayar(f, interpolate(f, fr, xs, o) + 10, interpolate(f, fr, ys, o) + 10);
  const alfa = interpolate(f, [mulai, mulai + 8, akhir, akhir + 10], [0, 1, 1, 0], klem);
  return (
    <svg
      width={44}
      height={52}
      viewBox="0 0 22 26"
      style={{ position: "absolute", left: s.x, top: s.y, opacity: alfa, filter: `drop-shadow(0 0 10px ${W.ungu})` }}
    >
      <path d="M1 1 L1 21 L6 16 L10 25 L14 23 L10 15 L18 15 Z" fill={W.ungu} stroke={W.krem} strokeWidth={1.4} />
    </svg>
  );
};

const UKURAN_LABEL = 23;
const Label: React.FC<{ t: Titik }> = ({ t }) => {
  const f = useCurrentFrame();
  if (f < t.tiba + 4 || f > T.kalimat) return null;
  const s = keLayar(f, t.x, t.y);
  const masuk = spring({ frame: f - t.tiba - 4, fps: 30, config: { damping: 14 } });
  const keluar = interpolate(f, [T.kalimat - 15, T.kalimat], [1, 0], klem);
  // Perkiraan lebar pill (huruf mono ±0,6 em) untuk menjaga label di area aman X 60–940.
  const lebar = (t.nama.length + 3 + t.kalimat.length) * UKURAN_LABEL * 0.6 + 44;
  const tengah = Math.max(60 + lebar / 2, Math.min(940 - lebar / 2, s.x));
  const atas = t.arahLabel === "atas";
  return (
    <div
      style={{
        position: "absolute",
        left: tengah,
        top: atas ? s.y - 38 : s.y + 38,
        transform: `translate(-50%, ${atas ? "-100%" : "0"}) scale(${0.6 + 0.4 * masuk})`,
        opacity: masuk * keluar,
        padding: "9px 18px",
        borderRadius: 999,
        background: "rgba(14,19,48,0.92)",
        border: `2px solid ${W.ungu}`,
        boxShadow: "0 0 24px rgba(82,33,230,0.55)",
        whiteSpace: "nowrap",
        fontFamily: FONT.mono,
        fontSize: UKURAN_LABEL,
        color: W.krem,
      }}
    >
      <b style={{ color: W.emas }}>{t.nama}</b> · {t.kalimat}
    </div>
  );
};

// ---------- Bar kemajuan titik ----------
const BarTitik: React.FC = () => {
  const f = useCurrentFrame();
  const alfa = muncul(f, T.kursorMasuk - 6, T.kalimat, 12);
  if (alfa <= 0) return null;
  const selesai = f >= T.selesaiTitik;
  return (
    <div style={{ position: "absolute", left: 140, top: 1078, width: 760, display: "flex", gap: 10, opacity: alfa }}>
      {TITIK.map((t) => {
        const isi = interpolate(f, [t.tiba, t.tiba + 12], [0, 1], { ...klem, easing: Easing.out(Easing.cubic) });
        return (
          <div key={t.nama} style={{ flex: 1 }}>
            <div style={{ fontFamily: FONT.mono, fontSize: 18, letterSpacing: 2, color: isi > 0 ? W.krem : W.komentar, marginBottom: 6 }}>
              {t.nama}
              {selesai ? " ✓" : ""}
            </div>
            <div style={{ height: 4, borderRadius: 2, background: "rgba(185,166,255,0.18)" }}>
              <div
                style={{
                  height: 4,
                  width: `${isi * 100}%`,
                  borderRadius: 2,
                  background: selesai ? W.emas : W.ungu,
                  boxShadow: selesai ? `0 0 10px ${W.emas}` : "none",
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ---------- Kalimat puncak ----------
const KalimatPuncak: React.FC = () => {
  const f = useCurrentFrame();
  if (f < T.kalimat || f > T.kembali + 25) return null;
  const s = keLayar(f, 520, KALIMAT.y);
  const kilau = interpolate(f, [T.kilau, T.kilau + 6, T.kilau + 30], [0, 1, 0.35], klem);
  const keluar = interpolate(f, [T.kembali, T.kembali + 22], [0, 1], klem);
  return (
    <div
      style={{
        position: "absolute",
        left: s.x,
        top: s.y,
        transform: `translate(-50%, -50%) translateY(${-20 * keluar}px)`,
        whiteSpace: "nowrap",
        fontFamily: FONT.miring,
        fontStyle: "italic",
        fontWeight: 600,
        fontSize: 92,
        color: W.emas,
        letterSpacing: 8 * keluar,
        textShadow: `0 0 ${12 + 30 * kilau}px rgba(255,200,61,${0.4 + 0.5 * kilau}), 0 4px 18px rgba(5,7,20,0.9)`,
        opacity: 1 - keluar,
      }}
    >
      {KALIMAT.teks.split("").map((h, i) => {
        const p = spring({ frame: f - T.kalimat - i * 2, fps: 30, config: { damping: 12 } });
        return (
          <span key={i} style={{ display: "inline-block", opacity: p, transform: `translateY(${30 * (1 - p)}px)` }}>
            {h === " " ? "\u00A0" : h}
          </span>
        );
      })}
    </div>
  );
};

// ---------- Lapisan tetap ----------
const TeksMiring: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {TEKS_MIRING.map((t) => {
        const a = muncul(f, t.mulai, t.selesai);
        if (a <= 0) return null;
        return (
          <div
            key={t.teks}
            style={{
              position: "absolute",
              left: 60,
              width: 880,
              top: 170,
              textAlign: "center",
              fontFamily: FONT.miring,
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: 56,
              color: W.krem,
              opacity: a,
              transform: `translateY(${12 * (1 - a)}px)`,
              textShadow: "0 4px 22px rgba(5,7,20,0.95), 0 0 2px rgba(5,7,20,1)",
            }}
          >
            {t.teks}
          </div>
        );
      })}
    </>
  );
};

const Hud: React.FC<{ jumlah: number }> = ({ jumlah }) => {
  const f = useCurrentFrame();
  const z = kamera(f).z;
  return (
    <div
      style={{
        position: "absolute",
        left: 48,
        top: 44,
        fontFamily: FONT.mono,
        fontSize: 21,
        lineHeight: 1.5,
        color: W.krem,
        opacity: 0.62,
        fontVariantNumeric: "tabular-nums",
        textShadow: "0 2px 8px rgba(5,7,20,0.9)",
      }}
    >
      <div>
        sorry_natty.ts · {angka(jumlah)} apologies · 1 person
      </div>
      <div>
        <span style={{ color: W.emas }}>●</span> live · 00:{String(Math.floor(f / 30)).padStart(2, "0")} · zoom {z.toFixed(2)}×
      </div>
    </div>
  );
};

const BarisPov: React.FC<{ jumlah: number }> = ({ jumlah }) => (
  <div
    style={{
      position: "absolute",
      left: 60,
      width: 880,
      top: 1172,
      textAlign: "center",
      fontFamily: FONT.pov,
      fontWeight: 700,
      fontSize: 42,
      lineHeight: 1.25,
      color: W.krem,
    }}
  >
    <div>
      POV: some <span style={{ color: W.oranye }}>sorrys</span> never leave your mouth…
    </div>
    <div>
      so I typed it <span style={{ color: W.emas }}>{angka(jumlah)}</span> times 🥺
    </div>
  </div>
);

const Footer: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: 60,
      width: 880,
      top: 1690,
      textAlign: "center",
      fontFamily: FONT.mono,
      fontSize: 20,
      letterSpacing: 3,
      color: W.krem,
      opacity: 0.55,
    }}
  >
    <b style={{ color: W.emas }}>TV.</b> · ONE APOLOGY, WRITTEN IN CODE
  </div>
);

// ---------- Komposisi ----------
export const DURASI_KATA_JADI_WAJAH = DURASI;

export const KataJadiWajah: React.FC = () => {
  const [mozaik, setMozaik] = useState<DataMozaik | null>(null);
  const [tunggu] = useState(() => delayRender("Memuat foto & font"));

  useEffect(() => {
    const gambar = new Image();
    gambar.crossOrigin = "anonymous";
    const fotoSiap = new Promise<HTMLImageElement>((ok, gagal) => {
      gambar.onload = () => ok(gambar);
      gambar.onerror = () => gagal(new Error(`Foto tidak ada. Jalankan: npm run siapkan -- ${NAMA}`));
    });
    gambar.src = staticFile(`${NAMA}/aset/natty.png`);
    Promise.all([fotoSiap, SERIF_SIAP()])
      .then(([img]) => {
        setMozaik(buatMozaik(img));
        continueRender(tunggu);
      })
      .catch((e) => cancelRender(e));
  }, [tunggu]);

  const jumlah = (mozaik?.kisi.length ?? 0) + 1; // + kata pahlawan di dahi
  const mulaiLagu = Math.round(LAGU.mulaiDetik * 30);

  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${W.langit} 0%, ${W.langit} 55%, ${W.langitBawah} 100%)` }}>
      <Audio
        src={staticFile(`${NAMA}/${LAGU.file}`)}
        trimBefore={mulaiLagu}
        volume={(f) => interpolate(f, [0, 8, DURASI - 24, DURASI], [0, 1, 1, 0], klem)}
      />

      <div style={{ position: "absolute", left: 0, top: 0, width: MOZAIK.lebar, height: MOZAIK.tinggi, overflow: "hidden" }}>
        {mozaik ? <Mozaik data={mozaik} /> : null}
        {TITIK.map((t) => (
          <Label key={t.nama} t={t} />
        ))}
        <Kursor />
        <KalimatPuncak />
        <TeksMiring />
        <Hud jumlah={jumlah} />
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 120,
            background: `linear-gradient(180deg, rgba(11,16,38,0) 0%, ${W.langit} 100%)`,
          }}
        />
        <BarTitik />
      </div>

      <BarisPov jumlah={jumlah} />
      <PanelKode jumlah={jumlah} />
      <Footer />
    </AbsoluteFill>
  );
};

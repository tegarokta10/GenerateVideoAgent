import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONT, KODE, KODE_HAPUS, W } from "./gaya";

const KECEPATAN = 1.6; // huruf per frame

// Pewarnaan sintaks sederhana: komentar, string, nama fungsi, angka.
const warnai = (teks: string): React.ReactNode[] => {
  const hasil: React.ReactNode[] = [];
  const pola = /(\/\/.*$)|("[^"]*"?)|([A-Za-z_]\w*)(?=\()|(\d[\d.]*)/g;
  let akhir = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = pola.exec(teks))) {
    if (m.index > akhir) hasil.push(<span key={i++}>{teks.slice(akhir, m.index)}</span>);
    const warna = m[1] ? W.komentar : m[2] ? W.emas : m[3] ? W.unguMuda : W.oranye;
    hasil.push(
      <span key={i++} style={{ color: warna, fontStyle: m[1] ? "italic" : "normal" }}>
        {m[0]}
      </span>,
    );
    akhir = m.index + m[0].length;
  }
  if (akhir < teks.length) hasil.push(<span key={i++}>{teks.slice(akhir)}</span>);
  return hasil;
};

const ketik = (teks: string, mulai: number, f: number) =>
  f < mulai ? "" : teks.slice(0, Math.floor((f - mulai) * KECEPATAN));

export const PanelKode: React.FC<{ jumlah: number }> = ({ jumlah }) => {
  const f = useCurrentFrame();
  const hapus = interpolate(f, [KODE_HAPUS, KODE_HAPUS + 15], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const baris = KODE.map((b) => {
    const pokok = ketik(b.teks.replace("JUMLAH", jumlah.toLocaleString("en-US")), b.mulai, f);
    const tambah = b.tambah ? ketik(b.tambah.teks, b.tambah.mulai, f) : "";
    return pokok + tambah;
  });
  const aktif = KODE.reduce((a, b, i) => (f >= b.mulai ? i : a), -1);
  const kedip = Math.floor(f / 16) % 2 === 0;

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        top: 1340, // diturunkan agar baris POV lega (boleh melewati Y 1600)
        width: 880,
        height: 308,
        borderRadius: 18,
        background: W.editor,
        border: "1.5px solid rgba(185,166,255,0.22)",
        boxShadow: "0 18px 50px rgba(0,0,0,0.45)",
        overflow: "hidden",
        fontFamily: FONT.mono,
      }}
    >
      <div
        style={{
          height: 44,
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          gap: 10,
          borderBottom: "1px solid rgba(185,166,255,0.14)",
        }}
      >
        {[W.ungu, W.emas, W.krem].map((c) => (
          <div key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />
        ))}
        <div style={{ marginLeft: "auto", color: W.komentar, fontSize: 19 }}>sorry_natty.ts — TV.</div>
      </div>
      <div style={{ padding: "8px 0", opacity: hapus }}>
        {baris.map((t, i) => (
          <div
            key={i}
            style={{
              height: 31,
              display: "flex",
              alignItems: "center",
              fontSize: 26,
              color: W.krem,
              whiteSpace: "pre",
              background: i === aktif ? "rgba(82,33,230,0.22)" : "transparent",
              borderLeft: i === aktif ? `3px solid ${W.ungu}` : "3px solid transparent",
            }}
          >
            <span style={{ width: 52, textAlign: "right", paddingRight: 18, color: W.nomorBaris }}>
              {t || i <= aktif ? i + 1 : ""}
            </span>
            <span>{warnai(t)}</span>
            {i === aktif && kedip ? (
              <span style={{ width: 13, height: 26, background: W.emas, marginLeft: 2 }} />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
};

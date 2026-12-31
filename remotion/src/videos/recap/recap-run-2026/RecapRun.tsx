// "Setahun Lari 2026": kalender -> bola rute 3D -> sorotan -> denyut. Tanpa VO.
// Rencana: proyek/recap/recap-run-2026/rencana-adegan.md. Agen tidak merender; cek di Remotion Studio.
import React, { useEffect, useMemo, useState } from "react";
import { AbsoluteFill, Audio, Img, continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { HURUF, MUSIK, PAKAI_PELARI, PROFIL_TEGAR, TEKS, TEPI, WARNA, buatWaktu, muatHuruf, type Profil } from "./gaya";
import { angkaPada, halus, keluar, seg, type DataLari } from "./gerak";
import { Kanvas } from "./Kanvas";
import { Pelari } from "./Pelari";

export type PropsRecap = { data: DataLari | null; folder: string; musik: boolean };


const teks = (ukuran: number, berat: 500 | 800 | 900, warna: string): React.CSSProperties => ({
  position: "absolute",
  fontFamily: HURUF,
  fontSize: ukuran,
  fontWeight: berat,
  color: warna,
  lineHeight: 1,
  whiteSpace: "nowrap",
  fontVariantNumeric: "tabular-nums",
});

const BULAT: React.CSSProperties = {
  position: "absolute", left: TEPI, top: 114, width: 132, height: 132, boxSizing: "border-box",
  borderRadius: "50%", border: `4px solid ${WARNA.oranye}`, objectFit: "cover",
};

/** nama panjang mengecil supaya tidak menabrak label (perkiraan lebar huruf) */
const hurufAkun = (p: Profil) => Math.min(42, (700 - 23 * p.label.length) / (0.82 * p.akun.length));

const Kepala: React.FC<{ profil: Profil; folder: string }> = ({ profil, folder }) => (
  <>
    {profil.foto ? (
      <Img src={staticFile(`${folder}/${profil.foto}`)} style={BULAT} />
    ) : (
      <div
        style={{
          ...teks(64, 900, WARNA.oranyeTeks), ...BULAT, background: "#FFFFFF",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        {profil.akun.replace(/[^\p{L}\p{N}]/gu, "").charAt(0).toUpperCase()}
      </div>
    )}
    <div style={{ ...teks(hurufAkun(profil), 800, WARNA.gelap), left: TEPI + 154, top: 180, transform: "translateY(-50%)" }}>{profil.akun}</div>
    <div
      style={{
        ...teks(28, 800, WARNA.oranyeTeks), right: TEPI, top: 151, padding: "15px 24px",
        border: `3px solid ${WARNA.oranye}`, borderRadius: 40,
      }}
    >
      {profil.label}
    </div>
  </>
);

/** teks bawah: masuk naik, keluar turun */
const TeksBawah: React.FC<{ isi: string; masuk: number; keluarnya: number }> = ({ isi, masuk, keluarnya }) => (
  <div
    style={{
      ...teks(38, 800, WARNA.oranyeTeks), left: TEPI, top: 1572,
      opacity: masuk * (1 - keluarnya), transform: `translateY(${(1 - masuk) * 26 + keluarnya * 26}px)`,
    }}
  >
    {isi}
  </div>
);

export const RecapRun: React.FC<PropsRecap> = ({ data, folder, musik }) => {
  const { fps } = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const w = useMemo(() => buatWaktu(data?.lari.length ?? 99, musik), [data, musik]);
  const profil = data?.profil ?? PROFIL_TEGAR;
  const T = TEKS[profil.bahasa ?? "id"];
  const ribuan = (x: number) => String(Math.floor(x + 1e-6)).replace(/\B(?=(\d{3})+$)/g, T.ribuan);
  const km = (m: number, desimal: number) => (m / 1000).toFixed(desimal).replace(".", T.desimal);
  const jam = (dtk: number) => `${Math.floor(dtk / 3600)}${T.jam} ${Math.floor((dtk % 3600) / 60)}m`;
  const [siap, setSiap] = useState(false);
  const [tunggu] = useState(() => delayRender("Memuat huruf"));
  useEffect(() => {
    void muatHuruf(folder).then(() => {
      setSiap(true);
      continueRender(tunggu);
    });
  }, [folder, tunggu]);
  const latar = `linear-gradient(170deg, ${WARNA.krem} 8%, ${WARNA.aprikot} 88%)`;

  if (!data) {
    return (
      <AbsoluteFill style={{ background: latar, justifyContent: "center", padding: TEPI }}>
        <div style={{ ...teks(40, 800, WARNA.gelap), position: "static", whiteSpace: "normal", lineHeight: 1.4 }}>
          Data lari belum ada. Minta agen: "Buatkan recap lari saya" (lihat docs/TUTORIAL-RECAP-LARI.md).
        </div>
      </AbsoluteFill>
    );
  }

  const a = angkaPada(data, t, w);
  const terpilih = data.lari.find((l) => l.sorotan);
  const sorot = keluar(seg(t, w.sorotan + 0.25, w.sorotan + 0.65)) * (1 - halus(seg(t, w.sorotanPulang, w.sorotanPulang + 0.3)));
  const kolom = [
    [T.lari, `${a.jumlah}${T.kali}`],
    [T.waktu, jam(a.waktu)],
    [T.tanjakan, `${ribuan(a.tanjakan)} m`],
  ];

  return (
    <AbsoluteFill style={{ background: latar }}>
      {musik ? (
        <Audio
          src={staticFile(`${folder}/${MUSIK.file}`)}
          startFrom={Math.round(MUSIK.mulai * fps)}
          volume={(f) => MUSIK.volume * (1 - halus(seg(f / fps, w.total - 0.6, w.total - 0.03)))}
        />
      ) : null}
      <Kanvas data={data} t={t} w={w} ungu={profil.ungu} bulan={T.bulan} siap={siap} />
      {PAKAI_PELARI ? <Pelari t={t} w={w} /> : null}

      <Kepala profil={profil} folder={folder} />
      <div style={{ ...teks(38, 800, WARNA.oranyeTeks), left: TEPI, top: 284 }}>
        {T.judul} {data.tahun}
      </div>
      {terpilih && sorot > 0 ? (
        <div style={{ opacity: sorot, transform: `translateX(${(1 - sorot) * 24}px)` }}>
          <div style={{ ...teks(30, 800, profil.ungu), right: TEPI, top: 278 }}>{profil.sorotan}</div>
          <div style={{ ...teks(30, 800, WARNA.gelap), right: TEPI, top: 318 }}>
            {km(terpilih.jarak, 2)} km · {profil.detail === "tanjakan" ? T.naik(ribuan(terpilih.tanjakan)) : jam(terpilih.waktu)}
          </div>
        </div>
      ) : null}

      <div style={{ ...teks(200, 900, WARNA.gelap), left: TEPI - 8, top: 1174, letterSpacing: "-0.01em" }}>
        {km(a.jarak, 1)}
        <span style={{ fontSize: 80, marginLeft: 18, letterSpacing: 0 }}>km</span>
      </div>

      {kolom.map(([nama, nilai], i) => (
        <div key={nama} style={{ position: "absolute", left: TEPI + i * 318, top: 1394, width: 300 }}>
          <div style={{ height: 8, borderRadius: 4, background: WARNA.oranye }} />
          <div style={{ ...teks(28, 800, WARNA.pendukung), top: 28 }}>{nama}</div>
          <div style={{ ...teks(50, 900, WARNA.gelap), top: 72 }}>{nilai}</div>
        </div>
      ))}

      <TeksBawah isi={T.hook} masuk={1} keluarnya={halus(seg(t, w.hookSelesai, w.hookSelesai + 0.27))} />
      <TeksBawah isi={profil.ajakan} masuk={keluar(seg(t, w.ajakan, w.ajakan + 0.4))} keluarnya={0} />
    </AbsoluteFill>
  );
};

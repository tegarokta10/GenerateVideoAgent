import React from "react";
import { Composition, staticFile, type CalculateMetadataFunction } from "remotion";
import { FPS, LEBAR, TINGGI } from "../../../lib/ukuran";
import { NAMA, buatWaktu } from "./gaya";
import type { DataLari } from "./gerak";
import { RecapRun, type PropsRecap } from "./RecapRun";

// Data lari tidak ikut ke GitHub, jadi dibaca saat berjalan (bukan import) supaya repo tetap bisa dibuka tanpanya.
const hitung: CalculateMetadataFunction<PropsRecap> = async ({ props }) => {
  let data: DataLari | null = null;
  try {
    const r = await fetch(staticFile(`${props.folder}/data-strava/lari.json`));
    if (r.ok) data = (await r.json()) as DataLari;
  } catch {
    data = null;
  }
  return { props: { ...props, data }, durationInFrames: Math.round(buatWaktu(data?.lari.length ?? 99).total * FPS) };
};

// NAMA = video Tegar. "recap-lari" = template untuk siapa saja (scripts/buat-recap.py).
const Daftar: React.FC = () => (
  <>
    {[NAMA, "recap-lari"].map((id) => (
      <Composition
        key={id}
        id={id}
        component={RecapRun}
        defaultProps={{ data: null, folder: id }}
        calculateMetadata={hitung}
        durationInFrames={18 * FPS}
        fps={FPS}
        width={LEBAR}
        height={TINGGI}
      />
    ))}
  </>
);

export default Daftar;

import React from "react";

// JANGAN daftarkan video di file ini. Setiap video didaftarkan di videos/<kategori>/<nama>/daftar.tsx
// dan ditemukan otomatis di sini. Dengan begitu video pribadi tidak ikut ter-push ke GitHub.
type ModulDaftar = { default: React.FC };
type KonteksModul = { keys(): string[]; (kunci: string): ModulDaftar };

declare const require: {
  context(folder: string, subfolder: boolean, pola: RegExp): KonteksModul;
};

const konteks = require.context("./videos", true, /^\.\/(?:[^/]+\/)?[^/]+\/daftar\.tsx$/);

export const Root: React.FC = () => (
  <>
    {konteks.keys().map((kunci) => {
      const Daftar = konteks(kunci).default;
      return <Daftar key={kunci} />;
    })}
  </>
);

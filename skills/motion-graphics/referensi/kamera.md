# Kamera sinematik

Buat **satu dunia yang lebih besar dari layar**, lalu gerakkan satu kamera di dalamnya.

## Kode kamera

`fx`/`fy` = titik dunia yang berada di tengah layar, `z` = zoom.

```tsx
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

type Kunci = { frame: number; x: number; y: number; z: number };

// Dua kunci berurutan dengan posisi sama = kamera diam.
const KUNCI: Kunci[] = [
  { frame: 0, x: 540, y: 700, z: 1.5 }, // buka dekat pada aksi
  { frame: 46, x: 540, y: 700, z: 1.5 }, // diam, aksi selesai
  { frame: 64, x: 1000, y: 1000, z: 0.8 }, // mundur, perlihatkan sistemnya
  { frame: 96, x: 1000, y: 1000, z: 0.8 },
  { frame: 114, x: 1600, y: 1300, z: 1.2 }, // menuju hasil
  { frame: 180, x: 1600, y: 1300, z: 1.2 }, // diam sampai akhir
];

const Kamera: React.FC<{ kunci: Kunci[]; children: React.ReactNode }> = ({ kunci, children }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const nilai = (k: "x" | "y" | "z") =>
    interpolate(frame, kunci.map((p) => p.frame), kunci.map((p) => p[k]), {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const x = nilai("x");
  const y = nilai("y");

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          transform: `translate(${width / 2 - x}px, ${height / 2 - y}px) scale(${nilai("z")})`,
          transformOrigin: `${x}px ${y}px`,
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
};

export const AdeganContoh: React.FC = () => (
  <AbsoluteFill>
    <Kamera kunci={KUNCI}>
      {/* semua objek memakai posisi absolute dalam koordinat dunia */}
      <div style={{ position: "absolute", left: 240, top: 500, width: 600, height: 400 }}>Objek 1</div>
    </Kamera>
    {/* <Caption /> dan <ProgressBar /> di sini, di luar kamera */}
  </AbsoluteFill>
);
```

## Aturan
- Lebar dunia sekitar 2–2,5 kali lebar layar. Jangan terlalu besar; bayangan dan blur besar memperlambat render.
- Lama perpindahan mengikuti tempo di `karakteristik.md` (default 18–24 frame; lihat tabel di `SKILL.md`).
- Bagian layar yang terlihat = `1080 / z` x `1920 / z` piksel dunia. Pastikan objek fokus muat.
- Ruang untuk caption: objek penting berada di atas area caption. Geser titik fokus `y` sedikit **ke bawah** objek agar objek naik di layar.
- Penghubung (garis, kursor, panah) berada di dalam dunia yang sama, jadi ikut bergerak.
- Untuk video panjang, buat satu dunia per bagian narasi (±5–15 detik), bukan satu dunia untuk seluruh video.

## Koreografi
1. Buka dekat pada sesuatu yang **sudah bergerak**.
2. Diam saat aksi utama selesai.
3. Mundur, perlihatkan sistem yang lebih besar.
4. Pindah ke kontras atau hasil.
5. Elemen pendukung selesai bergiliran.
6. Diam.

Gerakan kecil (mengetik, centang, progres, kursor) hanya untuk menunjukkan keadaan. Utamakan gerak halus, bukan sentakan.

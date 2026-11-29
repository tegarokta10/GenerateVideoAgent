export type Kata = { kata: string; mulai: number; selesai: number };
export type Transkrip = { durasi: number; kata: Kata[] };

/** Bentuk transkrip palsu dari teks, untuk video contoh (tanpa audio). */
export const transkripDariTeks = (teks: string, detikPerKata = 0.4): Transkrip => {
  const kata = teks.split(/\s+/).filter(Boolean).map((k, i) => ({
    kata: k,
    mulai: i * detikPerKata,
    selesai: (i + 1) * detikPerKata,
  }));
  return { durasi: kata.length * detikPerKata, kata };
};

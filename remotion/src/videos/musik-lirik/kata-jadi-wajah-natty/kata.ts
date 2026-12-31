// Kalimat permintaan maaf (bahasa Inggris) yang menyusun wajah. Terbaca saat kamera zoom.
export type Kalimat = { teks: string; bobot: number };

export const DAFTAR_KALIMAT: Kalimat[] = [
  { teks: "I'm sorry", bobot: 10 },
  { teks: "sorry", bobot: 6 },
  { teks: "I'm so sorry", bobot: 5 },
  { teks: "forgive me", bobot: 4 },
  { teks: "please forgive me", bobot: 3 },
  { teks: "I was wrong", bobot: 3 },
  { teks: "my fault", bobot: 2 },
  { teks: "I didn't mean it", bobot: 2 },
  { teks: "sorry for everything", bobot: 2 },
  { teks: "it was me", bobot: 1 },
  { teks: "I should have listened", bobot: 1 },
  { teks: "sorry for the silence", bobot: 1 },
  { teks: "sorry for the words", bobot: 1 },
  { teks: "let me make it right", bobot: 1 },
  { teks: "I'm still sorry", bobot: 1 },
  { teks: "sorry, again", bobot: 1 },
  { teks: "can we start over?", bobot: 1 },
  { teks: "I'm sorry, really", bobot: 1 },
];

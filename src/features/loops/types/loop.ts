
export type LoopArtworkTone = "light" | "dark" | "copper";

export type LoopProduct = {
  id: string;
  title: string;
  artwork: import("next/image").ImageProps["src"];
  bpm: number | null;
  key: string | null;
  duration: string;
  format: string | null;
  price: string | null;
  previewAvailable: boolean;
  artworkTone: LoopArtworkTone;
  description?: string;
  licensing?: string;
};


export type LoopArtworkTone = "light" | "dark" | "copper";

export type LoopProduct = {
  id: string;
  slug: string;
  title: string;
  artwork: import("next/image").ImageProps["src"];
  bpm: number | null;
  key: string | null;
  duration: string;
  format: string | null;
  price: number | null;
  previewAvailable: boolean;
  artworkTone: LoopArtworkTone;
  description?: string;
  licensing?: string;
};

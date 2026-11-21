import type { StaticImageData } from "next/image";

export type LoopArtworkTone = "light" | "dark" | "copper";

export type LoopProduct = {
  id: string;
  slug: string;
  title: string;
  artwork: StaticImageData;
  bpm: number;
  key: string;
  duration: string;
  format: string;
  price: number;
  previewUrl: string | null;
  artworkTone: LoopArtworkTone;
  description?: string;
  licensing?: string;
};

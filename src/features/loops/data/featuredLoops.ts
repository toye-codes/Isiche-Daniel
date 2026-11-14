import guitarArtwork from "@/images/hero_image_1.png";
import type { LoopProduct } from "../types/loop";

export const featuredLoops: LoopProduct[] = [
  {
    id: "loop-001",
    slug: "midnight-signal",
    title: "Midnight Signal",
    artwork: guitarArtwork,
    bpm: 120,
    key: "A Minor",
    duration: "00:24",
    format: "WAV",
    price: 5000,
    previewUrl: null,
    artworkTone: "dark",
  },
  {
    id: "loop-002",
    slug: "soft-focus",
    title: "Soft Focus",
    artwork: guitarArtwork,
    bpm: 84,
    key: "C Major",
    duration: "00:31",
    format: "WAV",
    price: 6000,
    previewUrl: null,
    artworkTone: "light",
  },
  {
    id: "loop-003",
    slug: "after-hours",
    title: "After Hours",
    artwork: guitarArtwork,
    bpm: 96,
    key: "F♯ Minor",
    duration: "00:28",
    format: "WAV",
    price: 5500,
    previewUrl: null,
    artworkTone: "copper",
  },
];

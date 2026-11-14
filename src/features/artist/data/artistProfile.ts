import type { ArtistProfile } from "../types/artist";
import { siteConfig } from "@/config/site";

export const artistProfile: ArtistProfile = {
  displayName: siteConfig.name,
  shortIntroduction: `Every guitar has a voice, and every melody tells a story. Through sound, creativity and a passion for music, ${siteConfig.name} brings musical ideas to life.`,
  cornerIntroduction: `There's a story behind every sound, every chord and every creative decision. Step into the world of ${siteConfig.name} and discover the passion, influences and ideas that shape the music.`,
};

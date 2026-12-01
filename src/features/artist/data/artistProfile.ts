import type { ArtistProfile } from "../types/artist";
import { siteConfig } from "@/config/site";

export function createArtistProfile(displayName: string): ArtistProfile {
  return {
    displayName,
    shortIntroduction: `Every guitar has a voice, and every melody tells a story. Through sound, creativity and a passion for music, ${displayName} brings musical ideas to life.`,
    cornerIntroduction: `There's a story behind every sound, every chord and every creative decision. Step into the world of ${displayName} and discover the passion, influences and ideas that shape the music.`,
  };
}

export const artistProfile = createArtistProfile(siteConfig.name);

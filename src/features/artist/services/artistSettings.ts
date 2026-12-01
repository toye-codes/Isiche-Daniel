import "server-only";

import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { artistSettingsRecordId, defaultArtistSettings } from "../data/artistSettingsDefaults";
import type { ArtistSettings } from "../types/artistSettings";

const readArtistSettings = cache(() =>
  prisma.artistSettings.findUnique({
    where: { id: artistSettingsRecordId },
    select: {
      artistName: true,
      contactEmail: true,
      instagramUrl: true,
      youtubeUrl: true,
    },
  }),
);

export async function getArtistSettings(): Promise<ArtistSettings> {
  return (await readArtistSettings()) ?? defaultArtistSettings;
}

const readPublicArtistSettings = cache(async (): Promise<ArtistSettings> => {
  try {
    return await getArtistSettings();
  } catch (error) {
    console.error("Failed to load public artist settings; using configured defaults.", error);
    return defaultArtistSettings;
  }
});

export function getPublicArtistSettings(): Promise<ArtistSettings> {
  return readPublicArtistSettings();
}

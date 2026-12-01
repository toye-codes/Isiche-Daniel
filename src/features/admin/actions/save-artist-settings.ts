"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/admin";
import { prisma } from "@/lib/prisma";
import { artistSettingsRecordId } from "@/features/artist/data/artistSettingsDefaults";
import type { ArtistSettings } from "@/features/artist/types/artistSettings";
import { validateArtistSettings } from "../utils/artistSettings";

type SaveArtistSettingsResult =
  | { success: true; settings: ArtistSettings; message: string }
  | { success: false; message: string };

export async function saveArtistSettings(input: unknown): Promise<SaveArtistSettingsResult> {
  await requireAdmin();

  const validation = validateArtistSettings(input);
  if (!validation.success) {
    return validation;
  }

  try {
    await prisma.artistSettings.upsert({
      where: { id: artistSettingsRecordId },
      create: { id: artistSettingsRecordId, ...validation.settings },
      update: validation.settings,
    });
  } catch (error) {
    console.error("Failed to save artist settings:", error);
    return { success: false, message: "Artist settings could not be saved. Please try again." };
  }

  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");
  return { success: true, settings: validation.settings, message: "Artist settings saved." };
}

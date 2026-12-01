import type { ArtistSettings } from "@/features/artist/types/artistSettings";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidWebUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (url.protocol === "https:" || url.protocol === "http:") && Boolean(url.hostname);
  } catch {
    return false;
  }
}

export function validateArtistSettings(
  input: unknown,
): { success: true; settings: ArtistSettings } | { success: false; message: string } {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { success: false, message: "Enter valid artist settings." };
  }

  const values = input as Record<string, unknown>;
  const artistName = typeof values.artistName === "string" ? values.artistName.trim() : "";
  const contactEmail = typeof values.contactEmail === "string" ? values.contactEmail.trim() : "";
  const instagramUrl = typeof values.instagramUrl === "string" ? values.instagramUrl.trim() : "";
  const youtubeUrl = typeof values.youtubeUrl === "string" ? values.youtubeUrl.trim() : "";

  if (!artistName || artistName.length > 120) {
    return { success: false, message: "Enter an artist or studio name of 1–120 characters." };
  }
  if (contactEmail.length > 254 || (contactEmail !== "" && !emailPattern.test(contactEmail))) {
    return { success: false, message: "Enter a valid contact email address or leave it blank." };
  }
  if (instagramUrl.length > 2048 || (instagramUrl !== "" && !isValidWebUrl(instagramUrl))) {
    return { success: false, message: "Enter a valid Instagram URL or leave it blank." };
  }
  if (youtubeUrl.length > 2048 || (youtubeUrl !== "" && !isValidWebUrl(youtubeUrl))) {
    return { success: false, message: "Enter a valid YouTube URL or leave it blank." };
  }

  return {
    success: true,
    settings: { artistName, contactEmail, instagramUrl, youtubeUrl },
  };
}

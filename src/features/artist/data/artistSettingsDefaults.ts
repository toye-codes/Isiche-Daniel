import { siteConfig } from "@/config/site";
import { socialLinks } from "@/config/site-navigation";
import type { ArtistSettings } from "../types/artistSettings";

export const artistSettingsRecordId = "primary";

export const defaultArtistSettings: ArtistSettings = {
  artistName: siteConfig.name,
  contactEmail: "",
  instagramUrl: socialLinks.find((link) => link.label === "Instagram")?.href ?? "https://www.instagram.com/",
  youtubeUrl: socialLinks.find((link) => link.label === "YouTube")?.href ?? "https://www.youtube.com/",
};

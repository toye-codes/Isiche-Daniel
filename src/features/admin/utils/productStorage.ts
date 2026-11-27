export type AdminProduct = {
  id: string;
  type: "LOOP" | "TUTORIAL";
  title: string;
  slug: string;
  price: number;
  duration: string;
  description: string;
  artworkUrl: string;
  published: boolean;
  downloadUrl: string;
  previewUrl: string;
  bpm: string;
  musicalKey: string;
  format: string;
  skillLevel: string;
  videoUrl: string;
  included: string[];
};

const PRODUCT_KEY = "artist-admin-products-v1";
const SETTINGS_KEY = "artist-admin-settings-v1";

export function readProducts(): AdminProduct[] {
  try { return JSON.parse(localStorage.getItem(PRODUCT_KEY) ?? "[]") as AdminProduct[]; }
  catch { return []; }
}

export function writeProducts(products: AdminProduct[]) {
  localStorage.setItem(PRODUCT_KEY, JSON.stringify(products));
}

export type AdminSettings = { artistName: string; contactEmail: string; instagram: string; youtube: string; currency: string };
export const defaultSettings: AdminSettings = { artistName: "Artist studio", contactEmail: "", instagram: "", youtube: "", currency: "NGN" };

export function readSettings(): AdminSettings {
  try { return { ...defaultSettings, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? "{}") as Partial<AdminSettings> }; }
  catch { return defaultSettings; }
}

export function writeSettings(settings: AdminSettings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

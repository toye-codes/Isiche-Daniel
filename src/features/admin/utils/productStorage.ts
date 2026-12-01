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
const STORE_CURRENCY_KEY = "artist-admin-store-currency-v1";
const storeCurrencies = ["NGN", "USD", "GBP", "EUR"] as const;

export type StoreCurrency = (typeof storeCurrencies)[number];

export function subscribeToStoreCurrency(onChange: () => void): () => void {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORE_CURRENCY_KEY || event.key === SETTINGS_KEY) onChange();
  };
  window.addEventListener("storage", handleStorage);
  return () => window.removeEventListener("storage", handleStorage);
}

export function getDefaultStoreCurrency(): StoreCurrency {
  return "NGN";
}

export function readProducts(): AdminProduct[] {
  try { return JSON.parse(localStorage.getItem(PRODUCT_KEY) ?? "[]") as AdminProduct[]; }
  catch { return []; }
}

export function writeProducts(products: AdminProduct[]) {
  localStorage.setItem(PRODUCT_KEY, JSON.stringify(products));
}

export function parseStoreCurrency(value: unknown): StoreCurrency | null {
  if (typeof value !== "string") return null;
  for (const currency of storeCurrencies) {
    if (currency === value) return currency;
  }
  return null;
}

export function readStoreCurrency(): StoreCurrency {
  try {
    const savedCurrency = parseStoreCurrency(localStorage.getItem(STORE_CURRENCY_KEY));
    if (savedCurrency) return savedCurrency;

    const savedSettings = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? "{}") as { currency?: unknown };
    return parseStoreCurrency(savedSettings.currency) ?? "NGN";
  } catch {
    return "NGN";
  }
}

export function writeStoreCurrency(currency: StoreCurrency): void {
  localStorage.setItem(STORE_CURRENCY_KEY, currency);
}

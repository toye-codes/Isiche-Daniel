const MAX_NAME_SLUG_LENGTH = 80;
const ID_SUFFIX_LENGTH = 6;

export type ProductUrlKind = "loop" | "tutorial";

const productBasePaths: Record<ProductUrlKind, string> = {
  loop: "/loopstore",
  tutorial: "/tutorials",
};

/**
 * Convert a product name into a URL-friendly slug. This value is derived at
 * request time and is never persisted.
 */
export function slugifyProductName(value: string): string {
  const normalized = value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, MAX_NAME_SLUG_LENGTH)
    .replace(/-+$/g, "");
  return normalized || "product";
}

/**
 * Stable short identifier derived from the product ID. The full ID remains the
 * source of truth; this suffix only keeps URLs readable.
 */
export function getProductIdSuffix(id: string): string {
  const compact = id.toLowerCase().replace(/[^a-z0-9]/g, "");
  return compact ? compact.slice(-ID_SUFFIX_LENGTH) : "";
}

/**
 * Build the `name-id` path segment used for product detail URLs.
 */
export function buildProductSegment(title: string, id: string): string {
  const suffix = getProductIdSuffix(id);
  return suffix ? `${slugifyProductName(title)}-${suffix}` : slugifyProductName(title);
}

/**
 * Build a full product detail path, e.g. `/loopstore/my-guitar-loop-a1b2c3`.
 */
export function buildProductPath(kind: ProductUrlKind, title: string, id: string): string {
  return `${productBasePaths[kind]}/${buildProductSegment(title, id)}`;
}

/**
 * Extract the trailing ID suffix from a `name-id` path segment.
 */
export function extractProductIdSuffix(segment: string): string | null {
  const token = segment.split("-").pop()?.toLowerCase() ?? "";
  return /^[a-z0-9]{1,32}$/.test(token) ? token : null;
}

/**
 * Whether a path segment is the canonical URL segment for a product.
 */
export function productSegmentMatches(segment: string, title: string, id: string): boolean {
  return buildProductSegment(title, id) === segment;
}

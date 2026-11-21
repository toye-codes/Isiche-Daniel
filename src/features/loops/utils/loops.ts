import { featuredLoops } from "../data/featuredLoops";
import type { LoopProduct } from "../types/loop";

export function getLoopBySlug(slug: string): LoopProduct | undefined {
  return featuredLoops.find((product) => product.slug === slug);
}

export function getRelatedLoops(currentSlug: string): LoopProduct[] {
  return featuredLoops.filter((product) => product.slug !== currentSlug);
}

export function formatLoopPrice(price: number): string {
  return `₦${price.toLocaleString("en-NG")}`;
}

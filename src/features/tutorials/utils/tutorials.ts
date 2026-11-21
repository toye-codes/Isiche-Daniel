import { featuredTutorials } from "../data/featuredTutorials";
import type { Tutorial } from "../types/tutorial";

export function getTutorialBySlug(slug: string): Tutorial | undefined {
  return featuredTutorials.find((tutorial) => tutorial.slug === slug);
}

export function getRelatedTutorials(currentSlug: string): Tutorial[] {
  return featuredTutorials.filter((tutorial) => tutorial.slug !== currentSlug);
}

export function formatTutorialPrice(price: number): string {
  return `₦${price.toLocaleString("en-NG")}`;
}

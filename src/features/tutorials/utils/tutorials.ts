import { buildProductSegment } from "@/lib/product-url";
import { featuredTutorials } from "../data/featuredTutorials";
import type { Tutorial } from "../types/tutorial";

export function getTutorialBySegment(segment: string): Tutorial | undefined {
  return featuredTutorials.find(
    (tutorial) => buildProductSegment(tutorial.title, tutorial.id) === segment,
  );
}

export function getRelatedTutorials(currentId: string): Tutorial[] {
  return featuredTutorials.filter((tutorial) => tutorial.id !== currentId);
}

export function formatTutorialPrice(price: number): string {
  return `₦${price.toLocaleString("en-NG")}`;
}

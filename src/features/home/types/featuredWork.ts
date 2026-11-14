import type { StaticImageData } from "next/image";

export type FeaturedWorkItem = {
  id: string;
  title: string;
  image: StaticImageData;
  visualTone: "dark" | "light" | "warm";
};

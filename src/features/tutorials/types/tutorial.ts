import type { StaticImageData } from "next/image";

export type Tutorial = {
  id: string;
  slug: string;
  title: string;
  thumbnail: StaticImageData;
  skillLevel: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  price: number;
  description?: string;
  included?: string[];
};

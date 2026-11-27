
export type Tutorial = {
  id: string;
  slug: string;
  title: string;
  thumbnail: import("next/image").StaticImageData;
  skillLevel: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  price: number;
  description?: string;
  included?: string[];
};

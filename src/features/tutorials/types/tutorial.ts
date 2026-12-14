
export type Tutorial = {
  id: string;
  title: string;
  thumbnail: import("next/image").StaticImageData;
  skillLevel: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  price: number;
  description?: string;
  included?: string[];
};

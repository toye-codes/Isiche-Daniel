import guitarArtwork from "@/images/hero_image_1.png";
import type { FeaturedWorkItem } from "../types/featuredWork";

import clout_1 from "@/images/profile/clout_1.jpeg";
import clout_talk_concert from "@/images/profile/clout_talk_concert.jpeg";
import hardrock_cafe from "@/images/profile/hardrock_cafe.jpeg";

export const featuredWork: FeaturedWorkItem[] = [
  { id: "work-01", title: "Hard Rock Cafe, Laos", image: hardrock_cafe, visualTone: "dark" },
  { id: "work-02", title: "Clout Talk Concert", image: clout_1, visualTone: "light" },
  { id: "work-03", title: "Clout Talk Concert", image: clout_talk_concert, visualTone: "warm" },
];

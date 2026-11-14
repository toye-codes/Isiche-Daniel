import guitarArtwork from "@/images/hero_image_1.png";
import type { Tutorial } from "../types/tutorial";

export const featuredTutorials: Tutorial[] = [
  {
    id: "tutorial-001",
    slug: "guitar-chord-foundations",
    title: "Guitar Chord Foundations",
    thumbnail: guitarArtwork,
    skillLevel: "Beginner",
    duration: "18 minutes",
    price: 7500,
  },
  {
    id: "tutorial-002",
    slug: "melodic-phrasing",
    title: "Finding Your Melodic Phrasing",
    thumbnail: guitarArtwork,
    skillLevel: "Intermediate",
    duration: "26 minutes",
    price: 9000,
  },
  {
    id: "tutorial-003",
    slug: "rhythm-and-feel",
    title: "Rhythm, Feel & Pocket",
    thumbnail: guitarArtwork,
    skillLevel: "Beginner",
    duration: "22 minutes",
    price: 8000,
  },
];

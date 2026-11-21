export type Performance = {
  id: number;
  title: string;
  venue: string;
  date: string;
  category: string;
  description: string;
  tone: "dark" | "warm" | "accent";
};

export const performances: Performance[] = [
  {
    id: 1,
    title: "Live Performance",
    venue: "Performance Venue",
    date: "2025",
    category: "LIVE PERFORMANCE",
    description:
      "An evening of live music, expression and connection through the guitar.",
    tone: "dark",
  },
  {
    id: 2,
    title: "Acoustic Sessions",
    venue: "Intimate Session",
    date: "2024",
    category: "ACOUSTIC",
    description:
      "A more intimate musical experience focused on melody, tone and expression.",
    tone: "warm",
  },
  {
    id: 3,
    title: "Stage Moments",
    venue: "Live Event",
    date: "2024",
    category: "STAGE PERFORMANCE",
    description:
      "Selected moments from a live performance and the energy of playing before an audience.",
    tone: "accent",
  },
];

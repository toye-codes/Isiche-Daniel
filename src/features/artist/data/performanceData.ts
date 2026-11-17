export type Performance = {
  id: number;
  title: string;
  venue: string;
  date: string;
  category: string;
  description: string;
  background: string;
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
    background:
      "linear-gradient(145deg, #191919 0%, #4b1115 55%, #111111 100%)",
  },
  {
    id: 2,
    title: "Acoustic Sessions",
    venue: "Intimate Session",
    date: "2024",
    category: "ACOUSTIC",
    description:
      "A more intimate musical experience focused on melody, tone and expression.",
    background:
      "linear-gradient(145deg, #e8d8cc 0%, #b66a3c 55%, #4b2820 100%)",
  },
  {
    id: 3,
    title: "Stage Moments",
    venue: "Live Event",
    date: "2024",
    category: "STAGE PERFORMANCE",
    description:
      "Selected moments from a live performance and the energy of playing before an audience.",
    background:
      "linear-gradient(145deg, #111111 0%, #343434 55%, #8d171d 100%)",
  },
];

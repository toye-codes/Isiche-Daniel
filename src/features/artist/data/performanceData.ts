export type Performance = {
  id: number;
  title: string;
  venue: string;
  date: string;
  category: string;
  description: string;
  tone: "dark" | "warm" | "accent";
  link?: string;
};

export const performances: Performance[] = [
  {
    id: 1,
    title: "Fola Dangbana Riddim/Lost",
    venue: "Hard Drive Records",
    date: "December 2025",
    category: "LIVE PERFORMANCE",
    description:
      "Fola’s Bonus Track episode features a stirring medley of “Dangbana Riddim” and “Lost”, reimagined live at Hard Drive Records with the band to reveal new textures and emotional depth. “Dangbana Riddim” is a high-energy collab with Bella Shmurda and “Lost” is a single with Kizz Daniel off his 'carthasis' debut album.",
    tone: "dark",
    link: "https://www.youtube.com/watch?v=R2fzr79Pf-M&list=PLHL8l8obTrn4&index=4",
  },
  {
    id: 2,
    title: "Element - Amaeya Live Session | Harmony Session Series",
    venue: "Intimate Session",
    date: "July 17, 2026",
    category: "ACOUSTIC",
    description:
      "Amaeya performs Element live in the studio — a raw, multi-camera take capturing every note of her vocal control and the electric interplay with her band.",
    tone: "warm",
    link: "https://www.youtube.com/watch?v=SUjXL6M4e6Y&list=PLHL8l8obTrn4&index=15",
  },
  {
    id: 3,
    title: "Joeboy Live at MUSON Center",
    venue: "MUSON Center",
    date: "March 29, 2024",
    category: "Live Performance",
    description:
      "Celebrating the boundless creativity of music, Joeboy reimagines some of his hits and deep cuts invigorated by rhythmic African beats, soaring vocals, and the rich tapestry of a orchestra ensemble. Shattering musical boundaries, these performance fuses the infectious energy of Afrobeats with the timeless grandeur of classic music.",
    tone: "accent",
    link: "https://www.youtube.com/watch?v=BBDryWdc7TM&list=PLHL8l8obTrn4&index=1",
  },
];

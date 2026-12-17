export type Achievement = {
  title: string;
  org?: string;
  date?: string;
  blurb: string;
  wins?: { label: string; detail?: string }[];
  link?: string;
  linkLabel?: string;
};

export const achievements: Achievement[] = [
  {
    title: "The Ken Case Competition",
    org: "The Ken",
    date: "2026",
    blurb: "Top 2.5% of 6,500+ teams with Vantari, our AI agent for family health.",
  },
  {
    title: "Flipkart Gridlock 2.0",
    org: "Flipkart and Bengaluru Traffic Police",
    date: "2026",
    blurb:
      "Semi-finalist in Flipkart's AI hackathon. We built models to spot traffic jams and parking violations from real city data.",
  },
  {
    title: "Startup Aid 2026",
    org: "E-Cell, IIIT Hyderabad",
    date: "2026",
    blurb: "2nd out of 66 teams in a 40-day startup sprint.",
    wins: [
      { label: "Final Pitch", detail: "2nd place, ₹50,000" },
      { label: "Idea and Field Study", detail: "Winner, ₹10,000" },
      { label: "Brand-A-Thon", detail: "Winner, ₹10,000" },
    ],
    link: "https://keshavdubey.framer.website/portfolio/from-idea-to-pitch-in-40-days",
    linkLabel: "Read the case study",
  },
];

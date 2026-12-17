// Experience timeline data. Plain data, rendered by components/Experience.tsx.
export type ExperienceItem = {
  period: string; // short label shown on the timeline rail
  role: string;
  company: string;
  dates: string;
  location: string;
  description: string;
  highlights: string[];
};

export const experience: ExperienceItem[] = [
  {
    period: "Mid 2026",
    role: "Technical Product Intern",
    company: "SucSEED Ventures",
    dates: "May to July 2026",
    location: "Hyderabad, Telangana",
    description:
      "Co-led product for a new internal platform to replace the fund's old software.",
    highlights: [
      "Talked to the partners and team leads to learn what they needed",
      "Wrote the product specs for deal flow, portfolio tracking and investor relations",
      "Compared Affinity, Edda and Fundwave, and got the build plan approved by the partners",
    ],
  },
  {
    period: "Early 2026",
    role: "Product Analyst",
    company: "Product Lab, IIIT Hyderabad",
    dates: "Mar to Apr 2026",
    location: "Hyderabad, Telangana",
    description: "Found a new market for an existing news analysis tool.",
    highlights: [
      "Interviewed the engineering team to understand the tool and its gaps",
      "Showed how FMCG, logistics and consumer tech brands could use it to track what people say about them",
      "The tool could do this without any changes",
    ],
  },
  {
    period: "2023",
    role: "Product Intern",
    company: "Siemens",
    dates: "Jan to Mar 2023",
    location: "Pune, Maharashtra",
    description: "Learned how physical products are designed and built.",
    highlights: [
      "Helped project managers plan milestones and track progress",
      "Flagged schedule risks early",
    ],
  },
  {
    period: "2021",
    role: "Embedded Systems",
    company: "The Robotics Forum",
    dates: "Jan 2021",
    location: "Pune, Maharashtra",
    description: "Built and programmed a robot.",
    highlights: [
      "Worked with 8051 and 8061 microcontrollers",
      "Wrote motor control code in MATLAB and C",
    ],
  },
];

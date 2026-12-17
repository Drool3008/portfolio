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
    dates: "May 2026 – July 2026",
    location: "Hyderabad, Telangana",
    description:
      "One of two product leads on a purpose-built internal fund operations platform replacing SucSEED's legacy vendor system (TheCapitalNet).",
    highlights: [
      "Ran primary discovery with the fund's partners and module leads",
      "Authored a research-backed, handoff-ready PRD suite for 3 modules (Deal Flow, Portfolio Management, Investor Relations) with PlantUML ER diagrams and task checklists mapping the six-stage deal pipeline",
      "Ran a build-vs-buy benchmark of Affinity, Edda and Fundwave, documented FIRC/FEMA and LP-consent compliance workflows, and presented a blueprint for the build, which the fund partners approved",
    ],
  },
  {
    period: "Early 2026",
    role: "Product Analyst",
    company: "Product Lab @ IIIT Hyderabad",
    dates: "Mar 2026 – Apr 2026",
    location: "Hyderabad, Telangana",
    description:
      "Analyzed an internal engineering pipeline and found a new market for it — no architecture changes required.",
    highlights: [
      "Interviewed the core engineering team to surface assumptions, pain points, and unvalidated user needs, then synthesized them into actionable insights",
      "Uncovered an untapped segment (FMCG, logistics, consumer-tech brands), opening a new use case around real-time regional news-sentiment monitoring",
      "Mapped how the existing pipeline could power brand-perception monitoring, crisis detection, and location-specific PR intelligence with zero architectural changes",
    ],
  },
  {
    period: "2023",
    role: "Product Intern",
    company: "Siemens",
    dates: "Jan 2023 – Mar 2023",
    location: "Pune, Maharashtra",
    description:
      "A hands-on physical-product program in systems engineering, control engineering and instrumentation design.",
    highlights: [
      "Partnered with project managers to plan and track the product's engineering delivery: milestones, dependencies and requirements-to-spec traceability across control and instrumentation design",
      "Mapped schedule risks so they surfaced early",
    ],
  },
  {
    period: "2021",
    role: "Embedded Systems",
    company: "The Robotics Forum",
    dates: "Jan 2021",
    location: "Pune, Maharashtra",
    description:
      "Built and programmed a multifunctional robot, integrating software with hardware end to end.",
    highlights: [
      "Worked hands-on with microprocessors (8051, 8061): architectures and functionality",
      "Implemented motor control, motion, and manipulation using MATLAB and C",
      "Programmed a robot for dynamic movement and manipulation tasks, integrating software with hardware for seamless operation",
    ],
  },
];

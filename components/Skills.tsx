"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/lib/motion";

const groups = [
  {
    label: "Languages",
    items: ["Java", "JavaScript", "C++", "C", "Python", "SQL", "MySQL"],
  },
  {
    label: "Frameworks & Tools",
    items: [
      "React.js",
      "Angular",
      "Node.js",
      "Express.js",
      "Spring Boot",
      "TensorFlow",
      "PyTorch",
      "jQuery",
      "Bootstrap",
    ],
  },
  {
    label: "Product",
    items: [
      "Product Strategy",
      "Product Discovery",
      "User Research",
      "Stakeholder Interviews",
      "Competitive Analysis",
      "Market Research",
      "Roadmapping",
      "PRD Writing",
      "Go-to-Market",
    ],
  },
  {
    label: "CS Concepts",
    items: [
      "Operating Systems",
      "Transactions & Concurrency",
      "Database Normalization",
      "Algorithms",
      "Computer Architecture",
      "Digital Logic",
    ],
  },
];

const certs = [
  {
    label: "C++",
    href: "https://drive.google.com/file/d/1bgMhLMbwqLPF97w9zKv7Dvwnv_TmhU-Z/view?usp=sharing",
  },
  {
    label: "Python",
    href: "https://drive.google.com/file/d/1na2FCg0TuN1H1pt1pnuwBHpeJswgDZQV/view?usp=sharing",
  },
  {
    label: "Node, Express & MongoDB",
    href: "https://drive.google.com/file/d/1ygVHo0XVxX8jVIKWZ8Cd3TWY6HAqiK1L/view?usp=sharing",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-4 md:px-10 py-20 md:py-28">
      <Reveal variant="tilt" className="panel p-6 sm:p-10 md:p-14">
        <h2 className="display-2 text-[var(--foreground)] max-w-3xl">
          My toolkit,{" "}
          <span className="text-[var(--muted-foreground)]">across code and product.</span>
        </h2>

        <div className="mt-10 md:mt-14 divide-y divide-[var(--border)] border-t border-[var(--border)]">
          {groups.map((g) => (
            <div key={g.label} className="grid md:grid-cols-[220px_1fr] gap-3 md:gap-8 py-6">
              <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--foreground)] pt-1">
                {g.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span key={it} className="pill">
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div className="grid md:grid-cols-[220px_1fr] gap-3 md:gap-8 py-6">
            <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--foreground)] pt-1">
              Certificates
            </h3>
            <div className="flex flex-wrap gap-2">
              {certs.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill"
                >
                  {c.label}
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--muted-foreground)]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

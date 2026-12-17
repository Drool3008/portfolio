"use client";

import { GraduationCap, School, MapPin, Briefcase } from "lucide-react";
import { education, site } from "@/lib/site";
import { Reveal, STAGGER } from "@/lib/motion";

const [mtech, btech] = education;

const facts = [
  {
    icon: GraduationCap,
    lead: "M.Tech, IIIT Hyderabad.",
    rest: `${mtech.degree.replace("M.Tech in ", "")}, ${mtech.dates}.`,
  },
  {
    icon: School,
    lead: "B.Tech, VIT Pune.",
    rest: `${btech.degree.replace("B.Tech in ", "")}, ${btech.dates}.`,
  },
  {
    icon: MapPin,
    lead: `Based in ${site.location.split(",")[0]}.`,
    rest: `Write to me at ${site.email}.`,
  },
  {
    icon: Briefcase,
    lead: "Open to work.",
    rest: "Product and software roles and internships.",
  },
];

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-4 md:px-10 py-20 md:py-28">
      <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-8 md:gap-16">
        <Reveal>
          <h2 className="display-2 text-[var(--foreground)]">
            Engineer by training,{" "}
            <span className="serif-accent text-[1.12em] text-[var(--muted-foreground)]">
              developer by build.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={STAGGER} className="space-y-4 text-[17px] leading-[1.6] text-[var(--muted-foreground)] md:pt-2">
          <p>
            I&apos;m a developer with an Instrumentation &amp; Control engineering
            background, now doing an M.Tech in Product Design &amp; Management at
            IIIT Hyderabad. I build full-stack web apps &mdash; mostly around Node,
            React, and databases &mdash; and care about shipping things people
            actually use.
          </p>
          <p>
            Recently I&apos;ve worked product-side too, as a Technical Product Intern
            and Product Analyst &mdash; running research and turning it into roadmap
            decisions. I like sitting where engineering meets product: understanding
            why we&apos;re building something, then building it.
          </p>
        </Reveal>
      </div>

      <Reveal delay={STAGGER * 2} className="mt-16 md:mt-20">
        <h3 className="text-center text-[28px] md:text-[34px] font-bold tracking-[-0.03em] text-[var(--foreground)] mb-10">
          Good to know.
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 max-w-5xl mx-auto">
          {facts.map((f) => (
            <li key={f.lead} className="list-none">
              <f.icon className="w-5 h-5 text-[var(--foreground)]" strokeWidth={1.75} />
              <p className="mt-3 text-[14.5px] leading-[1.5] text-[var(--muted-foreground)]">
                <strong className="font-semibold text-[var(--foreground)]">{f.lead}</strong>{" "}
                {f.rest}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

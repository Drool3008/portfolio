"use client";

import { Award, ArrowUpRight } from "lucide-react";
import { achievements } from "@/lib/achievements";
import { Reveal, STAGGER } from "@/lib/motion";

export default function Achievements() {
  return (
    <section id="achievements" className="max-w-6xl mx-auto px-4 md:px-10 py-20 md:py-28">
      <Reveal className="mb-10 md:mb-14">
        <h2 className="display-2 text-[var(--foreground)]">Beyond the code.</h2>
      </Reveal>

      <ul className="grid gap-4 md:gap-5 md:grid-cols-2">
        {achievements.map((a, i) => (
          <Reveal
            as="li"
            variant="tilt"
            key={a.title}
            delay={i * STAGGER}
            className={`panel list-none p-6 md:p-8 flex flex-col ${
              a.wins ? "md:col-span-2" : ""
            }`}
          >
            <span className="inline-flex w-fit rounded-xl bg-[var(--quiet)] p-2.5 text-[var(--foreground)]">
              <Award className="h-5 w-5" />
            </span>
            {(a.org || a.date) && (
              <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
                {[a.org, a.date].filter(Boolean).join(" · ")}
              </p>
            )}
            <p className="mt-2 text-[17px] md:text-[19px] leading-[1.35] font-semibold tracking-[-0.015em] text-[var(--muted-foreground)] max-w-3xl">
              <strong className="text-[var(--foreground)] font-bold">{a.title}.</strong>{" "}
              {a.blurb}
            </p>

            {a.wins && (
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {a.wins.map((w) => (
                  <div key={w.label} className="rounded-2xl bg-[var(--quiet)] p-4">
                    <p className="text-[14px] font-semibold text-[var(--foreground)] leading-snug">
                      {w.label}
                    </p>
                    {w.detail && (
                      <p className="text-[12.5px] text-[var(--muted-foreground)] mt-1">{w.detail}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {a.link && (
              <a
                href={a.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-quiet btn-sm mt-6 w-fit"
              >
                {a.linkLabel ?? "View"}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { experience } from "@/lib/experience";
import { site } from "@/lib/site";
import { Reveal, ease } from "@/lib/motion";

export default function Experience() {
  // First role open by default so the section never reads as empty.
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="experience" className="max-w-6xl mx-auto px-4 md:px-10 py-20 md:py-28">
      <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-10 md:gap-16">
        <Reveal className="md:sticky md:top-28 self-start">
          <h2 className="display-2 text-[var(--foreground)]">
            Where I&apos;ve
            <br />
            worked.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-[var(--muted-foreground)] max-w-xs">
            Product work at a venture fund, a university product lab and
            Siemens, with engineering before that. The full story is in my
            resume.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              Resume
            </a>
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-quiet btn-sm"
            >
              LinkedIn
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <ul className="border-t border-[var(--border)]">
            {experience.map((e, i) => {
              const isOpen = open === i;
              const panelId = `exp-${i}`;
              return (
                <li key={e.company + e.role} className="border-b border-[var(--border)]">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group w-full flex items-center gap-4 py-6 text-left"
                  >
                    <span className="flex-1 min-w-0">
                      <span className="block text-[18px] md:text-[20px] font-semibold tracking-[-0.02em] text-[var(--foreground)]">
                        {e.role}
                        <span className="text-[var(--muted-foreground)] font-medium"> · {e.company}</span>
                      </span>
                      <span className="block mt-1 text-[13px] text-[var(--muted-foreground)]">
                        {e.dates} · {e.location}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className="shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--quiet)] text-[var(--foreground)] transition-[transform,background-color] duration-500 ease-[var(--ease)] group-hover:bg-[var(--muted)]"
                      style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ height: { duration: 0.5, ease }, opacity: { duration: 0.3 } }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 pr-12">
                          <p className="text-[15px] leading-relaxed text-[var(--foreground)]">
                            {e.description}
                          </p>
                          <ul className="mt-4 space-y-2.5">
                            {e.highlights.map((h) => (
                              <li
                                key={h}
                                className="flex gap-3 text-[14.5px] leading-relaxed text-[var(--muted-foreground)]"
                              >
                                <span className="mt-[9px] w-1 h-1 rounded-full bg-[var(--muted-foreground)] shrink-0" />
                                {h}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

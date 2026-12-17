"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { site } from "@/lib/site";
import { ease } from "@/lib/motion";

const nav = [
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function Monogram({ size = 36 }: { size?: number }) {
  return (
    <span
      aria-hidden
      className="inline-flex items-center justify-center rounded-[28%] bg-[var(--foreground)] text-[var(--background)] font-bold tracking-[-0.04em] shadow-[0_4px_14px_-4px_rgba(0,0,0,0.35)]"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      DP
    </span>
  );
}

export default function TopBar() {
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // Scroll-spy: the section crossing the middle of the viewport is current.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    const hero = document.getElementById("hero");
    if (hero) io.observe(hero);
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,backdrop-filter] duration-300 ${
        scrolled ? "bg-[rgba(245,245,247,0.78)] backdrop-blur-xl backdrop-saturate-150" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-10 h-[72px] flex items-center justify-between gap-4">
        <a
          href="#hero"
          className="flex items-center gap-3 shrink-0"
          aria-label={`${site.name} — home`}
        >
          <Monogram />
          <span className="text-[17px] md:text-[19px] font-bold tracking-[-0.025em] text-[var(--foreground)]">
            {site.name}
          </span>
          <span className="hidden sm:inline-flex text-[11px] font-semibold text-[var(--muted-foreground)] bg-[var(--quiet)] rounded-md px-1.5 py-0.5">
            IIIT-H
          </span>
        </a>

        <nav
          aria-label="Sections"
          className="hidden lg:flex items-center gap-0.5 rounded-full bg-[var(--quiet)] p-1"
        >
          {nav.map((link) => {
            const on = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={on ? "true" : undefined}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-200 ${
                  on
                    ? "text-[var(--foreground)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-[var(--card)] shadow-[0_1px_3px_rgba(0,0,0,0.12)]"
                    transition={{ duration: 0.5, ease }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <a
          href={site.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-quiet btn-sm shrink-0"
        >
          Resume
        </a>
      </div>
    </header>
  );
}

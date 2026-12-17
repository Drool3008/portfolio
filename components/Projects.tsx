"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { Github, ExternalLink, ArrowRight, Pause, Play } from "lucide-react";
import { projects } from "@/lib/projects";
import { Reveal } from "@/lib/motion";

const DWELL_MS = 6500; // how long each highlight stays before advancing

export default function Projects() {
  const rowRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);

  const running = !reduce && !userPaused && !hovered && inView;

  // Centre card i in the row.
  const goTo = useCallback((i: number) => {
    const row = rowRef.current;
    const card = row?.children[i] as HTMLElement | undefined;
    if (!row || !card) return;
    row.scrollTo({
      left: card.offsetLeft + card.offsetWidth / 2 - row.clientWidth / 2,
      behavior: "smooth",
    });
  }, []);

  // On every scroll frame: find the centred card, and frost the others by how
  // far they sit from the centre (0 = centred, 1 = a full card away).
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    let raf = 0;
    const update = () => {
      const cards = Array.from(row.children) as HTMLElement[];
      const mid = row.scrollLeft + row.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((c, i) => {
        const centre = c.offsetLeft + c.offsetWidth / 2;
        const dist = Math.abs(centre - mid);
        const d = Math.min(1, dist / (c.offsetWidth + 20));
        c.style.setProperty("--d", d.toFixed(3));
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      setIndex(best);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    row.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      row.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Only auto-advance while the section is on screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.4,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const next = () => goTo((index + 1) % projects.length);

  return (
    <section ref={sectionRef} id="projects" className="py-20 md:py-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-10 mb-10 md:mb-14">
        <Reveal>
          <h2 className="display-2 text-[var(--foreground)]">Things I&apos;ve built.</h2>
        </Reveal>
      </div>

      <Reveal variant="tilt" delay={0.18}>
        <div
          ref={rowRef}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setHovered(true)}
          onBlurCapture={() => setHovered(false)}
          className="snap-x-row relative gap-5 py-6 [padding-inline:7vw] md:[padding-inline:calc((100vw-min(1000px,84vw))/2)]"
          aria-roledescription="carousel"
          aria-label="Projects"
        >
          {projects.map((p, i) => {
            const active = i === index;
            return (
              <article
                key={p.id}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${projects.length}: ${p.title}`}
                aria-hidden={!active}
                // A side card brings itself to the centre instead of following its links.
                onClickCapture={(e) => {
                  if (!active) {
                    e.preventDefault();
                    e.stopPropagation();
                    goTo(i);
                  }
                }}
                className={`frost-card panel snap-center shrink-0 w-[86vw] md:w-[min(1000px,84vw)] p-3 md:p-4 grid md:grid-cols-[0.82fr_1.18fr] gap-3 md:gap-6 ${
                  active ? "" : "cursor-pointer"
                }`}
              >
                {/* Text */}
                <div className="order-2 md:order-1 flex flex-col justify-between gap-6 p-4 md:p-6">
                  <div>
                    <p className="text-[19px] md:text-[22px] leading-[1.3] font-semibold tracking-[-0.02em] text-[var(--muted-foreground)]">
                      <strong className="text-[var(--foreground)] font-bold">{p.title}.</strong>{" "}
                      {p.blurb}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {p.tags.map((t) => (
                        <span key={t} className="pill !text-[12px] !py-1 !px-2.5">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/projects/${p.slug}`}
                      tabIndex={active ? 0 : -1}
                      className="btn btn-primary btn-sm"
                    >
                      Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    {p.repo && (
                      <a
                        href={p.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={active ? 0 : -1}
                        className="btn btn-quiet btn-sm"
                      >
                        <Github className="w-3.5 h-3.5" /> Code
                      </a>
                    )}
                    {p.demo && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={active ? 0 : -1}
                        className="btn btn-quiet btn-sm"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Live
                      </a>
                    )}
                  </div>
                </div>

                {/* Visual */}
                <div
                  className="order-1 md:order-2 relative overflow-hidden rounded-[18px] md:rounded-[22px] min-h-[200px] md:min-h-[380px] p-6 md:p-8 flex flex-col justify-between text-white"
                  style={{ background: p.tint }}
                >
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-[linear-gradient(118deg,rgba(255,255,255,0.16),rgba(255,255,255,0)_40%),linear-gradient(to_top,rgba(0,0,0,0.28),rgba(0,0,0,0)_55%)]"
                  />
                  <div className="relative flex items-center justify-between">
                    <span className="inline-flex rounded-xl bg-white/20 backdrop-blur-md p-2.5 [&_svg]:h-5 [&_svg]:w-5">
                      {p.icon}
                    </span>
                    {p.timeframe && (
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/85">
                        {p.timeframe}
                      </span>
                    )}
                  </div>
                  <div className="relative">
                    <p className="text-[56px] md:text-[88px] font-bold tracking-[-0.05em] leading-[0.9]">
                      {p.stat.value}
                    </p>
                    <p className="mt-3 text-[15px] md:text-[17px] font-medium text-white/90 max-w-xs leading-snug">
                      {p.stat.label}
                    </p>
                  </div>
                </div>

                {/* Frosted veil over cards that aren't centred */}
                <span aria-hidden className="frost-veil" />
              </article>
            );
          })}
        </div>
      </Reveal>

      {/* Dots + pause */}
      <div className="mt-4 flex items-center justify-center gap-2">
        <div className="flex items-center gap-1.5 rounded-full bg-[var(--quiet)] px-3.5 h-11">
          {projects.map((p, i) => {
            const on = i === index;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${p.title}`}
                aria-current={on ? "true" : undefined}
                className={`relative h-2 rounded-full overflow-hidden transition-[width,background-color] duration-500 ease-[var(--ease)] ${
                  on ? "w-9 bg-[var(--dot)]" : "w-2 bg-[var(--dot)] hover:bg-[var(--muted-foreground)]"
                }`}
              >
                {on && (
                  <span
                    key={`${index}-${reduce ? "r" : "a"}`}
                    onAnimationEnd={next}
                    className="absolute inset-0 origin-left rounded-full bg-[var(--foreground)]"
                    style={
                      reduce
                        ? undefined
                        : {
                            animation: `fill ${DWELL_MS}ms linear both`,
                            animationPlayState: running ? "running" : "paused",
                          }
                    }
                  />
                )}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => setUserPaused((v) => !v)}
          aria-label={userPaused ? "Play highlights" : "Pause highlights"}
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--quiet)] text-[var(--foreground)] transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          {userPaused || reduce ? (
            <Play className="w-3.5 h-3.5 fill-current" />
          ) : (
            <Pause className="w-3.5 h-3.5 fill-current" />
          )}
        </button>
      </div>
    </section>
  );
}

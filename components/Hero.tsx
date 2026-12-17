"use client";

import { site } from "@/lib/site";
import { ArrowRight, Sparkle } from "lucide-react";
import { Reveal, STAGGER } from "@/lib/motion";

function DottedRings() {
  const rings = Array.from({ length: 12 }, (_, i) => 48 + i * 26);
  return (
    <svg
      aria-hidden
      viewBox="-360 -360 720 720"
      className="absolute left-1/2 top-1/2 w-[720px] h-[720px] -translate-x-1/2 -translate-y-1/2 animate-turn pointer-events-none"
    >
      {rings.map((r) => (
        <circle
          key={r}
          r={r}
          fill="none"
          stroke="var(--dot)"
          strokeWidth={1.4}
          strokeLinecap="round"
          strokeDasharray="0 7"
        />
      ))}
    </svg>
  );
}

function CodeWindow() {
  return (
    <div className="relative rounded-[18px] bg-[var(--card)] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.28),0_2px_6px_rgba(0,0,0,0.06)] ring-1 ring-[var(--border)] overflow-hidden">
      <div className="flex items-center gap-2 px-4 h-11 border-b border-[var(--border)]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="flex-1 text-center -ml-12 text-[12px] font-semibold text-[var(--muted-foreground)]">
          dhawal.ts
        </span>
      </div>
      <pre className="p-6 text-[13.5px] leading-[1.75] font-mono text-[var(--foreground)] overflow-x-auto">
        <code>
          <span className="text-[#9a6bff]">const</span> dhawal = {"{\n"}
          {"  "}role: [<span className="text-[#d9582b]">&quot;Developer&quot;</span>,{" "}
          <span className="text-[#d9582b]">&quot;Product&quot;</span>],{"\n"}
          {"  "}stack: [<span className="text-[#d9582b]">&quot;Java&quot;</span>,{" "}
          <span className="text-[#d9582b]">&quot;JS&quot;</span>,{" "}
          <span className="text-[#d9582b]">&quot;C++&quot;</span>,{" "}
          <span className="text-[#d9582b]">&quot;Python&quot;</span>],{"\n"}
          {"  "}frameworks: [<span className="text-[#d9582b]">&quot;React&quot;</span>,{" "}
          <span className="text-[#d9582b]">&quot;Node&quot;</span>,{" "}
          <span className="text-[#d9582b]">&quot;Spring&quot;</span>],{"\n"}
          {"  "}building: <span className="text-[#d9582b]">&quot;real, usable products&quot;</span>,{"\n"}
          {"  "}open: <span className="text-[#9a6bff]">true</span>,{"\n"}
          {"};"}
        </code>
        <span className="inline-block w-[7px] h-4 ml-0.5 align-middle bg-[var(--foreground)] animate-pulse" />
      </pre>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden -mt-[72px] pt-[72px]">
      {/* Soft colour bloom, top right */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 w-[420px] h-[420px] md:w-[560px] md:h-[560px] rounded-full opacity-25 md:opacity-40 blur-[90px]"
        style={{
          background:
            "conic-gradient(from 200deg, #ffb067, #ff5f8f, #9a6bff, #6ea3e0, #ffb067)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 md:px-10 pt-14 pb-20 md:pt-24 md:pb-32 grid md:grid-cols-[1.05fr_1fr] items-center gap-14 md:gap-10">
        <div>
          <Reveal immediate delay={0.05}>
            <p className="serif-accent text-[19px] text-[var(--muted-foreground)] mb-5 flex items-center gap-2">
              <Sparkle className="w-3.5 h-3.5" />
              Open to product &amp; software roles.
            </p>
          </Reveal>

          <Reveal immediate delay={0.05 + STAGGER}>
            <h1 className="display-1 text-[var(--foreground)]">
              I build
              <br />
              products.
            </h1>
          </Reveal>

          <Reveal immediate delay={0.05 + STAGGER * 2}>
            <p className="mt-6 text-[24px] md:text-[28px] font-semibold tracking-[-0.025em] leading-[1.15]">
              <span className="text-[var(--foreground)]">From idea,</span>{" "}
              <span className="text-[#86868b]">to production.</span>
            </p>
          </Reveal>

          <Reveal immediate delay={0.05 + STAGGER * 3}>
            <p className="mt-5 text-[16px] leading-relaxed text-[var(--muted-foreground)] max-w-md">
              {site.tagline}
            </p>
          </Reveal>

          <Reveal immediate delay={0.05 + STAGGER * 4}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn btn-primary">
                View work
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-quiet"
              >
                Resume
                <span className="btn-chip">PDF</span>
              </a>
            </div>
            <p className="mt-3 pl-1 text-[12.5px] text-[var(--muted-foreground)]">
              {site.roleLong}
            </p>
          </Reveal>
        </div>

        <Reveal immediate delay={0.05 + STAGGER * 2} className="relative hidden md:block">
          <div className="relative aspect-[1/0.9] flex items-center">
            <DottedRings />
            <div className="relative w-full">
              <CodeWindow />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

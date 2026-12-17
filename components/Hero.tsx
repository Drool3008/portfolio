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
    <div className="rounded-[8px] bg-white/95 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45),0_0_0_0.5px_rgba(0,0,0,0.25)] overflow-hidden">
      <div className="relative flex items-center gap-[5px] px-2.5 h-[22px] border-b border-black/[0.07] bg-[#f6f6f8]">
        <span className="w-[7px] h-[7px] rounded-full bg-[#ff5f57]" />
        <span className="w-[7px] h-[7px] rounded-full bg-[#febc2e]" />
        <span className="w-[7px] h-[7px] rounded-full bg-[#28c840]" />
        <span className="absolute inset-x-0 text-center text-[9px] font-semibold text-[#6e6e73] pointer-events-none">
          dhawal.ts
        </span>
      </div>
      <pre className="px-4 py-3.5 text-[clamp(9px,0.95vw,12.5px)] leading-[1.7] font-mono text-[#1d1d1f] overflow-hidden">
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
        <span className="inline-block w-[0.55em] h-[1.1em] ml-0.5 align-middle bg-[#1d1d1f] animate-pulse" />
      </pre>
    </div>
  );
}

const dock = ["#3b82f6", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6", "#0ea5e9", "#f97316", "#64748b"];

/** A dark laptop drawn in CSS, with dhawal.ts open on its screen. */
function Laptop() {
  return (
    <div className="relative w-full">
      {/* Lid: bezel around the screen */}
      <div className="relative mx-[6.5%] rounded-t-[clamp(12px,1.6vw,20px)] rounded-b-[4px] bg-[#0c0c0e] p-[1.6%] pt-[2%] shadow-[0_0_0_1px_#2a2a2e,inset_0_0_0_1px_rgba(255,255,255,0.06)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[clamp(4px,0.6vw,8px)] bg-[#c8d3f5]">
          {/* Wallpaper */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 90% at 15% 10%, #e9ecff 0%, rgba(233,236,255,0) 55%), radial-gradient(90% 80% at 90% 85%, #ffd3e2 0%, rgba(255,211,226,0) 60%), linear-gradient(160deg, #b9c7f7 0%, #c9b8f2 55%, #f3c3d6 100%)",
            }}
          />
          {/* Menu bar */}
          <div className="absolute inset-x-0 top-0 h-[5.5%] bg-white/35 backdrop-blur-md flex items-center justify-between px-[2.5%] text-[clamp(6px,0.7vw,9px)] font-semibold text-black/70">
            <span className="flex gap-[1.2em]">
              <span>Code</span>
              <span className="font-medium text-black/50">File</span>
              <span className="font-medium text-black/50">Edit</span>
            </span>
            <span className="font-medium text-black/55">Dhawal Pawanarkar</span>
          </div>
          {/* Notch */}
          <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[17%] h-[4.6%] rounded-b-[clamp(4px,0.6vw,8px)] bg-[#0c0c0e]" />

          {/* The editor window */}
          <div className="absolute left-1/2 top-[13%] -translate-x-1/2 w-[84%]">
            <CodeWindow />
          </div>

          {/* Dock */}
          <div className="absolute bottom-[3%] left-1/2 -translate-x-1/2 flex gap-[clamp(3px,0.45vw,6px)] rounded-[clamp(5px,0.7vw,9px)] bg-white/40 backdrop-blur-md p-[clamp(3px,0.4vw,5px)] shadow-[0_0_0_0.5px_rgba(255,255,255,0.6)]">
            {dock.map((c) => (
              <span
                key={c}
                className="block w-[clamp(9px,1.3vw,18px)] aspect-square rounded-[28%]"
                style={{ background: c }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Base */}
      <div className="relative h-[clamp(9px,1.25vw,16px)] rounded-b-[clamp(10px,1.4vw,18px)] rounded-t-[2px] bg-[linear-gradient(#3a3a3f,#1b1b1e_55%,#0e0e10)] shadow-[0_1px_0_rgba(255,255,255,0.08)_inset]">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[14%] h-[42%] rounded-b-[6px] bg-[#0f0f11]" />
      </div>

      {/* Floor shadow */}
      <div
        aria-hidden
        className="absolute left-[4%] right-[4%] -bottom-[6%] h-[10%] rounded-[50%] bg-black/25 blur-[18px] -z-10"
      />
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

      <div className="relative max-w-6xl mx-auto px-4 md:px-10 pt-14 pb-20 md:pt-24 md:pb-32 grid md:grid-cols-[0.95fr_1.05fr] items-center gap-14 md:gap-8">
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
          <div className="relative aspect-[1/0.85] flex items-center">
            <DottedRings />
            <div className="relative w-full lg:w-[112%] lg:-mr-[12%]">
              <Laptop />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

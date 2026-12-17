"use client";

import React from "react";
import { motion, useReducedMotion, type TargetAndTransition, type Transition } from "framer-motion";

// Shared motion language: long, soft ease-out; content arrives from a blur.
export const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];
// Gentler curve for opacity and blur, so things settle rather than snap.
export const arrive = [0.22, 0.61, 0.2, 1] as [number, number, number, number];

/** Stagger step between sibling reveals, in seconds. */
export const STAGGER = 0.18;

type Variant = "rise" | "tilt";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "header" | "p" | "h2";
  /** Animate on mount instead of when scrolled into view (hero). */
  immediate?: boolean;
  /**
   * rise: up 30px out of a 14px blur (headings, text, small blocks).
   * tilt: big blocks swing up from below, tilted back, smaller and heavily
   * blurred, then settle flat (carousel, large panels).
   */
  variant?: Variant;
};

const states: Record<Variant, { hidden: TargetAndTransition; shown: TargetAndTransition }> = {
  rise: {
    hidden: { opacity: 0, y: 30, filter: "blur(14px)" },
    shown: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
  tilt: {
    hidden: { opacity: 0, y: 120, rotateX: 16, scale: 0.9, filter: "blur(22px)" },
    shown: { opacity: 1, y: 0, rotateX: 0, scale: 1, filter: "blur(0px)" },
  },
};

export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
  immediate = false,
  variant = "rise",
}: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  const hidden = reduce ? { opacity: 0 } : states[variant].hidden;
  const shown = reduce ? { opacity: 1 } : states[variant].shown;

  const transition: Transition = reduce
    ? { duration: 0.4, delay }
    : {
        opacity: { duration: 1.3, ease: arrive, delay },
        filter: { duration: 1.4, ease: arrive, delay },
        default: { duration: 1.8, ease, delay },
      };

  const style =
    variant === "tilt"
      ? ({ transformPerspective: 1200, transformOrigin: "50% 100%" } as const)
      : undefined;

  return immediate ? (
    <Tag className={className} style={style} initial={hidden} animate={shown} transition={transition}>
      {children}
    </Tag>
  ) : (
    <Tag
      className={className}
      style={style}
      initial={hidden}
      whileInView={shown}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={transition}
    >
      {children}
    </Tag>
  );
}

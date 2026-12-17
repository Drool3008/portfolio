"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

// Shared motion language: long, soft ease-out; content arrives from a blur.
export const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "header" | "p" | "h2";
  /** Animate on mount instead of when scrolled into view (hero). */
  immediate?: boolean;
};

/**
 * Fades a block in from opacity 0, 30px down and a 14px blur.
 * Use it on section-level blocks, not on every small element.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
  immediate = false,
}: RevealProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  const hidden = reduce
    ? { opacity: 0 }
    : { opacity: 0, y: 30, filter: "blur(14px)" };
  const shown = reduce
    ? { opacity: 1 }
    : { opacity: 1, y: 0, filter: "blur(0px)" };

  const transition = reduce
    ? { duration: 0.4, delay }
    : {
        opacity: { duration: 1.1, ease, delay },
        y: { duration: 1.4, ease, delay },
        filter: { duration: 1.1, ease, delay },
      };

  return immediate ? (
    <Tag className={className} initial={hidden} animate={shown} transition={transition}>
      {children}
    </Tag>
  ) : (
    <Tag
      className={className}
      initial={hidden}
      whileInView={shown}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={transition}
    >
      {children}
    </Tag>
  );
}

/** Stagger step between sibling reveals, in seconds. */
export const STAGGER = 0.12;

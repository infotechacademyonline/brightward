"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useRevealOnce } from "./use-reveal-once";

/**
 * Fades and lifts its children as they reach the fold. Once only, never on the
 * way back up (build plan section 6).
 *
 * 16px of travel and 0.5s: enough to draw the eye, short enough that someone
 * scrolling fast never waits for it. `MotionProvider` resolves this straight
 * to the final state when the visitor asks for reduced motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  /** Seconds. Prefer Stagger for lists. */
  delay?: number;
}) {
  const { ref, revealed } = useRevealOnce<HTMLDivElement>();

  return (
    <m.div
      ref={ref}
      className={cn(className)}
      initial={{ opacity: 0, y: 16 }}
      animate={revealed ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </m.div>
  );
}

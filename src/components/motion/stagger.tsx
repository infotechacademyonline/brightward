"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useRevealOnce } from "./use-reveal-once";

const container = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const child = {
  hidden: { opacity: 0, y: 16 },
  shown: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/** Reveals children one after another. Wrap each child in `StaggerItem`. */
export function Stagger({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { ref, revealed } = useRevealOnce<HTMLDivElement>();

  return (
    <m.div
      ref={ref}
      className={cn(className)}
      variants={container}
      initial="hidden"
      animate={revealed ? "shown" : "hidden"}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <m.div className={cn(className)} variants={child}>
      {children}
    </m.div>
  );
}

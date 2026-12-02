"use client";

import { useEffect, useState } from "react";
import { m } from "motion/react";
import { useRevealOnce } from "@/components/motion/use-reveal-once";
import { cn } from "@/lib/utils";

/**
 * A single impact number.
 *
 * It counts up once when it comes into view, and shows the final value
 * immediately for anyone with reduced motion on. The DOM always carries the
 * final number too, so a screen reader never announces a running total.
 *
 * There is also a "no numbers yet" form, because the Foundation has not run a
 * cohort and the content file forbids inventing one.
 */
export function StatBlock({
  value,
  label,
  className,
}: {
  value: number;
  label: string;
  className?: string;
}) {
  const { ref, revealed } = useRevealOnce<HTMLDivElement>();
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!revealed) return;

    let frame = 0;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      // Jump to the final value, but off the effect body so React is not
      // asked to re-render synchronously inside it.
      frame = requestAnimationFrame(() => setShown(value));
      return () => cancelAnimationFrame(frame);
    }

    const duration = 900;
    const start = performance.now();

    function tick(now: number) {
      const progress = Math.min(1, (now - start) / duration);
      // Ease out, so it settles rather than stopping dead.
      setShown(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [revealed, value]);

  return (
    <div ref={ref} className={cn("flex flex-col gap-2", className)}>
      <span className="font-head text-[clamp(44px,5vw,72px)] leading-none font-extrabold tracking-[-0.04em] tabular-nums">
        {/* The accessible name is always the real figure. */}
        <span className="sr-only">{value.toLocaleString()}</span>
        <span aria-hidden="true">{shown.toLocaleString()}</span>
      </span>
      <span className="text-muted">{label}</span>
    </div>
  );
}

/** Shown until the first cohort finishes and real numbers exist. */
export function StatsPending({ children }: { children: string }) {
  return (
    <m.p
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="font-head text-[clamp(26px,2.8vw,38px)] leading-tight font-bold tracking-[-0.02em]"
    >
      {children}
    </m.p>
  );
}

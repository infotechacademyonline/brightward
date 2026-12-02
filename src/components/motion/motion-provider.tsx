"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";

/**
 * Root motion context.
 *
 * `LazyMotion` with `domAnimation` keeps the bundle small (the full feature set
 * is roughly triple the size and we only animate transform, opacity and
 * pathLength). `reducedMotion="user"` means every `m` component below this
 * honours the visitor's system setting without a single check in component
 * code: animations resolve straight to their final state.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

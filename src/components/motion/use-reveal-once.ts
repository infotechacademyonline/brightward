"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reveals an element once, and never strands it invisible.
 *
 * Motion's `whileInView` was the obvious choice and it is not reliable enough
 * here: an element that moves from below the fold to above it between two
 * IntersectionObserver callbacks, which happens on a fast flick, an anchor
 * jump or a scripted scroll, never receives an intersecting entry and stays at
 * opacity 0 permanently. Content disappearing is a far worse failure than a
 * missed animation.
 *
 * So: an observer for the normal case, plus a geometry check on mount and on
 * scroll that reveals anything already at or above the fold. Both are torn
 * down the moment the element is revealed, so nothing stays subscribed.
 */
export function useRevealOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let done = false;

    function reveal() {
      if (done) return;
      done = true;
      setRevealed(true);
      cleanup();
    }

    /** True once any part of the element has reached the fold, or passed it. */
    function isPastFold() {
      const rect = node!.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.92;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) reveal();
      },
      { threshold: 0 },
    );

    let frame = 0;
    function onScroll() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (isPastFold()) reveal();
      });
    }

    function cleanup() {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    }

    observer.observe(node);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    if (isPastFold()) reveal();

    return cleanup;
  }, []);

  return { ref, revealed };
}

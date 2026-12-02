"use client";

import dynamic from "next/dynamic";

/**
 * The horizon is decorative, so its code has no business in the bundle that
 * blocks first paint. Loading it on the client only, after hydration, keeps
 * roughly 4KB of canvas maths plus its work off the critical path. The hero
 * reads correctly without it: the heading, the copy and the buttons are all
 * server-rendered, and the veil gradient already sits behind them.
 */
export const Horizon = dynamic(
  () => import("./horizon").then((m) => m.Horizon),
  { ssr: false },
);

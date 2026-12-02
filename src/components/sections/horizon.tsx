"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "hero" | "page" | "band";

type Palette = {
  skyTop: string;
  skyMid: string;
  horizon: string;
  glow: string;
  glow2: string;
  dot: [number, number, number];
  path: string;
  stars: boolean;
};

const CONFIG = {
  hero: {
    cols: 46,
    rows: 54,
    step: 0.85,
    speed: 0.55,
    camY: 2.2,
    amp: 1,
    scroll: true,
  },
  page: {
    cols: 34,
    rows: 38,
    step: 1,
    speed: 0.3,
    camY: 2.5,
    amp: 0.8,
    scroll: false,
  },
  band: {
    cols: 34,
    rows: 36,
    step: 1,
    speed: 0.35,
    camY: 2.6,
    amp: 0.8,
    scroll: false,
  },
} as const;

/**
 * The horizon: a dot terrain receding to a lit horizon, with a single gold
 * path threading through it. This is the brief's "path" motif made literal,
 * and it is the one piece of spectacle on the site.
 *
 * Decorative throughout, so the canvas is aria-hidden and carries no
 * information that is not also in the text beside it.
 *
 * It is careful about cost: it pauses when scrolled out of view, pauses when
 * the tab is hidden, caps the device pixel ratio at 2, and under
 * `prefers-reduced-motion` draws exactly one frame and never starts the loop.
 */
export function Horizon({
  variant = "hero",
  className,
}: {
  variant?: Variant;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const cfg = CONFIG[variant];
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 1;
    let height = 1;
    /**
     * Grid density, recomputed on resize.
     *
     * The full 46x54 grid is about 2,500 fillRect calls per frame. On a
     * throttled phone that alone cost roughly 2.4s of script evaluation and
     * pushed LCP past 3.8s, so narrow viewports draw a sparser field. It
     * reads the same: the dots are further apart but the horizon and the path
     * are what the eye follows.
     */
    let cols: number = cfg.cols;
    let rows: number = cfg.rows;
    let time = 0;
    let last = performance.now();
    let running = false;
    let visible = true;
    let raf = 0;
    let idleHandle = 0;
    let timeoutHandle = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const stars = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.5,
      r: Math.random() * 1.2 + 0.3,
      phase: Math.random() * 6.28,
    }));

    function isDark() {
      const explicit = document.documentElement.getAttribute("data-theme");
      if (explicit) return explicit === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }

    function palette(): Palette {
      // The band variant sits on navy in both themes, so it is always dark.
      return isDark() || variant === "band"
        ? {
            skyTop: "#060E1A",
            skyMid: "#0C1A2E",
            horizon: "#1B2E4D",
            glow: "rgba(242,188,84,0.38)",
            glow2: "rgba(57,118,198,0.30)",
            dot: [143, 187, 242],
            path: "#F2BC54",
            stars: true,
          }
        : {
            skyTop: "#F7FAFD",
            skyMid: "#EEF4FA",
            horizon: "#FFF3DA",
            glow: "rgba(242,188,84,0.55)",
            glow2: "rgba(57,118,198,0.16)",
            dot: [43, 95, 163],
            path: "#E9A82F",
            stars: false,
          };
    }

    let pal = palette();

    /** Where the gold path sits at depth z. Two sines, so it never repeats visibly. */
    function pathX(z: number) {
      return Math.sin(z * 0.09) * 2.4 + Math.sin(z * 0.031 + 1.3) * 3.2;
    }

    /** Terrain height, flattened into a valley along the path. */
    function heightAt(x: number, z: number) {
      let y =
        Math.sin(x * 0.32 + z * 0.12) * 0.55 +
        Math.sin(x * 0.11 - z * 0.21) * 0.9 +
        Math.cos(z * 0.07 + x * 0.05) * 0.6;
      y *= cfg.amp;
      const d = x - pathX(z);
      return y * (1 - Math.exp(-(d * d) / 6)) - 0.5 * Math.exp(-(d * d) / 3);
    }

    function draw() {
      mouseX += (targetX - mouseX) * 0.04;
      mouseY += (targetY - mouseY) * 0.04;

      const scrolled = cfg.scroll
        ? Math.min(1, window.scrollY / Math.max(1, height))
        : 0;
      const travel = time * cfg.speed + scrolled * 6;
      const horizonY = height * (0.46 - mouseY * 0.025 + scrolled * 0.08);
      const focal = Math.min(width, height * 1.6) * 0.9;
      const camX = pathX(travel + 3) * 0.6 + mouseX * 1.4;
      const camY = cfg.camY + scrolled * -0.6 + mouseY * -0.3;
      const cx = width * (0.62 - mouseX * 0.02);

      const sky = ctx!.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, pal.skyTop);
      sky.addColorStop(Math.max(0.05, horizonY / height - 0.12), pal.skyMid);
      sky.addColorStop(Math.min(0.95, horizonY / height), pal.horizon);
      sky.addColorStop(1, pal.skyMid);
      ctx!.fillStyle = sky;
      ctx!.fillRect(0, 0, width, height);

      const glow = ctx!.createRadialGradient(
        cx,
        horizonY,
        0,
        cx,
        horizonY,
        Math.max(width, height) * 0.55,
      );
      glow.addColorStop(0, pal.glow);
      glow.addColorStop(0.35, pal.glow2);
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx!.fillStyle = glow;
      ctx!.fillRect(0, 0, width, height);

      if (pal.stars) {
        for (const s of stars) {
          const a = 0.35 + 0.35 * Math.sin(time * 1.2 + s.phase);
          ctx!.fillStyle = `rgba(220,232,250,${a.toFixed(3)})`;
          ctx!.fillRect(s.x * width, s.y * horizonY, s.r, s.r);
        }
      }

      const near = 1.2;
      const offset = travel % cfg.step;
      const [r0, g0, b0] = pal.dot;
      const far = near + rows * cfg.step;

      for (let j = rows - 1; j >= 0; j--) {
        const z = near + j * cfg.step - offset;
        if (z <= 0.2) continue;
        const fog = Math.max(0, 1 - z / far);
        const alpha = Math.pow(fog, 1.4) * 0.85;
        if (alpha < 0.02) continue;

        ctx!.fillStyle = `rgba(${r0},${g0},${b0},${alpha.toFixed(3)})`;
        const size = Math.max(0.6, (2.6 / z) * 1.6);

        for (let i = 0; i < cols; i++) {
          const x = (i - cols / 2) * cfg.step * 1.1 + camX;
          const px = cx + ((x - camX) / z) * focal;
          if (px < -10 || px > width + 10) continue;
          const py =
            horizonY + ((camY - heightAt(x, z + travel)) / z) * focal * 0.5;
          if (py > height + 10) continue;
          ctx!.fillRect(px, py, size, size);
        }
      }

      // The path itself: a wide soft pass, then the bright line over it.
      ctx!.lineCap = "round";
      ctx!.lineJoin = "round";
      const points: Array<[number, number, number]> = [];
      for (let z = 0.9; z < far; z += 0.25) {
        const wz = z + travel;
        const x = pathX(wz);
        const y = heightAt(x, wz) + 0.12;
        points.push([
          cx + ((x - camX) / z) * focal,
          horizonY + ((camY - y) / z) * focal * 0.5,
          z,
        ]);
      }

      for (let pass = 0; pass < 2; pass++) {
        for (let k = 1; k < points.length; k++) {
          const a = points[k - 1]!;
          const b = points[k]!;
          const fade = Math.max(0, 1 - b[2] / far);
          ctx!.strokeStyle =
            pass === 0
              ? `rgba(242,188,84,${(fade * 0.18).toFixed(3)})`
              : pal.path;
          ctx!.globalAlpha = pass === 0 ? 1 : Math.min(1, fade * 1.4);
          ctx!.lineWidth = Math.max(0.8, (pass === 0 ? 26 : 6) / b[2]);
          ctx!.beginPath();
          ctx!.moveTo(a[0], a[1]);
          ctx!.lineTo(b[0], b[1]);
          ctx!.stroke();
        }
      }
      ctx!.globalAlpha = 1;

      // A traveller moving along the path: the one thing that reads as alive.
      const k = Math.floor(
        points.length * (0.18 + 0.04 * Math.sin(time * 0.8)),
      );
      const p = points[Math.max(1, Math.min(points.length - 1, k))];
      if (p) {
        const pr = Math.max(3, 18 / p[2]);
        const lamp = ctx!.createRadialGradient(
          p[0],
          p[1],
          0,
          p[0],
          p[1],
          pr * 4,
        );
        lamp.addColorStop(0, "rgba(255,226,160,0.95)");
        lamp.addColorStop(0.3, "rgba(242,188,84,0.45)");
        lamp.addColorStop(1, "rgba(242,188,84,0)");
        ctx!.fillStyle = lamp;
        ctx!.beginPath();
        ctx!.arc(p[0], p[1], pr * 4, 0, 6.283);
        ctx!.fill();
      }
    }

    function start() {
      if (running || reduce) return;
      running = true;
      last = performance.now();
      const loop = (now: number) => {
        if (!visible || document.hidden) {
          running = false;
          return;
        }
        time += Math.min(0.05, (now - last) / 1000);
        last = now;
        draw();
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      // Narrow viewports are the ones that are CPU bound, so they get both a
      // sparser grid and a lower pixel ratio.
      const narrow = width < 860;
      const density = narrow ? 0.55 : 1;
      cols = Math.max(12, Math.round(cfg.cols * density));
      rows = Math.max(16, Math.round(cfg.rows * density));
      const dpr = Math.min(window.devicePixelRatio || 1, narrow ? 1.5 : 2);
      canvas!.width = Math.round(width * dpr);
      canvas!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!running) draw();
    }

    function onPointerMove(event: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    }

    function onThemeChange() {
      pal = palette();
      if (!running) draw();
    }

    const themeObserver = new MutationObserver(onThemeChange);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const schemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
    schemeQuery.addEventListener("change", onThemeChange);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible) start();
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    function onVisibility() {
      if (!document.hidden) start();
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    if (reduce) {
      draw();
    } else {
      /*
        One static frame now so the hero is never empty, then hand the
        animation loop to idle time. Starting it synchronously put ~2.4s of
        script evaluation in front of the largest contentful paint on a
        throttled phone.
      */
      draw();
      const idle = window.requestIdleCallback;
      if (typeof idle === "function") {
        idleHandle = idle(() => start(), { timeout: 2000 });
      } else {
        timeoutHandle = window.setTimeout(start, 600);
      }
    }

    return () => {
      cancelAnimationFrame(raf);
      if (idleHandle && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle) window.clearTimeout(timeoutHandle);
      running = false;
      themeObserver.disconnect();
      schemeQuery.removeEventListener("change", onThemeChange);
      resizeObserver.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [variant]);

  return (
    <div
      aria-hidden="true"
      className={cn("absolute inset-0 overflow-hidden", className)}
    >
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </div>
  );
}

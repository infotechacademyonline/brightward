"use client";

import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

/**
 * Light and dark switch.
 *
 * Which glyph shows is decided in CSS by the `dark` variant, not React state.
 * That matters: the server cannot know the visitor's theme, so a state-driven
 * icon would either mismatch on hydration or need a flash of the wrong one.
 * The label stays neutral for the same reason, and reads better anyway than a
 * label that changes under a screen-reader user.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("a11y");

  function toggle() {
    const root = document.documentElement;
    const explicit = root.getAttribute("data-theme");
    const current =
      explicit ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");
    const next = current === "dark" ? "light" : "dark";

    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("bw-theme", next);
    } catch {
      // Private mode or blocked storage: the choice simply will not persist.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t("toggleTheme")}
      className={cn(
        "inline-flex size-11 flex-none items-center justify-center",
        "rounded-pill border border-border bg-card text-ink",
        "duration-fast cursor-pointer transition-[border-color,transform] hover:border-ink active:rotate-[30deg]",
        className,
      )}
    >
      <span className="dark:hidden">
        <Icon name="Sun" size={18} />
      </span>
      <span className="hidden dark:block">
        <Icon name="Moon" size={18} />
      </span>
    </button>
  );
}

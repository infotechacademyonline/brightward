import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The small uppercase label that sits above a section heading, with the gold
 * dot and halo from the design.
 *
 * The dot is a shape, not text, which is the only way gold is allowed near a
 * light background (it fails contrast at 1.7:1). On navy the label itself
 * turns gold, where it passes at 8.2:1.
 */
export function SectionLabel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5",
        "font-body text-[13px] font-semibold tracking-[0.12em] uppercase",
        "text-primary-strong [.on-ink_&]:text-accent",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 flex-none rounded-pill bg-accent",
          "shadow-[0_0_0_4px_var(--gold-tint)]",
        )}
      />
      {children}
    </span>
  );
}

/** Label, heading and intro as one block. The most repeated unit on the site. */
export function SectionIntro({
  label,
  heading,
  intro,
  headingId,
  level = "h2",
  className,
}: {
  label?: string;
  heading: ReactNode;
  intro?: ReactNode;
  headingId?: string;
  level?: "h1" | "h2";
  className?: string;
}) {
  const Heading = level;

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {label && <SectionLabel>{label}</SectionLabel>}
      <Heading
        id={headingId}
        className={level === "h1" ? "type-h1" : "type-h2"}
      >
        {heading}
      </Heading>
      {intro && (
        <p className="measure type-lead text-muted [.on-ink_&]:text-on-navy-muted">
          {intro}
        </p>
      )}
    </div>
  );
}

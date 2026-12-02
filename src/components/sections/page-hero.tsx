import type { ReactNode } from "react";
import { Wrap } from "@/components/ui/layout";
import { SectionLabel } from "@/components/ui/section-intro";
import { Horizon } from "@/components/sections/horizon-lazy";
import { cn } from "@/lib/utils";

/**
 * The hero every inner page opens with: shorter than the home one, with the
 * horizon running quietly behind it.
 *
 * Like the home hero this is server-rendered with no entrance animation on the
 * heading, because that heading is the page's Largest Contentful Paint and
 * must be paintable on the first frame.
 */
export function PageHero({
  label,
  heading,
  intro,
  children,
  above,
  icon,
  className,
}: {
  label?: string;
  heading: string;
  intro?: ReactNode;
  /** Buttons or other actions under the intro. */
  children?: ReactNode;
  icon?: ReactNode;
  /** Breadcrumbs, which sit above the label. */
  above?: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        /*
          No negative top margin here. The design pairs one with a 96px
          spacer above the main element; without that spacer the hero slides
          up under the floating header and the breadcrumbs and icon sit
          behind it. The padding alone clears the header, and the canvas
          still runs the full height of the section behind it.
        */
        "relative isolate overflow-hidden bg-page pt-26 pb-16 md:pt-30 md:pb-24",
        className,
      )}
    >
      <Horizon variant="page" className="-z-10 opacity-95" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--bg)_0%,color-mix(in_srgb,var(--bg)_75%,transparent)_40%,transparent_80%),linear-gradient(0deg,var(--bg)_0%,transparent_35%)]"
      />

      <Wrap className="relative flex flex-col gap-6">
        {above}
        {label && <SectionLabel>{label}</SectionLabel>}
        {icon}
        <h1 className="max-w-[760px] type-h1">{heading}</h1>
        {intro && <div className="measure type-lead">{intro}</div>}
        {children}
      </Wrap>
    </section>
  );
}

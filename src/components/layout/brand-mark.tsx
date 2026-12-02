import { brand } from "@/config/brand";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * The wordmark: "Brightward" in Manrope 800 over the descriptor in spaced
 * small caps. No symbol, per the brief, and no image until the designer's SVGs
 * arrive.
 *
 * The descriptor is set very small because it is part of a logo lockup rather
 * than text to read. The whole thing is one link carrying `label`, so
 * assistive technology announces the organization's name instead of spelling
 * out two fragments.
 *
 * Presentational on purpose, with the label passed in: it renders inside the
 * server-rendered footer and inside the client-side header.
 */
export function BrandMark({
  label,
  className,
  size = "md",
}: {
  label: string;
  className?: string;
  size?: "sm" | "md";
}) {
  return (
    <Link
      href="/"
      aria-label={label}
      className={cn(
        "inline-flex min-w-[120px] flex-col gap-1 text-ink no-underline hover:text-ink",
        className,
      )}
    >
      <span
        className={cn(
          "font-head leading-none font-extrabold tracking-[-0.035em]",
          size === "md" ? "text-[24px]" : "text-[20px]",
        )}
      >
        {brand.shortName}
      </span>
      {/*
        A real space between the two spans. Without it the visible text reads
        "BrightwardDigital Foundation", which no longer matches the accessible
        name and trips axe's label-content-name-mismatch rule.
      */}{" "}
      <span
        className={cn(
          "leading-none font-medium tracking-[0.34em] uppercase",
          size === "md" ? "text-[7.6px]" : "text-[6.4px]",
        )}
      >
        {brand.descriptor}
      </span>
    </Link>
  );
}

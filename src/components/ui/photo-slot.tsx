import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils";

/**
 * A labelled slot where a real photograph will go.
 *
 * The brief is firm on this (section 5): no stock photos of people and no
 * AI-generated people until real, consented photographs of real learners
 * exist. The approved design shows sample imagery, so each of those slots
 * becomes one of these, carrying the design's own alt text as the brief for
 * the photographer. Layout is unchanged, so a photo drops in later without
 * touching anything else.
 */
export async function PhotoSlot({
  describe,
  className,
  aspect = "4/3",
}: {
  /** What the photograph should show. */
  describe: string;
  className?: string;
  aspect?: string;
}) {
  const t = await getTranslations("placeholder");

  return (
    <div
      className={cn(
        "rounded-card border-2 border-dashed border-ph-line bg-ph-bg",
        "flex flex-col items-start justify-end gap-1 p-5",
        className,
      )}
      style={{
        aspectRatio: className?.includes("aspect-") ? undefined : aspect,
      }}
    >
      <span className="font-body text-xs font-semibold tracking-[0.12em] text-muted uppercase">
        {t("photoBadge")}
      </span>
      <p className="max-w-[32ch] text-sm leading-snug text-muted">{describe}</p>
    </div>
  );
}

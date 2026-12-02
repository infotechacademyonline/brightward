import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils";

/**
 * Stands in for content that does not exist yet, i.e. every `[[ADD: …]]` in
 * `docs/01_Website_Content.md`.
 *
 * It renders in production on purpose. The alternative, hiding it, is how a
 * site launches with a blank section nobody noticed; `pnpm copy-lint:strict`
 * fails the build while any placeholder remains, so this is visible and
 * temporary by design (brief section 7.19).
 */
export async function PlaceholderBlock({
  children,
  className,
  label,
}: {
  /** The `[[ADD: …]]` text, verbatim from the content file. */
  children: string;
  className?: string;
  label?: string;
}) {
  const t = await getTranslations("placeholder");

  return (
    <div
      className={cn(
        "rounded-card border-2 border-dashed border-ph-line bg-ph-bg p-6",
        "flex flex-col gap-2 text-left",
        className,
      )}
    >
      <span className="font-body text-xs font-semibold tracking-[0.12em] text-muted uppercase">
        {label ?? t("badge")}
      </span>
      <p className="text-sm leading-relaxed text-ink/80">{children}</p>
    </div>
  );
}

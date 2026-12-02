import { cn } from "@/lib/utils";

/**
 * An inline `[[ ]]` placeholder, sitting in the run of a sentence.
 *
 * `PlaceholderBlock` is for a whole missing section; this is for a single fact
 * inside otherwise finished copy, which is most of what is left in the content
 * file: a number to confirm, a list to supply, an email address.
 *
 * It renders in production on purpose, and `pnpm copy-lint:strict` fails the
 * build while any remain, so these are loud and temporary by design.
 */
export function Placeholder({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline rounded-md border-[1.5px] border-dashed border-ph-line bg-ph-bg",
        "px-1.5 py-px text-[0.82em] font-medium text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

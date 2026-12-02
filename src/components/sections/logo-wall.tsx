import { PlaceholderBlock } from "@/components/ui/placeholder-block";
import { cn } from "@/lib/utils";

/**
 * Partner logos: grayscale, colour on hover.
 *
 * The content file says to hide this entirely until at least four partners
 * have agreed in writing to be listed, so the empty case is the real case
 * today and it renders the placeholder rather than a row of grey boxes that
 * imply partners exist.
 */
export function LogoWall({
  partners,
  emptyNote,
  className,
}: {
  partners: ReadonlyArray<{ name: string; src: string; href?: string }>;
  /** The `[[ADD: …]]` text from the content file. */
  emptyNote: string;
  className?: string;
}) {
  if (partners.length < 4) {
    return (
      <PlaceholderBlock className={className}>{emptyNote}</PlaceholderBlock>
    );
  }

  return (
    <ul
      className={cn(
        "grid list-none items-center gap-6 sm:grid-cols-3 lg:grid-cols-4",
        className,
      )}
    >
      {partners.map((partner) => (
        <li key={partner.name}>
          {/* eslint-disable-next-line @next/next/no-img-element -- logos are
              supplied as fixed-size SVG or PNG by the partner, so next/image
              adds a pipeline without adding anything. */}
          <img
            src={partner.src}
            alt={partner.name}
            className="duration-fast h-12 w-auto grayscale transition-[filter] hover:grayscale-0"
          />
        </li>
      ))}
    </ul>
  );
}

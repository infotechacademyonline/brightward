import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * Breadcrumbs for program detail pages. The current page is marked with
 * `aria-current`, and the separators are decorative.
 */
export function Breadcrumbs({
  items,
  label = "Breadcrumb",
  className,
}: {
  items: ReadonlyArray<{ href?: string; name: string }>;
  label?: string;
  className?: string;
}) {
  return (
    <nav aria-label={label} className={className}>
      <ol className="flex list-none flex-wrap items-center gap-2 text-[15px]">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li
              key={item.name}
              className={cn("flex items-center gap-2", last && "text-muted")}
              {...(last ? { "aria-current": "page" as const } : {})}
            >
              {item.href && !last ? (
                <Link href={item.href} className="font-medium">
                  {item.name}
                </Link>
              ) : (
                item.name
              )}
              {!last && (
                <span aria-hidden="true" className="text-muted">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

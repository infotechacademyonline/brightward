import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

const base = "relative rounded-panel border border-border bg-card p-7";

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn(base, className)}>{children}</div>;
}

/**
 * A card that is entirely one link. Lifts 4px on hover with a tinted border,
 * and the arrow inside slides. Hover lift is cancelled under reduced motion by
 * the global rule in globals.css.
 */
export function CardLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        base,
        "group flex flex-col gap-3.5 text-ink no-underline",
        "transition-[transform,border-color,box-shadow] duration-300 ease-brand-out",
        "hover:-translate-y-1 hover:border-border-strong hover:text-ink hover:shadow-raised",
        className,
      )}
    >
      {children}
    </Link>
  );
}

/** 52px rounded tile holding a program or audience icon. */
export function IconTile({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "flex size-13 flex-none items-center justify-center rounded-card",
        "bg-soft text-primary dark:text-primary-strong",
        className,
      )}
    >
      {children}
    </span>
  );
}

/**
 * The "Read more" style link with a sliding arrow. Rendered as a span when it
 * sits inside a CardLink, because a link inside a link is invalid.
 */
export function LinkArrow({
  children,
  href,
  className,
}: {
  children: ReactNode;
  /** Omit when this sits inside a CardLink. */
  href?: string;
  className?: string;
}) {
  const content = (
    <>
      {children}
      <span className="transition-transform duration-200 group-hover:translate-x-1">
        <Icon name="ArrowRight" size={18} />
      </span>
    </>
  );

  const classes = cn(
    "group inline-flex min-h-11 items-center gap-2 font-semibold no-underline",
    "text-primary-strong [.on-ink_&]:text-accent",
    className,
  );

  if (!href) {
    return <span className={classes}>{content}</span>;
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

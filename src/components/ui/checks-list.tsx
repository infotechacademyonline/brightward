import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

/**
 * A list where each item carries a gold-tinted tick. Used for "This is a good
 * fit if you…" and "What you get".
 *
 * The tick is decorative: the list is already a list, and its items already
 * read as things you get, so announcing "tick" before each one would only add
 * noise.
 */
export function ChecksList({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <ul className={cn("flex list-none flex-col gap-4", className)}>
      {children}
    </ul>
  );
}

export function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3.5">
      <span
        aria-hidden="true"
        className="mt-px flex size-7 flex-none items-center justify-center rounded-pill bg-gold-tint text-ink [.on-ink_&]:bg-on-navy/12 [.on-ink_&]:text-accent"
      >
        <Icon name="Check" size={16} />
      </span>
      <span>{children}</span>
    </li>
  );
}

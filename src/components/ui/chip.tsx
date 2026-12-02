import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A field of study, as a pill with a gold dot. Used in the fields marquee. */
export function Chip({
  children,
  className,
  ...props
}: {
  children: ReactNode;
  className?: string;
} & React.LiHTMLAttributes<HTMLLIElement>) {
  return (
    <li
      {...props}
      className={cn(
        "inline-flex min-h-12 items-center gap-2.5 rounded-pill",
        "border border-border bg-card px-5.5 text-[17px] font-medium whitespace-nowrap",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="size-1.5 flex-none rounded-pill bg-accent"
      />
      {children}
    </li>
  );
}

import type { ElementType, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * The container. 1280px with 32px gutters, 16px on phones (brief section 4).
 * Everything on the site sits inside one of these.
 */
export function Wrap({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  return (
    <Tag className={cn("mx-auto w-full max-w-wrap px-4 md:px-8", className)}>
      {children}
    </Tag>
  );
}

const sectionVariants = cva("relative", {
  variants: {
    space: {
      // 128px desktop, 80px phone.
      normal: "py-20 md:py-32",
      // 88px desktop, 64px phone.
      tight: "py-16 md:py-22",
      none: "",
    },
    surface: {
      page: "",
      soft: "bg-soft",
      alt: "bg-surface",
      // `on-ink` switches the focus ring to gold, see globals.css.
      ink: "on-ink bg-navy text-on-navy",
    },
  },
  defaultVariants: { space: "normal", surface: "page" },
});

export function Section({
  children,
  className,
  space,
  surface,
  ...props
}: VariantProps<typeof sectionVariants> & {
  children: ReactNode;
  className?: string;
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn(sectionVariants({ space, surface }), className)}
      {...props}
    >
      {children}
    </section>
  );
}

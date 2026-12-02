import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * Buttons are pills in every artboard, which is where this departs from the
 * brief's 10px radius. Heights are 50px and 58px, both clear of the 44px tap
 * target floor.
 *
 * `donate` is deliberately the only gold button on the site, so it always
 * reads as the primary giving action (brief section 4, colour rules).
 */
const buttonVariants = cva(
  [
    "group relative isolate inline-flex items-center justify-center gap-2.5 overflow-hidden",
    "rounded-pill border-[1.5px] border-transparent font-body leading-tight font-semibold whitespace-nowrap",
    "duration-fast transition-[background-color,color,border-color,transform,box-shadow]",
    "active:scale-[0.98]",
    "disabled:pointer-events-none disabled:border-transparent disabled:bg-border disabled:text-muted disabled:shadow-none disabled:active:scale-100",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-on-navy shadow-primary hover:bg-primary-hover hover:text-on-navy",
        secondary:
          "border-border-strong bg-transparent text-ink hover:border-ink hover:bg-card hover:text-ink",
        donate:
          "bg-accent font-bold text-on-accent shadow-accent hover:bg-accent-hover hover:text-on-accent",
        /*
          Always sits on a navy band, so the background is fixed white rather
          than `card`, which flips to dark navy in dark mode and would leave
          navy text on a navy button.
        */
        light: "bg-on-navy text-on-accent hover:bg-accent hover:text-on-accent",
        outlineLight:
          "border-line-on-navy bg-transparent text-on-navy hover:bg-on-navy/10 hover:text-on-navy",
      },
      size: {
        // 50px and 58px, straight from the design.
        md: "min-h-[50px] px-6.5 text-base",
        lg: "min-h-[58px] px-8 text-[17px]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

/**
 * The chevron that nudges right on hover. A bordered, rotated square rather
 * than an icon, matching the design's `.btn::after`, and hidden from screen
 * readers because the label already says where the button goes.
 */
function ButtonArrow() {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "size-2 rotate-45 border-t-2 border-r-2 border-current opacity-90",
        "transition-transform duration-200",
        // 3px is the design's nudge; too small for a spacing token.
        "group-hover:translate-x-[3px]",
      )}
    />
  );
}

type SharedProps = VariantProps<typeof buttonVariants> & {
  children: ReactNode;
  /** Drop the trailing chevron, for buttons that submit rather than navigate. */
  noArrow?: boolean;
  className?: string;
};

export function Button({
  children,
  variant,
  size,
  noArrow,
  className,
  type = "button",
  ...props
}: SharedProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
      {!noArrow && <ButtonArrow />}
    </button>
  );
}

/** The same shape as a link. Most calls to action on the site are these. */
export function ButtonLink({
  children,
  variant,
  size,
  noArrow,
  className,
  ...props
}: SharedProps & ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        buttonVariants({ variant, size }),
        "no-underline",
        className,
      )}
      {...props}
    >
      {children}
      {!noArrow && <ButtonArrow />}
    </Link>
  );
}

/** Buttons sit in rows that go full width on phones, as the design does. */
export function ButtonRow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap gap-3 [&>*]:max-md:w-full", className)}>
      {children}
    </div>
  );
}

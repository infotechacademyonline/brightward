import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

/**
 * Label, helper text and error for one control.
 *
 * Labels are always visible: placeholder-only labels disappear the moment
 * someone types, and they are the single most common accessibility failure in
 * forms (brief 7.14). The helper and error ids come back out of this so the
 * control can point at them with `aria-describedby`, and the error carries an
 * icon and words rather than relying on red alone.
 */
export function Field({
  id,
  label,
  helper,
  error,
  required,
  requiredLabel = "Required",
  className,
  full,
  children,
}: {
  id: string;
  label: string;
  helper?: string;
  error?: string;
  required?: boolean;
  requiredLabel?: string;
  className?: string;
  /** Span both columns of a two-column form grid. */
  full?: boolean;
  /** Receives the ids to wire up with aria-describedby. */
  children: (ids: { describedBy: string | undefined }) => ReactNode;
}) {
  const helperId = helper ? `${id}-helper` : undefined;
  const errorId = `${id}-error`;
  const describedBy =
    [helper ? helperId : null, error ? errorId : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-2",
        full && "sm:col-span-2",
        className,
      )}
    >
      <label htmlFor={id} className="text-[15px] leading-snug font-semibold">
        {label}
        {!required && (
          <span className="ml-2 text-sm font-medium text-muted">
            {requiredLabel}
          </span>
        )}
      </label>

      {children({ describedBy })}

      {helper && (
        <span id={helperId} className="type-small text-muted">
          {helper}
        </span>
      )}

      <span id={errorId} aria-live="polite">
        {error && (
          <span className="flex items-start gap-2 type-small font-medium text-error">
            <span className="mt-0.5 flex-none">
              <Icon name="CircleAlert" size={16} />
            </span>
            {error}
          </span>
        )}
      </span>
    </div>
  );
}

/** Shared control styling: 52px tall, 14px radius, 4px focus halo. */
export const controlClasses = cn(
  "min-h-[52px] w-full rounded-[14px] border border-border-strong bg-page px-4 text-base text-ink",
  "duration-fast transition-[border-color,box-shadow] hover:border-muted",
  "focus-visible:border-primary-strong focus-visible:outline-none",
  "focus-visible:shadow-[0_0_0_4px_color-mix(in_srgb,var(--link)_22%,transparent)]",
  "aria-invalid:border-2 aria-invalid:border-error",
);

import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { Icon } from "@/components/ui/icon";
import { controlClasses } from "@/components/ui/field";
import { cn } from "@/lib/utils";

export function Input({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(controlClasses, className)} {...props} />;
}

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        controlClasses,
        "min-h-32 resize-y px-4 py-3.5 leading-relaxed",
        className,
      )}
      {...props}
    />
  );
}

/**
 * Native select with the arrow drawn on top. Native is the right call here:
 * it gives mobile keyboards and screen readers the behaviour people expect,
 * which a custom listbox has to re-earn.
 */
export function Select({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <span className="relative block">
      <select
        className={cn(controlClasses, "appearance-none pr-11", className)}
        {...props}
      >
        {children}
      </select>
      <span className="pointer-events-none absolute top-4 right-4 text-ink">
        <Icon name="ChevronDown" size={20} />
      </span>
    </span>
  );
}

/** One checkbox or radio in a group. 46px row, so the target clears 44px. */
export function Option({
  type,
  label,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  type: "checkbox" | "radio";
  label: string;
}) {
  return (
    <label
      className={cn(
        "flex min-h-[46px] cursor-pointer items-center gap-3 rounded-xl px-3 text-base",
        "duration-fast transition-colors hover:bg-surface",
        className,
      )}
    >
      <input
        type={type}
        className="size-5 flex-none cursor-pointer accent-primary"
        {...props}
      />
      {label}
    </label>
  );
}

/** The consent checkbox: top-aligned, because its label wraps to two lines. */
export function Consent({
  label,
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: React.ReactNode }) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-start gap-3 text-base leading-relaxed",
        className,
      )}
    >
      <input
        type="checkbox"
        className="mt-[3px] size-5 flex-none cursor-pointer accent-primary"
        {...props}
      />
      <span>{label}</span>
    </label>
  );
}

export function Fieldset({
  legend,
  children,
  className,
}: {
  legend: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <fieldset
      className={cn("flex min-w-0 flex-col gap-2 border-0 p-0", className)}
    >
      <legend className="p-0 text-[15px] leading-snug font-semibold">
        {legend}
      </legend>
      {children}
    </fieldset>
  );
}

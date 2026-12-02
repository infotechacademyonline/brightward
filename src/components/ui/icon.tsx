import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Check,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  ClipboardCheck,
  FolderKanban,
  GraduationCap,
  HandCoins,
  Handshake,
  Heart,
  Landmark,
  Laptop,
  Lightbulb,
  Menu,
  Moon,
  Route,
  Scale,
  Sun,
  Target,
  TrendingUp,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";

/**
 * Explicit registry rather than a dynamic lookup: it keeps the names typed, so
 * a bad icon name in `src/config/nav.ts` is a build error rather than a hole in
 * the page, and it lets the bundler drop everything unused.
 *
 * Lucide at 1.5px stroke and 24px, one style everywhere (brief section 4).
 */
const registry = {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Check,
  ChevronDown,
  CircleAlert,
  CircleCheck,
  ClipboardCheck,
  FolderKanban,
  GraduationCap,
  HandCoins,
  Handshake,
  Heart,
  Landmark,
  Laptop,
  Lightbulb,
  Menu,
  Moon,
  Route,
  Scale,
  Sun,
  Target,
  TrendingUp,
  Users,
  X,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof registry;

export function isIconName(value: string): value is IconName {
  return value in registry;
}

type IconProps = {
  name: IconName;
  size?: number;
  className?: string;
  /**
   * Leave unset for decoration, which is the usual case: the icon repeats a
   * label that is already in the markup. Pass a label only when the icon is
   * the sole carrier of meaning.
   */
  label?: string;
};

export function Icon({ name, size = 24, className, label }: IconProps) {
  const Glyph = registry[name];

  return (
    <Glyph
      width={size}
      height={size}
      strokeWidth={1.5}
      className={className}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
    />
  );
}

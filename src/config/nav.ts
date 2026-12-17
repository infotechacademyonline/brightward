/**
 * Site structure. Labels are NOT here: they live in
 * `src/i18n/messages/en.json`, keyed by the ids below, so there is exactly one
 * place copy can change.
 *
 * The site is organised around three areas rather than a page per service.
 * Nine separate program pages made a young foundation look like a catalogue,
 * and most of those services are not running yet.
 */

export type AreaSlug =
  "education-access" | "career-development" | "workforce-partnerships";

export const areaSlugs: readonly AreaSlug[] = [
  "education-access",
  "career-development",
  "workforce-partnerships",
] as const;

/**
 * The services each area covers, with the icon each one shows. These are
 * sections within an area page, not routes of their own.
 */
export type ServiceSlug =
  | "skills-training"
  | "scholarships"
  | "certifications"
  | "apprenticeships"
  | "career-readiness"
  | "work-based-learning"
  | "job-connections"
  | "digital-access"
  | "community-classes";

export const serviceIcons: Record<ServiceSlug, string> = {
  "skills-training": "GraduationCap",
  scholarships: "HandCoins",
  certifications: "BadgeCheck",
  apprenticeships: "Briefcase",
  "career-readiness": "ClipboardCheck",
  "work-based-learning": "FolderKanban",
  "job-connections": "Handshake",
  "digital-access": "Laptop",
  "community-classes": "Users",
};

export const aboutLinks = [
  { id: "about", href: "/about" },
  { id: "impact", href: "/impact" },
  { id: "stories", href: "/stories" },
  { id: "faq", href: "/faq" },
  { id: "contact", href: "/contact" },
] as const;

/**
 * Top-level items. Four, plus the two buttons.
 *
 * Impact, stories, FAQ and contact are reachable from the About menu and the
 * footer rather than the top level: they matter, but they are not what a
 * first-time visitor is looking for.
 */
export const mainNav = [
  { id: "educationAccess", href: "/education-access", hasDropdown: false },
  { id: "careerDevelopment", href: "/career-development", hasDropdown: false },
  {
    id: "workforcePartnerships",
    href: "/workforce-partnerships",
    hasDropdown: false,
  },
  { id: "about", href: "/about", hasDropdown: true },
] as const;

export const footerNav = {
  forYou: [
    { id: "startCareer", href: "/get-help" },
    { id: "workWithUs", href: "/workforce-partnerships" },
    { id: "mentor", href: "/get-involved" },
    { id: "donate", href: "/donate" },
  ],
  learnMore: [
    { id: "about", href: "/about" },
    { id: "impact", href: "/impact" },
    { id: "stories", href: "/stories" },
    { id: "faq", href: "/faq" },
    { id: "contact", href: "/contact" },
  ],
  legal: [
    { id: "privacy", href: "/privacy" },
    { id: "terms", href: "/terms" },
    { id: "accessibility", href: "/accessibility" },
    { id: "nondiscrimination", href: "/nondiscrimination" },
  ],
} as const;

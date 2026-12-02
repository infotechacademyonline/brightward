/**
 * Site structure. Labels are NOT here: they live in
 * `src/i18n/messages/en.json`, keyed by the ids below, so there is exactly one
 * place copy can change. Routes mirror the URLs in `docs/01_Website_Content.md`.
 */

/** Lucide icon names, assigned per the brief section 4. */
export type ProgramSlug =
  | "skills-training"
  | "scholarships"
  | "certifications"
  | "apprenticeships"
  | "career-readiness"
  | "work-based-learning"
  | "job-connections"
  | "digital-access"
  | "community-classes";

export const programs: ReadonlyArray<{
  slug: ProgramSlug;
  icon: string;
}> = [
  { slug: "skills-training", icon: "GraduationCap" },
  { slug: "scholarships", icon: "HandCoins" },
  { slug: "certifications", icon: "BadgeCheck" },
  { slug: "apprenticeships", icon: "Briefcase" },
  { slug: "career-readiness", icon: "ClipboardCheck" },
  { slug: "work-based-learning", icon: "FolderKanban" },
  { slug: "job-connections", icon: "Handshake" },
  { slug: "digital-access", icon: "Laptop" },
  { slug: "community-classes", icon: "Users" },
] as const;

export const aboutLinks = [
  { id: "about", href: "/about" },
  { id: "impact", href: "/impact" },
  { id: "stories", href: "/stories" },
  { id: "faq", href: "/faq" },
  { id: "contact", href: "/contact" },
] as const;

/** Top-level items between the wordmark and the Donate button. */
export const mainNav = [
  { id: "programs", href: "/programs", hasDropdown: true },
  { id: "getHelp", href: "/get-help", hasDropdown: false },
  { id: "employers", href: "/employers", hasDropdown: false },
  { id: "partners", href: "/partners", hasDropdown: false },
  { id: "about", href: "/about", hasDropdown: true },
] as const;

export const footerNav = {
  forYou: [
    { id: "startCareer", href: "/get-help" },
    { id: "hire", href: "/employers" },
    { id: "partner", href: "/partners" },
    { id: "mentor", href: "/get-involved" },
    { id: "donate", href: "/donate" },
  ],
  learnMore: [
    { id: "programs", href: "/programs" },
    { id: "about", href: "/about" },
    { id: "impact", href: "/impact" },
    { id: "stories", href: "/stories" },
    { id: "faq", href: "/faq" },
  ],
  legal: [
    { id: "privacy", href: "/privacy" },
    { id: "terms", href: "/terms" },
    { id: "accessibility", href: "/accessibility" },
    { id: "nondiscrimination", href: "/nondiscrimination" },
  ],
} as const;

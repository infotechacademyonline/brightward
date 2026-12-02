import { z } from "zod";

/**
 * The Get started interest form.
 *
 * Shared deliberately: build plan 4.2 has the server action re-run exactly
 * this schema after the browser has, because the browser's copy is only there
 * for fast feedback and can be bypassed by anyone who cares to.
 *
 * Field names, requiredness and option lists come from the table in
 * `docs/01_Website_Content.md`, page 2.
 */

export const INTEREST_AREAS = [
  "Cybersecurity",
  "IT support",
  "Cloud computing",
  "Data analytics",
  "Artificial intelligence",
  "Networking",
  "Software development",
  "Digital skills for beginners",
  "I'm not sure yet",
] as const;

export const EXPERIENCE_LEVELS = [
  "None yet",
  "Some on my own",
  "I've taken a course",
  "I've worked in tech",
] as const;

export const SITUATIONS = [
  "Unemployed",
  "Working but want a better job",
  "Changing careers",
  "Veteran or military family",
  "Student or recent graduate",
  "Referred by a workforce agency",
  "None of these",
] as const;

export const NEEDS = [
  "Help paying for training",
  "Help paying for an exam",
  "A laptop or internet",
  "Finding an apprenticeship or internship",
  "Finding a job",
  "A mentor",
] as const;

export const REFERRALS = [
  "Search engine",
  "Social media",
  "Friend or family",
  "Workforce center",
  "Community group",
  "School",
  "Other",
] as const;

/** Five digits, or five plus four. Deliberately US-only: Texas nonprofit. */
const zip = z
  .string()
  .trim()
  .regex(/^\d{5}(-\d{4})?$/);

/**
 * Loose on purpose. People write phone numbers a dozen ways and a strict
 * pattern rejects valid ones, which costs a lead. Seven digits or more, after
 * stripping the usual punctuation.
 */
const phone = z
  .string()
  .trim()
  .refine((value) => value.replace(/[\s().+-]/g, "").length >= 7);

/**
 * A checkbox group, as the DOM actually reports it.
 *
 * React Hook Form yields `false` when nothing in a group is ticked and a bare
 * string when exactly one is, not the array the schema wants. Normalising here
 * rather than in the component means the server action in phase 5 gets the
 * same treatment for free.
 */
function checkboxGroup<T extends readonly [string, ...string[]]>(values: T) {
  return z.preprocess(
    (value) => (Array.isArray(value) ? value : value ? [value] : []),
    z.array(z.enum(values)),
  );
}

/** An optional select sends "" when left on its prompt, which is not a value. */
function optionalChoice<T extends readonly [string, ...string[]]>(values: T) {
  return z.preprocess(
    (value) => (value === "" || value == null ? undefined : value),
    z.enum(values).optional(),
  );
}

export const interestSchema = z.object({
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().pipe(z.email().max(254)),
  phone,
  zip,
  state: z.string().trim().min(1),
  // Required means it has to be ticked, not merely present.
  ageConfirm: z.literal(true),
  interest: z.enum(INTEREST_AREAS),
  experience: z.enum(EXPERIENCE_LEVELS),
  situation: checkboxGroup(SITUATIONS),
  needs: checkboxGroup(NEEDS),
  referral: optionalChoice(REFERRALS),
  message: z.string().trim().max(2000).optional(),
  consent: z.literal(true),
  /**
   * Honeypot. Real people never see this field, so anything in it means a bot
   * filled the form in. Checked first, before anything else runs.
   */
  website: z.string().max(0).optional(),
});

export type InterestInput = z.input<typeof interestSchema>;

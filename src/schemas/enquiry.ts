import { z } from "zod";

/**
 * The employer, partner, volunteer and contact forms.
 *
 * One factory rather than four schemas: they ask nearly the same questions,
 * and the differences are which fields are required and which option list a
 * checkbox group draws from. As with the interest form, the server action in
 * phase 5 will re-run whichever schema the browser used.
 */
export type EnquiryKind = "employer" | "partner" | "volunteer" | "contact";

const CHOICES = {
  employer: [
    "Hiring",
    "Apprenticeships",
    "Internships or projects",
    "Mentoring",
    "Shaping training",
    "Sponsoring",
  ],
  partner: [
    "Referrals",
    "Running a program together",
    "Hosting a workshop",
    "Funding",
    "Something else",
  ],
  volunteer: [
    "Mentor",
    "Mock interviews",
    "Guest speaker",
    "Workshop host",
    "Resume reviewer",
  ],
  time: ["An hour a month", "A few hours a month", "More than that"],
  topic: [
    "Joining a program",
    "Hiring or apprenticeships",
    "Partnership",
    "Donation",
    "Media",
    "Something else",
  ],
} as const;

export const ENQUIRY_CHOICES = CHOICES;

/** A checkbox group reaches us as `false`, a bare string, or an array. */
function group(values: readonly [string, ...string[]], atLeastOne: boolean) {
  const base = z.preprocess(
    (value) => (Array.isArray(value) ? value : value ? [value] : []),
    z.array(z.enum(values)),
  );
  return atLeastOne ? base.refine((list) => list.length > 0) : base;
}

function optionalChoice(values: readonly [string, ...string[]]) {
  return z.preprocess(
    (value) => (value === "" || value == null ? undefined : value),
    z.enum(values).optional(),
  );
}

export function enquirySchema(kind: EnquiryKind) {
  const base = {
    name: z.string().trim().min(1).max(120),
    email: z.string().trim().pipe(z.email().max(254)),
    phone: z.string().trim().max(40).optional(),
    message: z.string().trim().max(2000).optional(),
    // Hidden from people; anything in it means a bot filled the form in.
    website: z.string().max(0).optional(),
  };

  if (kind === "contact") {
    return z.object({
      ...base,
      topic: z.enum(CHOICES.topic),
      message: z.string().trim().min(1).max(2000),
    });
  }

  if (kind === "volunteer") {
    return z.object({
      ...base,
      organization: z.string().trim().max(160).optional(),
      role: z.string().trim().max(160).optional(),
      interests: group(CHOICES.volunteer, true),
      time: optionalChoice(CHOICES.time),
    });
  }

  return z.object({
    ...base,
    organization: z.string().trim().min(1).max(160),
    role: z.string().trim().max(160).optional(),
    interests: group(
      kind === "employer" ? CHOICES.employer : CHOICES.partner,
      true,
    ),
    roles: z.string().trim().max(2000).optional(),
  });
}

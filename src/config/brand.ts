/**
 * Every brand value the site renders, in one place.
 *
 * Build plan 4.4: the name, tagline and logo direction are not final. Swapping
 * to another option from the logo PDF means editing this file and
 * `src/styles/tokens.css`, nothing else.
 */

export const brand = {
  /** Full legal-facing name. */
  name: "Brightward Digital Foundation",
  /** Wordmark and conversational use. */
  shortName: "Brightward",
  /** Descriptor set below the wordmark, in spaced small caps. */
  descriptor: "Digital Foundation",
  tagline: "Talent is everywhere. Opportunity should be too.",

  /**
   * Final logo files come from the brand designer. Until they arrive the
   * wordmark is set in Manrope 800 as the brief directs, so there is no image
   * to miss. Minimum width 120px; below that use the "B" mark.
   */
  logo: {
    minWidthPx: 120,
    /** Set once real SVGs land in /public. */
    wordmarkSrc: null,
    markSrc: null,
  },

  /**
   * Nonprofit status gates several blocks of copy (tax-deductibility, EIN, the
   * donation platform). "applied" is the current, accurate state and the
   * content file gives the interim wording.
   */
  nonprofitStatus: "applied" as "planned" | "applied" | "approved",
  ein: null,
} as const;

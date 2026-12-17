import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // Cache Components is off on purpose: every public page here is statically
  // rendered at build time (build plan 4.1), so the `use cache` model would add
  // semantics we do not need and cannot easily reason about across next-intl.
  // Next writes an AGENTS.md into the repo root by default. This project does
  // not carry AI-tooling files, so the generator stays off.
  agentRules: false,
  cacheComponents: false,
  // Requires cacheComponents, which is off above.
  partialPrefetching: false,
  /**
   * The site used to have a page per program plus separate employers and
   * partners pages. Those are consolidated into three areas. The preview has
   * been shared, so the old addresses redirect rather than 404.
   */
  async redirects() {
    const toEducation = [
      "skills-training",
      "scholarships",
      "certifications",
      "digital-access",
      "community-classes",
    ];
    const toCareer = [
      "career-readiness",
      "work-based-learning",
      "apprenticeships",
      "job-connections",
    ];

    return [
      {
        source: "/programs",
        destination: "/education-access",
        permanent: true,
      },
      {
        source: "/employers",
        destination: "/workforce-partnerships",
        permanent: true,
      },
      {
        source: "/partners",
        destination: "/workforce-partnerships",
        permanent: true,
      },
      ...toEducation.map((slug) => ({
        source: `/programs/${slug}`,
        destination: "/education-access",
        permanent: true,
      })),
      ...toCareer.map((slug) => ({
        source: `/programs/${slug}`,
        destination: "/career-development",
        permanent: true,
      })),
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);

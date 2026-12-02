import { defineRouting } from "next-intl/routing";

/**
 * English only at launch. Spanish is planned (build plan section 1): Texas has
 * a large Spanish-speaking population, so the routing layer is in place from
 * day one and adding a locale is a content job, not a rebuild.
 *
 * `as-needed` keeps the default locale unprefixed, so `/` stays `/`.
 */
export const routing = defineRouting({
  locales: ["en"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});

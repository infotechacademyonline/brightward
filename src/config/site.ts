/**
 * Where the site lives.
 *
 * The domain is not bought yet: the build plan says to wait until the name is
 * final. Everything that needs an absolute URL (canonicals, the sitemap, Open
 * Graph) reads this, so switching to the real domain at launch is one
 * environment variable.
 */
const fallback = "http://localhost:3000";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? fallback).replace(
  /\/$/,
  "",
);

/** Routes that exist today. Extend as build-plan phase 4 adds pages. */
export const routes = [
  "/",
  "/get-help",
  "/education-access",
  "/career-development",
  "/workforce-partnerships",
  "/donate",
  "/get-involved",
  "/about",
  "/impact",
  "/stories",
  "/faq",
  "/contact",
] as const;

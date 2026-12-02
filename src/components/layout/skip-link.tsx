import { getTranslations } from "next-intl/server";

/**
 * First thing in the tab order on every page. Parked off the top of the
 * screen until focused, then it slides into the top left (brief 7.20).
 *
 * The explicit `h-11` matters: with only a min-height the box collapsed to
 * the line box, 17px tall, which fails WCAG 2.2's 24px target size. Playwright's
 * axe pass missed it because the element is off-screen until focused.
 */
export async function SkipLink() {
  const t = await getTranslations("a11y");

  return (
    <a
      href="#main"
      className="duration-fast absolute -top-20 left-4 z-50 inline-flex h-11 items-center rounded-pill bg-navy px-5 font-semibold text-on-navy no-underline transition-[top] focus:top-4 focus:text-on-navy focus:outline-2 focus:outline-offset-2 focus:outline-accent"
    >
      {t("skipToMain")}
    </a>
  );
}

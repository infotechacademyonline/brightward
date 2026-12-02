import { getTranslations } from "next-intl/server";
import { Wrap } from "@/components/ui/layout";
import { SectionLabel } from "@/components/ui/section-intro";
import { ButtonLink, ButtonRow } from "@/components/ui/button";
import { Horizon } from "@/components/sections/horizon-lazy";

/**
 * The home hero.
 *
 * It reaches up behind the floating header (the negative top margin) so the
 * horizon fills the whole viewport. The veil is two gradients that fade the
 * canvas out towards the text, which is what keeps the heading readable over
 * it in both themes rather than relying on a blanket overlay.
 *
 * Entirely server-rendered, and the entrance is CSS (see globals.css). An
 * earlier version staggered this with Motion, which left the heading at
 * opacity 0 in the HTML and delayed Largest Contentful Paint until hydration:
 * 3.9s on a throttled phone against a 2.5s budget. Nothing above the fold
 * should need JavaScript to become visible.
 */
export async function Hero() {
  const t = await getTranslations("home.hero");
  const tActions = await getTranslations("actions");

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate -mt-24 flex min-h-[min(100vh,940px)] items-end overflow-hidden pb-14 max-md:min-h-[88vh] md:pb-22"
    >
      <Horizon variant="hero" className="-z-10" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,var(--bg)_0%,color-mix(in_srgb,var(--bg)_70%,transparent)_35%,transparent_70%),linear-gradient(0deg,var(--bg)_0%,transparent_30%)]"
      />

      <Wrap>
        <div className="flex flex-col gap-8 pt-50">
          <div className="enter-1">
            <SectionLabel>{t("label")}</SectionLabel>
          </div>

          {/* Rise only: this is the LCP element, so it is never transparent. */}
          <h1
            id="hero-heading"
            className="max-w-[980px] enter-rise type-display"
          >
            {t("headingLead")}{" "}
            <span className="text-primary-strong">{t("headingEmphasis")}</span>
          </h1>

          <p className="max-w-[560px] measure enter-2 type-lead text-muted">
            {t("text")}
          </p>

          <div className="flex enter-3 flex-col gap-6">
            <ButtonRow>
              <ButtonLink href="/get-help" size="lg">
                {tActions("getHelp")}
              </ButtonLink>
              <ButtonLink href="/donate" variant="secondary" size="lg">
                {tActions("supportOurWork")}
              </ButtonLink>
            </ButtonRow>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="type-small text-muted">{t("note")}</p>
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-3 text-[13px] font-semibold tracking-[0.12em] text-muted uppercase max-md:hidden"
              >
                <span className="block h-11 w-px origin-top animate-[cue_2.2s_var(--ease-brand)_infinite] bg-[linear-gradient(var(--accent),transparent)]" />
                {t("scrollCue")}
              </span>
            </div>
          </div>
        </div>
      </Wrap>
    </section>
  );
}

import { getTranslations } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { SectionLabel } from "@/components/ui/section-intro";
import { LinkArrow } from "@/components/ui/card";
import { Reveal } from "@/components/motion/reveal";

/**
 * Impact.
 *
 * The content file is explicit: show the stat row only when real numbers
 * exist, otherwise show the honest "first results coming" line. There are no
 * numbers, so the stat row is not rendered at all rather than shown with
 * zeroes or invented figures.
 */
export async function ImpactTeaser() {
  const t = await getTranslations("home.impact");

  return (
    <Section aria-labelledby="impact-heading">
      <Wrap className="grid items-end gap-10 lg:grid-cols-[5fr_7fr] lg:gap-18">
        <Reveal className="flex flex-col gap-4">
          <SectionLabel>{t("label")}</SectionLabel>
          <h2 id="impact-heading" className="type-h2">
            {t("heading")}
          </h2>
          <p className="type-lead text-muted">{t("text")}</p>
          <LinkArrow href="/impact">{t("link")}</LinkArrow>
        </Reveal>

        <Reveal>
          <p className="font-head text-[clamp(26px,2.8vw,38px)] leading-tight font-bold tracking-[-0.02em]">
            {t("fallback")}
          </p>
        </Reveal>
      </Wrap>
    </Section>
  );
}

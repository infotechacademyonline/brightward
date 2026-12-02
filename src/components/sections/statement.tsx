import { getTranslations } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { SectionLabel } from "@/components/ui/section-intro";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";

/**
 * "Why we exist", set as one oversized statement with the argument in three
 * columns beneath it. The first clause is dimmed so the eye lands on the
 * second, and "is." carries the gold underline: gold as a shape, never as
 * text on a light background.
 */
export async function WhyWeExist() {
  const t = await getTranslations("home.why");
  const paragraphs = t.raw("paragraphs") as string[];

  return (
    <Section surface="alt" aria-labelledby="why-heading">
      <Wrap className="flex flex-col gap-16">
        <Reveal>
          <SectionLabel>{t("label")}</SectionLabel>
        </Reveal>

        <Reveal>
          <h2
            id="why-heading"
            className="font-head text-[clamp(40px,6vw,92px)] leading-none font-extrabold tracking-[-0.045em]"
          >
            <span className="text-muted opacity-70">{t("headingDim")}</span>
            <br />
            {t("headingLead")}{" "}
            <span className="highlight">{t("headingEmphasis")}</span>
          </h2>
        </Reveal>

        <Stagger className="grid gap-6 md:grid-cols-3">
          {paragraphs.map((paragraph) => (
            <StaggerItem key={paragraph}>
              <p className="type-lead">{paragraph}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Wrap>
    </Section>
  );
}

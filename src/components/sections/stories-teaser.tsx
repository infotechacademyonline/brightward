import { getTranslations } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { SectionLabel } from "@/components/ui/section-intro";
import { PlaceholderBlock } from "@/components/ui/placeholder-block";
import { Reveal } from "@/components/motion/reveal";

/**
 * Learner stories.
 *
 * The design fills this with four sample learners, photographs, names and
 * quotes, each badged "Sample". Shipping that would mean inventing
 * testimonials, which the content file and the brief both rule out, so the
 * section renders its placeholder state instead.
 *
 * The carousel controls are left out too: buttons that scroll nothing are a
 * worse answer than no buttons. The rail comes back with the first real
 * stories, and it is still on `/dev/design-system` so the layout can be
 * reviewed in the meantime.
 */
export async function StoriesTeaser() {
  const t = await getTranslations("home.stories");

  return (
    <Section surface="alt" aria-labelledby="stories-heading">
      <Wrap className="flex flex-col gap-8">
        <Reveal className="flex flex-col gap-4">
          <SectionLabel>{t("label")}</SectionLabel>
          <h2 id="stories-heading" className="type-h2">
            {t("heading")}
          </h2>
        </Reveal>

        <Reveal>
          <PlaceholderBlock className="max-w-[760px]">
            {t("placeholder")}
          </PlaceholderBlock>
        </Reveal>
      </Wrap>
    </Section>
  );
}

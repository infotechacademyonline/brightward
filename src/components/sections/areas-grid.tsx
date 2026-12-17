import { getTranslations } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { SectionLabel } from "@/components/ui/section-intro";
import { CardLink, IconTile, LinkArrow } from "@/components/ui/card";
import { Icon, isIconName } from "@/components/ui/icon";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";

type Area = { slug: string; icon: string; title: string; oneLine: string };

/**
 * The three areas, replacing a grid of nine program cards.
 *
 * Nine cards read as a course catalogue from an organization that has not run
 * a course yet. Three areas say what Brightward is for, and each one holds the
 * detail behind it.
 */
export async function AreasGrid() {
  const t = await getTranslations("home.offer");
  const tAreas = await getTranslations("areas");
  const tActions = await getTranslations("actions");
  const areas = tAreas.raw("items") as Area[];

  return (
    <Section aria-labelledby="areas-heading">
      <Wrap className="flex flex-col gap-12">
        <Reveal className="flex max-w-narrow flex-col gap-4">
          <SectionLabel>{t("label")}</SectionLabel>
          <h2 id="areas-heading" className="type-h2">
            {t("heading")}
          </h2>
          <p className="type-lead text-muted">{t("text")}</p>
        </Reveal>

        <Stagger className="grid gap-6 lg:grid-cols-3">
          {areas.map((area) => (
            <StaggerItem key={area.slug}>
              <CardLink href={`/${area.slug}`} className="h-full">
                <IconTile>
                  <Icon
                    name={isIconName(area.icon) ? area.icon : "GraduationCap"}
                    size={26}
                  />
                </IconTile>
                <h3 className="type-h3">{area.title}</h3>
                <p className="grow text-muted">{area.oneLine}</p>
                <LinkArrow>{tActions("learnMore")}</LinkArrow>
              </CardLink>
            </StaggerItem>
          ))}
        </Stagger>
      </Wrap>
    </Section>
  );
}

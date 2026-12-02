import { getTranslations } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { SectionLabel } from "@/components/ui/section-intro";
import { ButtonLink } from "@/components/ui/button";
import { CardLink, IconTile, LinkArrow } from "@/components/ui/card";
import { Icon, isIconName } from "@/components/ui/icon";
import { programs } from "@/config/nav";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { cn } from "@/lib/utils";

/**
 * All nine programs. The first is featured at double size on navy so the grid
 * is not nine identical cards in a row, which the brief calls out as a thing
 * to avoid.
 */
export async function ProgramGrid() {
  const t = await getTranslations("home.offer");
  const tPrograms = await getTranslations("programs");
  const tActions = await getTranslations("actions");

  return (
    <Section aria-labelledby="offer-heading">
      <Wrap className="flex flex-col gap-12">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-narrow flex-col gap-4">
            <SectionLabel>{t("label")}</SectionLabel>
            <h2 id="offer-heading" className="type-h2">
              {t("heading")}
            </h2>
            <p className="type-lead text-muted">{t("text")}</p>
          </div>
          <ButtonLink href="/programs" variant="secondary">
            {tActions("seeAllPrograms")}
          </ButtonLink>
        </Reveal>

        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program, index) => {
            const featured = index === 0;
            const icon = isIconName(program.icon)
              ? program.icon
              : "GraduationCap";

            return (
              <StaggerItem
                key={program.slug}
                className={cn(featured && "sm:col-span-2 lg:row-span-2")}
              >
                <CardLink
                  href={`/programs/${program.slug}`}
                  className={cn(
                    "h-full",
                    featured &&
                      "on-ink justify-end overflow-hidden border-transparent bg-navy p-11 text-on-navy hover:text-on-navy",
                  )}
                >
                  {featured && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 400 220"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute top-0 right-0 h-[62%] w-[75%]"
                    >
                      <path
                        d="M0 214 C 140 208, 200 140, 260 100 S 360 24, 400 12"
                        stroke="var(--accent)"
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  )}
                  <IconTile
                    className={
                      featured ? "bg-on-navy/8 text-accent" : undefined
                    }
                  >
                    <Icon name={icon} size={26} />
                  </IconTile>
                  <h3 className={featured ? "type-h2" : "type-h3"}>
                    {tPrograms(`${program.slug}.title`)}
                  </h3>
                  <p
                    className={cn(
                      "grow",
                      featured
                        ? "max-w-[420px] text-[19px] text-on-navy-muted"
                        : "text-base text-muted",
                    )}
                  >
                    {tPrograms(`${program.slug}.oneLine`)}
                  </p>
                  <LinkArrow>{tActions("readMore")}</LinkArrow>
                </CardLink>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Wrap>
    </Section>
  );
}

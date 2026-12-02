import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardLink, IconTile, LinkArrow } from "@/components/ui/card";
import { Icon, isIconName } from "@/components/ui/icon";
import { programs } from "@/config/nav";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("programsPage.meta");
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/programs" },
  };
}

export default async function ProgramsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("programsPage");
  const tPrograms = await getTranslations("programs");
  const tActions = await getTranslations("actions");

  return (
    <>
      <PageHero label={t("label")} heading={t("heading")} intro={t("text")} />

      <Section aria-label={t("heading")}>
        <Wrap className="flex flex-col gap-12">
          {/*
            Section 12 of the branding document: the site has to leave room for
            more than one education partner, and say so where a visitor is
            most likely to assume otherwise.
          */}
          <Reveal>
            <Card className="max-w-[760px] border-border-strong">
              <p className="type-lead">{t("neutrality")}</p>
            </Card>
          </Reveal>

          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <StaggerItem key={program.slug}>
                <CardLink href={`/programs/${program.slug}`} className="h-full">
                  <IconTile>
                    <Icon
                      name={
                        isIconName(program.icon)
                          ? program.icon
                          : "GraduationCap"
                      }
                      size={26}
                    />
                  </IconTile>
                  {/* h2, because each card is a sibling of the page heading. */}
                  <h2 className="type-h3">
                    {tPrograms(`${program.slug}.title`)}
                  </h2>
                  <p className="grow text-muted">
                    {tPrograms(`${program.slug}.oneLine`)}
                  </p>
                  <LinkArrow>{tActions("readMore")}</LinkArrow>
                </CardLink>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal className="on-ink relative isolate overflow-hidden rounded-[32px] bg-navy p-8 text-on-navy md:p-12">
            <svg
              aria-hidden="true"
              viewBox="0 0 560 180"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-0 right-0 h-44 w-[min(560px,60%)]"
            >
              <path
                d="M0 172 C 200 168, 280 110, 360 74 S 500 14, 560 6"
                stroke="var(--accent)"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <h2 className="type-h2">{t("notSure")}</h2>
              <ButtonLink href="/get-help" variant="light" size="lg">
                {tActions("getHelp")}
              </ButtonLink>
            </div>
          </Reveal>
        </Wrap>
      </Section>
    </>
  );
}

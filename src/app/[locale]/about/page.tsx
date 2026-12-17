import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { PageHero } from "@/components/sections/page-hero";
import { SectionLabel } from "@/components/ui/section-intro";
import { Card, IconTile } from "@/components/ui/card";
import { Icon, isIconName } from "@/components/ui/icon";
import { Placeholder } from "@/components/ui/placeholder";
import { PlaceholderBlock } from "@/components/ui/placeholder-block";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";

type Value = { icon: string; title: string; text: string };

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("about.meta");
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/about" },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("about");
  const values = t.raw("values.items") as Value[];
  const transparency = t.raw("transparency.items") as string[];

  return (
    <>
      <PageHero
        label={t("hero.label")}
        heading={t("hero.heading")}
        intro={t("hero.text")}
      />

      {/* Mission and vision, side by side and set large. */}
      <Section aria-label={t("mission.label")}>
        <Wrap className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {(["mission", "vision"] as const).map((key) => (
            <Reveal key={key} className="flex flex-col gap-5">
              <SectionLabel>{t(`${key}.label`)}</SectionLabel>
              <p className="font-head text-[clamp(24px,2.4vw,34px)] leading-tight font-bold tracking-[-0.02em]">
                {t(`${key}.text`)}
              </p>
            </Reveal>
          ))}
        </Wrap>
      </Section>

      <Section surface="alt" aria-labelledby="story-heading">
        <Wrap className="flex max-w-narrow flex-col gap-6">
          <Reveal>
            <h2 id="story-heading" className="type-h2">
              {t("story.heading")}
            </h2>
          </Reveal>
          <Reveal>
            <PlaceholderBlock>{t("story.placeholder")}</PlaceholderBlock>
          </Reveal>
        </Wrap>
      </Section>

      <Section aria-labelledby="values-heading">
        <Wrap className="flex flex-col gap-12">
          <Reveal className="flex max-w-narrow flex-col gap-4">
            <SectionLabel>{t("values.label")}</SectionLabel>
            <h2 id="values-heading" className="type-h2">
              {t("values.heading")}
            </h2>
            <p className="type-lead text-muted">{t("values.intro")}</p>
          </Reveal>

          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <StaggerItem
                key={value.title}
                /* Seven items into two or three columns leaves the last one
                   stranded on its own row, so it spans out and closes the
                   grid instead. */
                className={
                  index === values.length - 1
                    ? "sm:col-span-2 lg:col-span-3"
                    : undefined
                }
              >
                <Card className="flex h-full flex-col gap-3">
                  <IconTile>
                    <Icon
                      name={isIconName(value.icon) ? value.icon : "Target"}
                      size={26}
                    />
                  </IconTile>
                  <h3 className="type-h4">{value.title}</h3>
                  <p className="text-muted">{value.text}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Wrap>
      </Section>

      <Section surface="soft" aria-labelledby="where-heading">
        <Wrap className="flex max-w-narrow flex-col gap-4">
          <Reveal className="flex flex-col gap-4">
            <h2 id="where-heading" className="type-h2">
              {t("where.heading")}
            </h2>
            <p className="type-lead">{t("where.text")}</p>
          </Reveal>
        </Wrap>
      </Section>

      {/*
        The relationship with Infotech Academy, stated plainly and kept in a
        quiet box. The branding document is firm that this has to be
        transparent without Infotech becoming the subject of the site, so it
        sits low on the page, is worded as the document words it, and is not
        repeated anywhere else.
      */}
      <Section aria-labelledby="partners-heading">
        <Wrap>
          <Reveal>
            <Card className="flex max-w-[860px] flex-col gap-4 border-border-strong">
              <h2 id="partners-heading" className="type-h3">
                {t("partners.heading")}
              </h2>
              <p>{t("partners.statement")}</p>
              <p>
                {t("partners.separate")}{" "}
                <Placeholder>{t("partners.placeholder")}</Placeholder>
              </p>
            </Card>
          </Reveal>
        </Wrap>
      </Section>

      <Section surface="alt" aria-labelledby="team-heading">
        <Wrap className="flex flex-col gap-6">
          <Reveal>
            <h2 id="team-heading" className="type-h2">
              {t("team.heading")}
            </h2>
          </Reveal>
          <Reveal>
            <PlaceholderBlock className="max-w-narrow">
              {t("team.placeholder")}
            </PlaceholderBlock>
          </Reveal>
        </Wrap>
      </Section>

      <Section aria-labelledby="transparency-heading">
        <Wrap className="flex max-w-narrow flex-col gap-6">
          <Reveal>
            <h2 id="transparency-heading" className="type-h2">
              {t("transparency.heading")}
            </h2>
          </Reveal>
          {/*
            A list of documents that do not exist yet. Shown rather than
            hidden: funders look for exactly these, and naming what is missing
            is more honest than an empty section.
          */}
          <Reveal>
            <ul className="flex list-none flex-col gap-3">
              {transparency.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-2 flex-none rounded-pill bg-accent shadow-[0_0_0_4px_var(--gold-tint)]"
                  />
                  <Placeholder>{item}</Placeholder>
                </li>
              ))}
            </ul>
          </Reveal>
        </Wrap>
      </Section>
    </>
  );
}

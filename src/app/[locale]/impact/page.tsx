import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { PageHero } from "@/components/sections/page-hero";
import { CheckItem, ChecksList } from "@/components/ui/checks-list";
import { StatsPending } from "@/components/sections/stat-block";
import { Reveal } from "@/components/motion/reveal";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("impact.meta");
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/impact" },
  };
}

export default async function ImpactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("impact");
  const tracked = t.raw("track.items") as string[];

  return (
    <>
      <PageHero
        label={t("hero.label")}
        heading={t("hero.heading")}
        intro={t("hero.text")}
      />

      <Section aria-labelledby="track-heading">
        <Wrap className="flex max-w-narrow flex-col gap-6">
          <Reveal className="flex flex-col gap-6">
            <h2 id="track-heading" className="type-h2">
              {t("track.heading")}
            </h2>
            <ChecksList className="type-lead">
              {tracked.map((item) => (
                <CheckItem key={item}>{item}</CheckItem>
              ))}
            </ChecksList>
          </Reveal>
        </Wrap>
      </Section>

      {/*
        No numbers. The content file is explicit that none may be invented
        before the first group finishes, so the section states that outright
        rather than showing zeroes or an empty chart.
      */}
      <Section surface="alt" aria-labelledby="results-heading">
        <Wrap className="flex max-w-narrow flex-col gap-6">
          <h2 id="results-heading" className="type-h2">
            {t("results.heading")}
          </h2>
          <StatsPending>{t("results.text")}</StatsPending>
        </Wrap>
      </Section>

      <Section aria-labelledby="how-heading">
        <Wrap className="flex max-w-narrow flex-col gap-4">
          <Reveal className="flex flex-col gap-4">
            <h2 id="how-heading" className="type-h2">
              {t("how.heading")}
            </h2>
            <p className="type-lead">{t("how.text")}</p>
          </Reveal>
        </Wrap>
      </Section>
    </>
  );
}

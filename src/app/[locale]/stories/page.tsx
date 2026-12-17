import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { PageHero } from "@/components/sections/page-hero";
import { Card } from "@/components/ui/card";
import { ButtonLink, ButtonRow } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("stories.meta");
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/stories" },
  };
}

/**
 * Stories and news.
 *
 * Empty, and saying so. The filter tabs from the design are left out until
 * there is something to filter: controls that sort nothing are worse than no
 * controls. They come back with the content system, along with the post
 * template.
 */
export default async function StoriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("stories");
  const tActions = await getTranslations("actions");

  return (
    <>
      <PageHero
        label={t("hero.label")}
        heading={t("hero.heading")}
        intro={t("hero.text")}
      />

      <Section className="pt-0">
        <Wrap>
          <Reveal>
            <Card className="flex max-w-narrow flex-col gap-4 border-border-strong">
              <h2 className="type-h3">{t("empty.heading")}</h2>
              <p className="type-lead text-muted">{t("empty.text")}</p>
              <ButtonRow>
                <ButtonLink href="/programs" variant="secondary">
                  {tActions("seePrograms")}
                </ButtonLink>
              </ButtonRow>
            </Card>
          </Reveal>
        </Wrap>
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink, ButtonRow } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckItem, ChecksList } from "@/components/ui/checks-list";
import { Placeholder } from "@/components/ui/placeholder";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";

type Way = { title: string; text: string };

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("donate.meta");
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/donate" },
  };
}

/**
 * Donate.
 *
 * There is no donation widget, because the platforms that would provide one
 * require 501(c)(3) status and the Foundation's application is pending. The
 * build plan anticipates exactly this and says to launch the page as "coming
 * soon" rather than fake a payment flow, so the page says plainly where
 * things stand and gives people a way to reach someone meanwhile.
 *
 * The amounts are placeholders on purpose: tying a figure to an outcome is a
 * promise, and the content file says to use costs the Foundation can stand
 * behind.
 */
export default async function DonatePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("donate");
  const where = t.raw("where.items") as string[];
  const other = t.raw("other.items") as Way[];
  const trust = t.raw("trust.items") as string[];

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
            <Card className="flex max-w-[760px] flex-col gap-4 border-border-strong bg-soft">
              <h2 className="type-h3">{t("pending.heading")}</h2>
              <p className="type-lead">{t("pending.text")}</p>
              <ButtonRow>
                <ButtonLink href="/contact" size="lg">
                  {t("other.items.0.title")}
                </ButtonLink>
              </ButtonRow>
            </Card>
          </Reveal>
        </Wrap>
      </Section>

      <Section surface="alt" aria-labelledby="where-heading">
        <Wrap className="flex flex-col gap-8">
          <Reveal>
            <h2 id="where-heading" className="type-h2">
              {t("where.heading")}
            </h2>
          </Reveal>
          <Stagger className="grid gap-6 sm:grid-cols-2">
            {where.map((item) => (
              <StaggerItem key={item}>
                <Card className="flex h-full flex-col gap-2">
                  <Placeholder className="self-start">
                    {t("where.amountPlaceholder")}
                  </Placeholder>
                  <p className="type-lead">{item}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
          <p>
            <Placeholder>{t("where.note")}</Placeholder>
          </p>
        </Wrap>
      </Section>

      <Section aria-labelledby="monthly-heading">
        <Wrap className="flex max-w-narrow flex-col gap-4">
          <Reveal className="flex flex-col gap-4">
            <h2 id="monthly-heading" className="type-h2">
              {t("monthly.heading")}
            </h2>
            <p className="type-lead">{t("monthly.text")}</p>
          </Reveal>
        </Wrap>
      </Section>

      <Section surface="alt" aria-labelledby="other-heading">
        <Wrap className="flex flex-col gap-10">
          <Reveal>
            <h2 id="other-heading" className="type-h2">
              {t("other.heading")}
            </h2>
          </Reveal>
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {other.map((item) => (
              <StaggerItem key={item.title}>
                <Card className="flex h-full flex-col gap-2">
                  <h3 className="type-h4">{item.title}</h3>
                  <p className="text-muted">{item.text}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Wrap>
      </Section>

      <Section aria-labelledby="trust-heading">
        <Wrap className="flex max-w-narrow flex-col gap-6">
          <Reveal className="flex flex-col gap-6">
            <h2 id="trust-heading" className="type-h2">
              {t("trust.heading")}
            </h2>
            <ChecksList>
              {trust.map((item) => (
                <CheckItem key={item}>{item}</CheckItem>
              ))}
            </ChecksList>
          </Reveal>
        </Wrap>
      </Section>
    </>
  );
}

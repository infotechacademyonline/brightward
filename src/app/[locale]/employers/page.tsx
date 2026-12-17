import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink, ButtonRow } from "@/components/ui/button";
import { Card, IconTile } from "@/components/ui/card";
import { CheckItem, ChecksList } from "@/components/ui/checks-list";
import { Icon, isIconName } from "@/components/ui/icon";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";

type Way = { icon: string; title: string; text: string };

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("employers.meta");
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/employers" },
  };
}

export default async function EmployersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("employers");
  const ways = t.raw("ways.items") as Way[];
  const expect = t.raw("expect.items") as string[];

  return (
    <>
      <PageHero
        label={t("hero.label")}
        heading={t("hero.heading")}
        intro={t("hero.text")}
      >
        <ButtonRow>
          <ButtonLink href="/employers#enquire" size="lg">
            {t("hero.cta")}
          </ButtonLink>
        </ButtonRow>
      </PageHero>

      <Section aria-labelledby="ways-heading">
        <Wrap className="flex flex-col gap-12">
          <Reveal>
            <h2 id="ways-heading" className="type-h2">
              {t("ways.heading")}
            </h2>
          </Reveal>
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ways.map((way) => (
              <StaggerItem key={way.title}>
                <Card className="flex h-full flex-col gap-3">
                  <IconTile>
                    <Icon
                      name={isIconName(way.icon) ? way.icon : "Handshake"}
                      size={26}
                    />
                  </IconTile>
                  <h3 className="type-h4">{way.title}</h3>
                  <p className="text-muted">{way.text}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Wrap>
      </Section>

      <Section surface="alt" aria-labelledby="expect-heading">
        <Wrap className="flex max-w-narrow flex-col gap-6">
          <Reveal className="flex flex-col gap-6">
            <h2 id="expect-heading" className="type-h2">
              {t("expect.heading")}
            </h2>
            <ChecksList className="type-lead">
              {expect.map((item) => (
                <CheckItem key={item}>{item}</CheckItem>
              ))}
            </ChecksList>
          </Reveal>
        </Wrap>
      </Section>

      <Section id="enquire" surface="soft" aria-label={t("form.region")}>
        <Wrap className="flex max-w-[920px] flex-col gap-6">
          <h2 className="type-h2">{t("form.heading")}</h2>
          <EnquiryForm kind="employer" successMessage={t("form.success")} />
        </Wrap>
      </Section>
    </>
  );
}

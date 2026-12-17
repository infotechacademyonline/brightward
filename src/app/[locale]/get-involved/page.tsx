import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { PageHero } from "@/components/sections/page-hero";
import { Card, IconTile } from "@/components/ui/card";
import { Icon, isIconName } from "@/components/ui/icon";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";

type Way = { icon: string; title: string; text: string };

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("getInvolved.meta");
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/get-involved" },
  };
}

export default async function GetInvolvedPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("getInvolved");
  const ways = t.raw("ways.items") as Way[];

  return (
    <>
      <PageHero
        label={t("hero.label")}
        heading={t("hero.heading")}
        intro={t("hero.text")}
      />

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
                      name={isIconName(way.icon) ? way.icon : "Users"}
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

      <Section surface="soft" aria-label={t("form.region")}>
        <Wrap className="flex max-w-[920px] flex-col gap-6">
          <h2 className="type-h2">{t("form.heading")}</h2>
          <EnquiryForm kind="volunteer" successMessage={t("form.success")} />
        </Wrap>
      </Section>
    </>
  );
}

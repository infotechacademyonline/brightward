import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink, ButtonRow } from "@/components/ui/button";
import { Card, IconTile } from "@/components/ui/card";
import { Icon, isIconName } from "@/components/ui/icon";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { LogoWall } from "@/components/sections/logo-wall";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";

type Group = { icon: string; title: string; text: string };
type How = { title: string; text: string };

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("partners.meta");
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/partners" },
  };
}

export default async function PartnersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("partners");
  const who = t.raw("who.items") as Group[];
  const how = t.raw("how.items") as How[];

  return (
    <>
      <PageHero
        label={t("hero.label")}
        heading={t("hero.heading")}
        intro={t("hero.text")}
      >
        <ButtonRow>
          <ButtonLink href="/partners#enquire" size="lg">
            {t("hero.cta")}
          </ButtonLink>
        </ButtonRow>
      </PageHero>

      <Section aria-labelledby="who-heading">
        <Wrap className="flex flex-col gap-12">
          <Reveal>
            <h2 id="who-heading" className="type-h2">
              {t("who.heading")}
            </h2>
          </Reveal>
          {/* Two columns and larger text, as the design brief asks: these are
              organizations reading carefully, not scanning cards. */}
          <Stagger className="grid gap-8 lg:grid-cols-2">
            {who.map((group) => (
              <StaggerItem key={group.title}>
                <div className="flex h-full flex-col gap-3">
                  <IconTile>
                    <Icon
                      name={isIconName(group.icon) ? group.icon : "Handshake"}
                      size={26}
                    />
                  </IconTile>
                  <h3 className="type-h3">{group.title}</h3>
                  <p className="type-lead text-muted">{group.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Wrap>
      </Section>

      <Section surface="alt" aria-labelledby="how-heading">
        <Wrap className="flex flex-col gap-10">
          <Reveal>
            <h2 id="how-heading" className="type-h2">
              {t("how.heading")}
            </h2>
          </Reveal>
          <Stagger className="grid gap-6 sm:grid-cols-2">
            {how.map((item) => (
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

      {/* Provider neutrality, stated where partners will look for it. */}
      <Section aria-labelledby="note-heading">
        <Wrap>
          <Reveal>
            <Card className="flex max-w-[860px] flex-col gap-3 border-border-strong">
              <h2 id="note-heading" className="type-h3">
                {t("note.heading")}
              </h2>
              <p>{t("note.text")}</p>
            </Card>
          </Reveal>
        </Wrap>
      </Section>

      <Section id="enquire" surface="soft" aria-label={t("form.region")}>
        <Wrap className="flex max-w-[920px] flex-col gap-6">
          <h2 className="type-h2">{t("form.heading")}</h2>
          <EnquiryForm kind="partner" successMessage={t("form.success")} />
        </Wrap>
      </Section>

      <Section aria-labelledby="logos-heading">
        <Wrap className="flex flex-col gap-6">
          <h2 id="logos-heading" className="type-h2">
            {t("logos.heading")}
          </h2>
          {/* Renders its placeholder until at least four partners have agreed
              in writing to be listed. */}
          <LogoWall
            partners={[]}
            emptyNote={t("logos.placeholder")}
            className="max-w-narrow"
          />
        </Wrap>
      </Section>
    </>
  );
}

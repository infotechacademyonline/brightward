import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { PageHero } from "@/components/sections/page-hero";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { ButtonLink, ButtonRow } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

type Group = { heading: string; items: { q: string; a: string }[] };

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("faq.meta");
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/faq" },
  };
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("faq");
  const groups = t.raw("groups") as Group[];

  return (
    <>
      <PageHero label={t("hero.label")} heading={t("hero.heading")} />

      {groups.map((group, index) => (
        <Section
          key={group.heading}
          surface={index % 2 === 1 ? "alt" : "page"}
          className={index === 0 ? "pt-0" : undefined}
          aria-labelledby={`faq-group-${index}`}
        >
          <Wrap className="flex flex-col gap-8">
            <Reveal>
              <h2 id={`faq-group-${index}`} className="type-h2">
                {group.heading}
              </h2>
            </Reveal>
            {/* Each group is its own accordion, so opening a donor question
                does not close one someone was reading above. */}
            <Accordion className="max-w-[860px]">
              {group.items.map((item) => (
                <AccordionItem key={item.q} value={item.q} question={item.q}>
                  <p>{item.a}</p>
                </AccordionItem>
              ))}
            </Accordion>
          </Wrap>
        </Section>
      ))}

      <Section aria-label={t("contactPrompt.text")}>
        <Wrap className="flex flex-wrap items-center justify-between gap-6 rounded-[32px] bg-soft p-8 md:p-12">
          <p className="type-h3">{t("contactPrompt.text")}</p>
          <ButtonRow>
            <ButtonLink href="/contact" size="lg">
              {t("contactPrompt.cta")}
            </ButtonLink>
          </ButtonRow>
        </Wrap>
      </Section>
    </>
  );
}

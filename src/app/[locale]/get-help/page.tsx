import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink, ButtonRow } from "@/components/ui/button";
import { Card, IconTile, LinkArrow } from "@/components/ui/card";
import { CheckItem, ChecksList } from "@/components/ui/checks-list";
import { Icon, isIconName } from "@/components/ui/icon";
import { Placeholder } from "@/components/ui/placeholder";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { InterestForm } from "@/components/forms/interest-form";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";

type FitItem = { text: string; placeholder?: string };
type StepItem = {
  title: string;
  text: string;
  placeholder?: string;
  textAfter?: string;
};
type HelpItem = { icon: string; title: string; text: string };
type FaqItem = { q: string; a: string; placeholder?: string };

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("getHelp.meta");
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/get-help" },
  };
}

export default async function GetStartedPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("getHelp");
  const fit = t.raw("fit.items") as FitItem[];
  const steps = t.raw("next.steps") as StepItem[];
  const help = t.raw("help.items") as HelpItem[];
  const faqs = t.raw("faq.items") as FaqItem[];

  return (
    <>
      <PageHero
        label={t("hero.label")}
        heading={t("hero.heading")}
        intro={t("hero.text")}
      >
        <ButtonRow>
          {/* An in-page jump, so a plain anchor rather than the router. */}
          <ButtonLink href="/get-help#apply" size="lg">
            {t("hero.cta")}
          </ButtonLink>
        </ButtonRow>
      </PageHero>

      <Section aria-labelledby="fit-heading">
        <Wrap className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal className="flex flex-col gap-6">
            <h2 id="fit-heading" className="type-h2">
              {t("fit.heading")}
            </h2>
            <ChecksList className="type-lead">
              {fit.map((item) => (
                <CheckItem key={item.text}>
                  {item.text}
                  {item.placeholder && (
                    <>
                      {" "}
                      <Placeholder>{item.placeholder}</Placeholder>
                    </>
                  )}
                </CheckItem>
              ))}
            </ChecksList>
          </Reveal>

          <Reveal>
            <Card className="rounded-[32px] bg-surface p-8 md:p-14">
              <p className="type-lead">{t("fit.note")}</p>
            </Card>
          </Reveal>
        </Wrap>
      </Section>

      <Section surface="alt" aria-labelledby="next-heading">
        <Wrap className="flex flex-col gap-12">
          <Reveal>
            <h2 id="next-heading" className="type-h2">
              {t("next.heading")}
            </h2>
          </Reveal>
          <Stagger className="grid list-none gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <StaggerItem key={step.title}>
                <div className="flex h-full flex-col gap-2.5 rounded-panel border border-border bg-card p-7">
                  <span
                    aria-hidden="true"
                    /*
                      Gold on the light page is about 1.75:1 and fails even
                      the 3:1 bar for large text, so ink here and gold only
                      where the background is dark.
                    */
                    className="mb-2 font-head text-[44px] leading-none font-extrabold tracking-[-0.04em] text-ink dark:text-accent"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="type-h4">{step.title}</h3>
                  <p className="text-muted">
                    {step.text}
                    {step.placeholder && (
                      <>
                        {" "}
                        <Placeholder>{step.placeholder}</Placeholder>{" "}
                        {step.textAfter}
                      </>
                    )}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Wrap>
      </Section>

      <Section aria-labelledby="help-heading">
        <Wrap className="flex flex-col gap-12">
          <Reveal>
            <h2 id="help-heading" className="type-h2">
              {t("help.heading")}
            </h2>
          </Reveal>
          <Stagger className="grid [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))] gap-6">
            {help.map((item) => (
              <StaggerItem key={item.title}>
                <Card className="flex h-full flex-col gap-3">
                  <IconTile>
                    <Icon
                      name={isIconName(item.icon) ? item.icon : "GraduationCap"}
                    />
                  </IconTile>
                  <h3 className="type-h4">{item.title}</h3>
                  <p className="text-base text-muted">{item.text}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Wrap>
      </Section>

      {/* Named in its own right: a landmark should not borrow a button's label. */}
      <Section id="apply" surface="soft" aria-label={t("formRegion")}>
        <Wrap className="max-w-[920px]">
          <InterestForm />
        </Wrap>
      </Section>

      <Section aria-labelledby="faq-heading">
        <Wrap className="grid items-start gap-10 lg:grid-cols-[5fr_7fr] lg:gap-18">
          <Reveal className="flex flex-col gap-4">
            <h2 id="faq-heading" className="type-h2">
              {t("faq.heading")}
            </h2>
            <LinkArrow href="/faq">{t("faq.link")}</LinkArrow>
          </Reveal>
          <Accordion>
            {faqs.map((item) => (
              <AccordionItem key={item.q} value={item.q} question={item.q}>
                <p>
                  {item.a}
                  {item.placeholder && (
                    <>
                      {" "}
                      <Placeholder>{item.placeholder}</Placeholder>
                    </>
                  )}
                </p>
              </AccordionItem>
            ))}
          </Accordion>
        </Wrap>
      </Section>
    </>
  );
}

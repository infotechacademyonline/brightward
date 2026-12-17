import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink, ButtonRow } from "@/components/ui/button";
import { Card, IconTile, LinkArrow } from "@/components/ui/card";
import { Icon, isIconName } from "@/components/ui/icon";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";
import { areaSlugs, serviceIcons, type ServiceSlug } from "@/config/nav";

type Area = {
  slug: string;
  icon: string;
  title: string;
  oneLine: string;
  meta: string;
  what: string;
  who: string;
  services: ServiceSlug[];
};

/**
 * One template, three areas.
 *
 * This replaces nine program pages. The services are sections within an area
 * rather than routes of their own, and none of them is described as running:
 * the Foundation's 501(c)(3) is pending, no group has finished, and no partner
 * has agreed to be named. Each list sits under a heading that says these are
 * being built, so a funder reading the page is not misled about what exists.
 */
async function findArea(slug: string): Promise<Area | null> {
  const t = await getTranslations("areas");
  const areas = t.raw("items") as Area[];
  return areas.find((area) => area.slug === slug) ?? null;
}

/** Shared by the three area routes, which each pass their own slug. */
export async function areaMetadata(slug: string): Promise<Metadata> {
  const area = await findArea(slug);
  if (!area) return {};

  return {
    title: area.title,
    description: area.meta,
    alternates: { canonical: `/${slug}` },
  };
}

export async function AreaPage({
  locale,
  slug,
}: {
  locale: string;
  slug: string;
}) {
  setRequestLocale(locale);

  const area = await findArea(slug);
  if (!area) notFound();

  const t = await getTranslations("areas");
  const tServices = await getTranslations("programs");
  const tActions = await getTranslations("actions");
  const tPartners = await getTranslations("partners");

  const isPartnerships = slug === "workforce-partnerships";

  return (
    <>
      <PageHero
        label={t("label")}
        heading={area.title}
        intro={area.oneLine}
        icon={
          <IconTile className="size-16 bg-card">
            <Icon
              name={isIconName(area.icon) ? area.icon : "GraduationCap"}
              size={30}
            />
          </IconTile>
        }
      />

      <Section className="pt-0">
        <Wrap className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="flex flex-col gap-3">
            <h2 className="type-h3">What this covers</h2>
            <p className="type-lead">{area.what}</p>
          </Reveal>
          <Reveal className="flex flex-col gap-3">
            <h2 className="type-h3">Who it is for</h2>
            <p className="type-lead">{area.who}</p>
          </Reveal>
        </Wrap>
      </Section>

      {area.services.length > 0 && (
        <Section surface="alt" aria-labelledby="services-heading">
          <Wrap className="flex flex-col gap-10">
            <Reveal className="flex max-w-narrow flex-col gap-4">
              <h2 id="services-heading" className="type-h2">
                {t("statusHeading")}
              </h2>
              {/* Says plainly that none of this is open yet. */}
              <p className="type-lead text-muted">{t("notYet")}</p>
            </Reveal>

            <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {area.services.map((service) => (
                <StaggerItem key={service}>
                  <Card className="flex h-full flex-col gap-3">
                    <IconTile>
                      <Icon
                        name={
                          isIconName(serviceIcons[service])
                            ? serviceIcons[service]
                            : "GraduationCap"
                        }
                        size={26}
                      />
                    </IconTile>
                    <h3 className="type-h4">{tServices(`${service}.title`)}</h3>
                    <p className="text-muted">
                      {tServices(`${service}.oneLine`)}
                    </p>
                  </Card>
                </StaggerItem>
              ))}
            </Stagger>
          </Wrap>
        </Section>
      )}

      {/* Workforce Partnerships carries the provider-neutrality note and the
          enquiry form that used to live on the employers and partners pages. */}
      {isPartnerships && (
        <>
          <Section aria-labelledby="neutrality-heading">
            <Wrap>
              <Reveal>
                <Card className="flex max-w-[860px] flex-col gap-3 border-border-strong">
                  <h2 id="neutrality-heading" className="type-h3">
                    {tPartners("note.heading")}
                  </h2>
                  <p>{tPartners("note.text")}</p>
                </Card>
              </Reveal>
            </Wrap>
          </Section>

          <Section
            id="enquire"
            surface="soft"
            aria-label={tPartners("form.region")}
          >
            <Wrap className="flex max-w-[920px] flex-col gap-6">
              <h2 className="type-h2">{tPartners("form.heading")}</h2>
              <EnquiryForm
                kind="partner"
                successMessage={tPartners("form.success")}
              />
            </Wrap>
          </Section>
        </>
      )}

      {!isPartnerships && (
        <Section>
          <Wrap>
            <Reveal className="flex flex-wrap items-center justify-between gap-6 rounded-[32px] bg-soft p-8 md:p-12">
              <p className="max-w-[520px] type-h3">{area.oneLine}</p>
              <ButtonRow>
                <ButtonLink href="/get-help" size="lg">
                  {tActions("getHelp")}
                </ButtonLink>
              </ButtonRow>
            </Reveal>
          </Wrap>
        </Section>
      )}

      <Section space="tight">
        <Wrap className="flex flex-wrap gap-6">
          {areaSlugs
            .filter((other) => other !== slug)
            .map((other) => (
              <LinkArrow key={other} href={`/${other}`}>
                {other === "education-access"
                  ? "Education Access"
                  : other === "career-development"
                    ? "Career Development"
                    : "Workforce Partnerships"}
              </LinkArrow>
            ))}
        </Wrap>
      </Section>
    </>
  );
}

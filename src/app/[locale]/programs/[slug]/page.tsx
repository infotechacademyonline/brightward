import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { PageHero } from "@/components/sections/page-hero";
import { ButtonLink, ButtonRow } from "@/components/ui/button";
import { Card, IconTile, LinkArrow } from "@/components/ui/card";
import { CheckItem, ChecksList } from "@/components/ui/checks-list";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Chip } from "@/components/ui/chip";
import { Icon, isIconName } from "@/components/ui/icon";
import { Placeholder } from "@/components/ui/placeholder";
import { SectionLabel } from "@/components/ui/section-intro";
import { Link } from "@/i18n/navigation";
import { programs, type ProgramSlug } from "@/config/nav";
import { routing } from "@/i18n/routing";
import { Reveal } from "@/components/motion/reveal";
import { siteUrl } from "@/config/site";
import { cn } from "@/lib/utils";

type GetItem = { text: string; placeholder?: string };

/** One program's entry in the message catalogue. */
type ProgramDetail = {
  title: string;
  oneLine: string;
  seo: string;
  what: string;
  who: string;
  get: GetItem[];
  cta: string;
  note?: string;
  notePlaceholder?: string;
  extraLabel?: string;
  extraPlaceholder?: string;
  eventsPlaceholder?: string;
};

/**
 * One template, nine routes.
 *
 * The approved design switches program client-side out of sessionStorage,
 * which gives nine programs a single URL. These are real routes instead: the
 * content file gives each one its own address and SEO description, each needs
 * to be shareable and indexable, and build-plan section 8 asks for breadcrumb
 * structured data per program.
 */
/**
 * The nine programs are the complete set, so an unknown slug is a 404 from the
 * router rather than a page that renders and then throws.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    programs.map((program) => ({ locale, slug: program.slug })),
  );
}

function isProgramSlug(value: string): value is ProgramSlug {
  return programs.some((program) => program.slug === value);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!isProgramSlug(slug)) return {};

  const t = await getTranslations("programs");
  return {
    title: t(`${slug}.title`),
    description: t(`${slug}.seo`),
    alternates: { canonical: `/programs/${slug}` },
  };
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (!isProgramSlug(slug)) notFound();

  const t = await getTranslations("programs");
  const tPage = await getTranslations("programsPage");
  const tActions = await getTranslations("actions");
  const tNav = await getTranslations("nav");

  const program = programs.find((item) => item.slug === slug)!;

  /*
    Read the whole entry once rather than probing key by key. next-intl logs a
    MISSING_MESSAGE error for a key that is not there instead of throwing, so a
    try/catch around t() never catches anything: it just reports an optional
    field as an error, hundreds of times per render.
  */
  const detail = t.raw(slug) as ProgramDetail;
  const { get, cta } = detail;

  const ctaButtons =
    cta === "checkQualify"
      ? [
          {
            href: "/get-help",
            label: tPage("ctas.checkQualify"),
            variant: "primary" as const,
          },
        ]
      : cta === "getStartedAndEmployers"
        ? [
            {
              href: "/get-help",
              label: tPage("ctas.getHelp"),
              variant: "primary" as const,
            },
            {
              href: "/employers",
              label: tPage("ctas.forEmployers"),
              variant: "secondary" as const,
            },
          ]
        : cta === "communityClasses"
          ? [
              {
                href: "/stories",
                label: tPage("ctas.seeEvents"),
                variant: "primary" as const,
              },
              {
                href: "/partners",
                label: tPage("ctas.hostWorkshop"),
                variant: "secondary" as const,
              },
            ]
          : [
              {
                href: "/get-help",
                label: tPage("ctas.getHelp"),
                variant: "primary" as const,
              },
            ];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: tNav("programs"),
        item: `${siteUrl}/programs`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: t(`${slug}.title`),
        item: `${siteUrl}/programs/${slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <PageHero
        heading={detail.title}
        intro={detail.oneLine}
        icon={
          <IconTile className="size-16 bg-card">
            <Icon
              name={isIconName(program.icon) ? program.icon : "GraduationCap"}
              size={30}
            />
          </IconTile>
        }
        above={
          <Breadcrumbs
            items={[
              { href: "/", name: "Home" },
              { href: "/programs", name: tNav("programs") },
              { name: t(`${slug}.title`) },
            ]}
          />
        }
      />

      <Section>
        <Wrap className="flex flex-wrap items-start gap-10 lg:gap-16">
          <div className="flex min-w-0 flex-[1_1_28rem] flex-col gap-12">
            <section className="flex flex-col gap-3">
              <h2 className="font-head text-[28px] font-extrabold tracking-[-0.02em]">
                {tPage("sections.what")}
              </h2>
              <p className="type-lead">{detail.what}</p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="font-head text-[28px] font-extrabold tracking-[-0.02em]">
                {tPage("sections.who")}
              </h2>
              <p className="type-lead">{detail.who}</p>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="font-head text-[28px] font-extrabold tracking-[-0.02em]">
                {tPage("sections.get")}
              </h2>
              <ChecksList className="type-lead">
                {get.map((item) => (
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
            </section>

            {/* The certification list the Foundation supports is not settled. */}
            {detail.extraLabel && detail.extraPlaceholder && (
              <Card className="flex flex-col gap-2 bg-surface">
                <strong>{detail.extraLabel}</strong>
                <ul className="mt-1 flex list-none flex-wrap gap-3">
                  <Chip>
                    <Placeholder>{detail.extraPlaceholder}</Placeholder>
                  </Chip>
                </ul>
              </Card>
            )}

            {detail.note && (
              <Card className="flex flex-col gap-2">
                <p>
                  <strong>Note:</strong> {detail.note}{" "}
                  {detail.notePlaceholder && (
                    <Placeholder>{detail.notePlaceholder}</Placeholder>
                  )}
                </p>
              </Card>
            )}

            <Reveal className="rounded-[32px] bg-soft p-8 md:p-10">
              <div className="flex flex-wrap items-center justify-between gap-6">
                <p className="max-w-[520px] type-h3">{detail.oneLine}</p>
                <ButtonRow>
                  {ctaButtons.map((button) => (
                    <ButtonLink
                      key={button.href}
                      href={button.href}
                      variant={button.variant}
                      size="lg"
                    >
                      {button.label}
                    </ButtonLink>
                  ))}
                </ButtonRow>
              </div>
              {detail.eventsPlaceholder && (
                <p className="mt-4">
                  <Placeholder>{detail.eventsPlaceholder}</Placeholder>
                </p>
              )}
            </Reveal>

            <LinkArrow href="/programs" className="[&>span]:rotate-180">
              {tActions("backToPrograms")}
            </LinkArrow>
          </div>

          <aside
            aria-labelledby="other-programs"
            className="flex-[1_1_16rem] lg:max-w-xs"
          >
            <Card className="flex flex-col gap-3 lg:sticky lg:top-26">
              <h2 id="other-programs">
                <SectionLabel>{tPage("otherPrograms")}</SectionLabel>
              </h2>
              <ul className="flex list-none flex-col gap-0.5">
                {programs.map((other) => {
                  const current = other.slug === slug;
                  return (
                    <li key={other.slug}>
                      <Link
                        href={`/programs/${other.slug}`}
                        aria-current={current ? "page" : undefined}
                        className={cn(
                          "flex min-h-[46px] items-center gap-2.5 rounded-xl px-3 py-2",
                          "duration-fast text-base text-ink no-underline transition-colors hover:bg-surface",
                          current && "bg-surface font-semibold",
                        )}
                      >
                        <span className="flex text-primary">
                          <Icon
                            name={
                              isIconName(other.icon)
                                ? other.icon
                                : "GraduationCap"
                            }
                            size={20}
                          />
                        </span>
                        {t(`${other.slug}.title`)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Card>
          </aside>
        </Wrap>
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { PageHero } from "@/components/sections/page-hero";
import { Placeholder } from "@/components/ui/placeholder";
import { PlaceholderBlock } from "@/components/ui/placeholder-block";
import { routing } from "@/i18n/routing";

/**
 * The four footer policy pages, from one template.
 *
 * Two of them carry real draft text. Privacy and terms do not exist yet and
 * must be written or checked by a lawyer, so those render the content file's
 * instruction about what the document has to cover rather than a plausible
 * imitation of a policy. A wrong privacy policy is worse than a missing one.
 */
const SLUGS = [
  "privacy",
  "terms",
  "accessibility",
  "nondiscrimination",
] as const;
type LegalSlug = (typeof SLUGS)[number];

/** These four and no others. An unknown slug is a 404 from the router. */
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    SLUGS.map((slug) => ({ locale, slug })),
  );
}

function isLegalSlug(value: string): value is LegalSlug {
  return (SLUGS as readonly string[]).includes(value);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!isLegalSlug(slug)) return {};

  const t = await getTranslations("legal");
  return {
    title: t(`${slug}.title`),
    alternates: { canonical: `/${slug}` },
    // Nothing here is a landing page; keep them out of search results.
    robots: { index: false, follow: true },
  };
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (!isLegalSlug(slug)) notFound();

  const t = await getTranslations("legal");
  const entry = t.raw(slug) as {
    heading: string;
    body?: string[];
    placeholder?: string;
    note?: string;
    reviewedLabel?: string;
  };

  return (
    <>
      <PageHero heading={entry.heading} />

      <Section className="pt-0">
        <Wrap className="flex max-w-narrow flex-col gap-6">
          {entry.body?.map((paragraph) => (
            <p key={paragraph} className="type-lead">
              {paragraph}
            </p>
          ))}

          {/* Accessibility and nondiscrimination differ: one needs a review
              date, the other needs counsel to confirm the wording. */}
          {entry.placeholder &&
            (entry.body ? (
              <p>
                <Placeholder>{entry.placeholder}</Placeholder>
              </p>
            ) : (
              <PlaceholderBlock>{entry.placeholder}</PlaceholderBlock>
            ))}

          {entry.note && <p className="type-small text-muted">{entry.note}</p>}

          {entry.reviewedLabel && (
            <p className="type-small text-muted">
              {entry.reviewedLabel}:{" "}
              <Placeholder>[[DATE: last reviewed]]</Placeholder>
            </p>
          )}
        </Wrap>
      </Section>
    </>
  );
}

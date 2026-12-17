import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { PageHero } from "@/components/sections/page-hero";
import { EnquiryForm } from "@/components/forms/enquiry-form";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("contact.meta");
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/contact" },
  };
}

/**
 * Contact.
 *
 * The design puts contact details in a column beside the form. There are no
 * details yet: no address, no phone, no Foundation email. Rather than show
 * labelled blanks, the page is the form alone, and the details column comes
 * back when the Foundation has something true to put in it.
 */
export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("contact");

  return (
    <>
      <PageHero
        label={t("hero.label")}
        heading={t("hero.heading")}
        intro={t("hero.text")}
      />

      <Section className="pt-0" aria-label={t("form.region")}>
        <Wrap className="flex max-w-[820px] flex-col gap-6">
          <EnquiryForm kind="contact" successMessage={t("form.success")} />
          <p className="type-small text-muted">{t("accessibility")}</p>
        </Wrap>
      </Section>
    </>
  );
}

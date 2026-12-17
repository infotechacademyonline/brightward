import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { brand } from "@/config/brand";
import { siteUrl } from "@/config/site";
import { OrganizationSchema } from "@/components/seo/organization-schema";
import { MotionProvider } from "@/components/motion/motion-provider";
import { ThemeScript } from "@/components/layout/theme-script";
import { SkipLink } from "@/components/layout/skip-link";
import { SiteHeader } from "@/components/layout/site-header";
import { Footer } from "@/components/layout/footer";
import "../globals.css";

/**
 * Self-hosted and preloaded by next/font, which also means no layout shift
 * from a late webfont. Only the weights the brief actually uses are requested.
 */
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("home.meta");

  return {
    metadataBase: new URL(siteUrl),
    title: { default: t("title"), template: `%s | ${brand.name}` },
    description: t("description"),
    applicationName: brand.name,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      siteName: brand.name,
      title: t("title"),
      description: t("description"),
      url: "/",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  // Required for the page below to render statically rather than per request.
  setRequestLocale(locale);

  const messages = await getMessages();

  /**
   * Only the namespaces client components read. Passing none of these means
   * next-intl serialises the whole catalogue into the HTML, most of which only
   * the server ever renders.
   *
   * Keep this in step with the client components, listed beside each entry. A
   * missing namespace is not a quiet degradation: next-intl throws and the
   * component disappears from the page.
   */
  const section = (name: string, key: string) =>
    (messages[name] as Record<string, unknown> | undefined)?.[key];

  const clientMessages = {
    a11y: messages.a11y, // SiteHeader, ThemeToggle, BrandMark
    nav: messages.nav, // SiteHeader
    programs: messages.programs, // SiteHeader
    actions: messages.actions, // SiteHeader, StickyStory
    forms: messages.forms, // NewsletterForm, InterestForm
    interestForm: messages.interestForm, // InterestForm
    enquiry: messages.enquiry, // EnquiryForm, on four pages
    placeholder: messages.placeholder, // Placeholder inside client forms
    home: { path: section("home", "path") }, // StickyStory
    footer: { newsletter: section("footer", "newsletter") }, // NewsletterForm
  };

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      {/*
        suppressHydrationWarning on body as well as html: extensions such as
        Grammarly add attributes to it before React hydrates.
      */}
      <body
        className={`${manrope.variable} ${inter.variable}`}
        suppressHydrationWarning
      >
        <OrganizationSchema />
        {/*
          Only the namespaces client components actually read. Passing none of
          these means next-intl serialises the whole message catalogue into the
          HTML and hands it to the client, most of which only the server ever
          renders.
        */}
        <NextIntlClientProvider messages={clientMessages}>
          <MotionProvider>
            <div className="flex min-h-screen flex-col overflow-x-clip">
              <SkipLink />
              <SiteHeader />
              <main id="main" className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

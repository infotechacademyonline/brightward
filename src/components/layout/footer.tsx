import { getTranslations } from "next-intl/server";
import { brand } from "@/config/brand";
import { footerNav } from "@/config/nav";
import { Link } from "@/i18n/navigation";
import { Wrap } from "@/components/ui/layout";
import { BrandMark } from "@/components/layout/brand-mark";
import { NewsletterForm } from "@/components/layout/newsletter-form";

/** Shared link styling: 40px rows, gold on hover with a small nudge right. */
const navLink =
  "flex min-h-10 items-center text-base text-on-navy no-underline transition-[color,transform] duration-fast hover:translate-x-[3px] hover:text-accent";

const columnHeading =
  "mb-2.5 font-body text-[13px] font-semibold tracking-[0.12em] text-accent uppercase";

export async function Footer() {
  const t = await getTranslations("footer");
  const tNav = await getTranslations("a11y");

  return (
    <footer className="on-ink relative overflow-hidden bg-navy text-on-navy">
      <Wrap className="relative flex flex-col gap-10 pt-18 pb-10 md:gap-16 md:pt-28">
        {/* Four columns. The brand column spans the full width on phones. */}
        <div className="grid gap-8 min-[480px]:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] md:gap-12 max-md:[&>*:first-child]:col-span-full">
          <div className="flex flex-col gap-4">
            <BrandMark
              label={tNav("homeLink")}
              className="text-on-navy hover:text-on-navy [&>span:last-child]:text-accent"
            />
            <p className="font-head text-lg leading-snug font-bold">
              {brand.tagline}
            </p>
            <p className="text-base text-on-navy-muted">{t("blurb")}</p>
          </div>

          <nav aria-labelledby="footer-for-you">
            <h2 id="footer-for-you" className={columnHeading}>
              {t("forYou.heading")}
            </h2>
            {footerNav.forYou.map((item) => (
              <Link key={item.id} href={item.href} className={navLink}>
                {t(`forYou.${item.id}`)}
              </Link>
            ))}
          </nav>

          <nav aria-labelledby="footer-learn-more">
            <h2 id="footer-learn-more" className={columnHeading}>
              {t("learnMore.heading")}
            </h2>
            {footerNav.learnMore.map((item) => (
              <Link key={item.id} href={item.href} className={navLink}>
                {t(`learnMore.${item.id}`)}
              </Link>
            ))}
          </nav>

          {/*
            Contact details are all placeholders until the Foundation has its
            own domain, number and address. They are deliberately rendered as
            the content file's `[[ADD: …]]` strings rather than invented, and
            copy-lint strict blocks a production launch while any remain.
          */}
          <div className="flex flex-col gap-3">
            <h2 className={columnHeading}>{t("contact.heading")}</h2>
            {(["email", "phone", "address", "social"] as const).map((key) => (
              <div key={key} className="flex flex-col gap-0.5">
                <span className="type-small text-on-navy-muted">
                  {t(`contact.${key}Label`)}
                </span>
                <span className="text-base">{t(`contact.${key}`)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="grid items-center gap-5 rounded-[32px] border border-on-navy/12 bg-on-navy/5 p-6 md:grid-cols-2 md:gap-12 md:p-11">
          <div className="flex flex-col gap-2">
            <h2 className="font-head text-[28px] font-extrabold tracking-[-0.02em] text-on-navy">
              {t("newsletter.heading")}
            </h2>
            <p className="text-on-navy-muted">{t("newsletter.text")}</p>
          </div>
          <NewsletterForm />
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3.5 border-t border-on-navy/14 pt-7 type-small text-on-navy-muted">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <span>{t("copyright", { year: new Date().getFullYear() })}</span>
            <nav
              aria-label={tNav("legalNav")}
              className="flex flex-wrap gap-x-5 gap-y-1"
            >
              {footerNav.legal.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-on-navy"
                >
                  {t(`legal.${item.id}`)}
                </Link>
              ))}
            </nav>
          </div>
          {/* Accurate interim wording while 501(c)(3) is pending. */}
          {brand.nonprofitStatus !== "approved" && (
            <span>{t("nonprofitApplied")}</span>
          )}
          <p className="max-w-[820px]">{t("equalOpportunity")}</p>
        </div>

        {/* Oversized outlined wordmark along the bottom edge. Decorative. */}
        <span
          aria-hidden="true"
          className="-mb-[0.12em] font-head text-[clamp(64px,15vw,232px)] leading-[0.8] font-extrabold tracking-[-0.06em] whitespace-nowrap text-transparent opacity-35 select-none [-webkit-text-stroke:1px_var(--line-on-navy)]"
        >
          {brand.shortName}
        </span>
      </Wrap>
    </footer>
  );
}

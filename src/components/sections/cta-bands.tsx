import { getTranslations } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { SectionLabel } from "@/components/ui/section-intro";
import { ButtonLink, ButtonRow } from "@/components/ui/button";
import { Horizon } from "@/components/sections/horizon-lazy";
import { Reveal } from "@/components/motion/reveal";

/** Navy band for employers, with the horizon behind it. */
export async function EmployersBand() {
  const t = await getTranslations("home.employersBand");
  const tActions = await getTranslations("actions");

  return (
    <Section space="tight">
      <Wrap>
        <Reveal className="on-ink relative isolate flex min-h-[440px] items-end overflow-hidden rounded-[32px] bg-navy p-6 text-on-navy md:p-18">
          <Horizon variant="band" className="-z-10" />
          <div className="flex max-w-[640px] flex-col gap-4">
            <SectionLabel>{t("label")}</SectionLabel>
            <h2 className="type-h2">{t("heading")}</h2>
            <p className="type-lead text-on-navy-muted">{t("text")}</p>
            <ButtonRow className="mt-2">
              <ButtonLink href="/employers" variant="light" size="lg">
                {tActions("hire")}
              </ButtonLink>
            </ButtonRow>
          </div>
        </Reveal>
      </Wrap>
    </Section>
  );
}

/** Soft band for giving. The gold Donate button is the only one on the page. */
export async function DonateBand() {
  const t = await getTranslations("home.donateBand");
  const tActions = await getTranslations("actions");

  return (
    <Section className="pt-6">
      <Wrap>
        <Reveal className="flex flex-col justify-between gap-8 rounded-[32px] bg-soft p-6 md:flex-row md:items-end md:p-18">
          <div className="flex max-w-[680px] flex-col gap-4">
            <h2 className="type-h2">{t("heading")}</h2>
            <p className="type-lead">{t("text")}</p>
          </div>
          <ButtonRow>
            <ButtonLink href="/donate" variant="donate" size="lg">
              {tActions("donate")}
            </ButtonLink>
            <ButtonLink href="/get-involved" variant="secondary" size="lg">
              {tActions("otherWaysToHelp")}
            </ButtonLink>
          </ButtonRow>
        </Reveal>
      </Wrap>
    </Section>
  );
}

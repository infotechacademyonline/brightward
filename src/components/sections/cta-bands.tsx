import { getTranslations } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { ButtonLink, ButtonRow } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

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

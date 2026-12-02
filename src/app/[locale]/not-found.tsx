import { getTranslations } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { ButtonLink, ButtonRow } from "@/components/ui/button";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  const tActions = await getTranslations("actions");

  return (
    <Section className="pt-40">
      <Wrap className="flex max-w-narrow flex-col gap-6">
        <h1 className="type-h1">{t("heading")}</h1>
        <p className="type-lead text-muted">{t("text")}</p>
        <ButtonRow>
          <ButtonLink href="/">{t("home")}</ButtonLink>
          <ButtonLink href="/programs" variant="secondary">
            {tActions("seePrograms")}
          </ButtonLink>
        </ButtonRow>
      </Wrap>
    </Section>
  );
}

import { getTranslations } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { SectionLabel } from "@/components/ui/section-intro";
import { ButtonLink, ButtonRow } from "@/components/ui/button";
import { Card, IconTile } from "@/components/ui/card";
import { Icon, isIconName } from "@/components/ui/icon";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";

type Step = { icon: string; title: string; text: string };

/**
 * The Brightward pathway: Discover, Access, Prepare, Connect, Advance.
 *
 * This replaces a sticky scroll sequence of five full-height panels. The
 * content is the same and the reading is the same, but five panels at 52vh
 * each added roughly three screens of scrolling to a page the client already
 * found overwhelming. A row of five says it in one.
 */
export async function PathwaySteps() {
  const t = await getTranslations("home.path");
  const tActions = await getTranslations("actions");
  const steps = t.raw("steps") as Step[];

  return (
    <Section surface="alt" aria-labelledby="path-heading">
      <Wrap className="flex flex-col gap-12">
        <Reveal className="flex max-w-narrow flex-col gap-4">
          <SectionLabel>{t("label")}</SectionLabel>
          <h2 id="path-heading" className="type-h2">
            {t("heading")}
          </h2>
          <p className="type-lead text-muted">{t("intro")}</p>
        </Reveal>

        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => (
            <StaggerItem key={step.title}>
              <Card className="flex h-full flex-col gap-3">
                <IconTile>
                  <Icon
                    name={isIconName(step.icon) ? step.icon : "Target"}
                    size={24}
                  />
                </IconTile>
                <span className="font-head text-[13px] font-extrabold tracking-[0.08em] text-primary-strong">
                  {t("stepLabel").toUpperCase()}{" "}
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="type-h4">{step.title}</h3>
                <p className="text-base text-muted">{step.text}</p>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal>
          <ButtonRow>
            <ButtonLink href="/get-help" size="lg">
              {tActions("getHelp")}
            </ButtonLink>
          </ButtonRow>
        </Reveal>
      </Wrap>
    </Section>
  );
}

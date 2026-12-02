import { getTranslations } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { SectionLabel } from "@/components/ui/section-intro";
import { CardLink, IconTile, LinkArrow } from "@/components/ui/card";
import { Icon, type IconName } from "@/components/ui/icon";
import { Reveal } from "@/components/motion/reveal";
import { Stagger, StaggerItem } from "@/components/motion/stagger";

const cards = [
  {
    id: "employer",
    href: "/employers",
    action: "hire",
    icon: "Briefcase",
    tint: "",
  },
  {
    id: "partner",
    href: "/partners",
    action: "partner",
    icon: "Landmark",
    tint: "border-transparent bg-blue-tint",
  },
  {
    id: "donor",
    href: "/donate",
    action: "donate",
    icon: "Heart",
    tint: "border-transparent bg-gold-tint",
  },
] as const satisfies ReadonlyArray<{
  id: string;
  href: string;
  action: string;
  icon: IconName;
  tint: string;
}>;

/**
 * "How can we help you?" as a bento: one large card for learners, who are the
 * most important audience, and three smaller ones.
 *
 * The large card is a brand composition rather than a photograph. The design
 * puts white text over an image of learners; no such photograph exists yet,
 * and the brief rules out stock or generated people. Navy plus the gold path
 * holds the same visual weight, and a real photo can replace the background
 * later without the layout moving.
 */
export async function AudienceBento() {
  const t = await getTranslations("home.audience");
  const tActions = await getTranslations("actions");

  return (
    <Section aria-labelledby="audience-heading" className="pt-18">
      <Wrap className="flex flex-col gap-12">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="audience-heading" className="type-h2">
            {t("heading")}
          </h2>
          <SectionLabel>{t("label")}</SectionLabel>
        </Reveal>

        <Stagger className="grid auto-rows-[minmax(240px,auto)] gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StaggerItem className="sm:col-span-2 lg:row-span-2">
            <CardLink
              href="/get-help"
              className="on-ink h-full justify-end overflow-hidden border-transparent bg-navy p-9 text-on-navy hover:text-on-navy lg:min-h-[500px]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 400 220"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-x-0 top-0 h-[62%] w-full opacity-80"
              >
                <path
                  d="M0 214 C 140 208, 200 140, 260 100 S 360 24, 400 12"
                  stroke="var(--accent)"
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <h3 className="type-h2 text-[clamp(30px,3vw,44px)]">
                {t("cards.learner.title")}
              </h3>
              <p className="max-w-[420px] text-lg text-on-navy-muted">
                {t("cards.learner.text")}
              </p>
              <LinkArrow>{tActions("getHelp")}</LinkArrow>
            </CardLink>
          </StaggerItem>

          {cards.map((card, index) => (
            <StaggerItem
              key={card.id}
              className={index === 0 ? "sm:col-span-2" : undefined}
            >
              <CardLink href={card.href} className={`h-full p-8 ${card.tint}`}>
                <IconTile
                  className={
                    card.id === "donor" ? "bg-accent text-on-accent" : undefined
                  }
                >
                  <Icon name={card.icon} />
                </IconTile>
                <h3 className="type-h3">{t(`cards.${card.id}.title`)}</h3>
                <p className="grow text-muted">{t(`cards.${card.id}.text`)}</p>
                <LinkArrow
                  className={card.id === "donor" ? "text-ink" : undefined}
                >
                  {tActions(card.action)}
                </LinkArrow>
              </CardLink>
            </StaggerItem>
          ))}
        </Stagger>
      </Wrap>
    </Section>
  );
}

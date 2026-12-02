"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Section, Wrap } from "@/components/ui/layout";
import { SectionLabel } from "@/components/ui/section-intro";
import { ButtonLink } from "@/components/ui/button";
import { IconTile } from "@/components/ui/card";
import { Icon, isIconName } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

type Step = { icon: string; title: string; text: string };

/**
 * "How it works": the five steps, with a sticky side rail that counts through
 * them as you scroll past.
 *
 * This observes scrolling, it does not take it over. There is no scroll
 * hijacking and no smooth-scroll library; the panels are ordinary content and
 * the rail is `position: sticky`. Below 1100px the rail unsticks and the
 * panels become a plain list.
 *
 * One deliberate change from the design: it dims inactive panels to 55%
 * opacity, which drops their body text to roughly 2.4:1 against the card and
 * fails WCAG. Here the active step is marked with the border, shadow and
 * counter instead, so every step stays readable whichever one is current.
 */
export function StickyStory() {
  const t = useTranslations("home.path");
  const tActions = useTranslations("actions");
  const steps = t.raw("steps") as Step[];

  const [active, setActive] = useState(0);
  const panelRefs = useRef<Array<HTMLLIElement | null>>([]);

  useEffect(() => {
    const panels = panelRefs.current.filter(Boolean) as HTMLLIElement[];
    if (panels.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // The panel closest to the middle of the viewport wins.
        const best = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!best) return;
        const index = panels.indexOf(best.target as HTMLLIElement);
        if (index >= 0) setActive(index);
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    panels.forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, []);

  const total = steps.length;
  const progress = `${((active + 1) / total) * 100}%`;

  return (
    <Section aria-labelledby="path-heading">
      <Wrap className="grid items-start gap-10 lg:grid-cols-[5fr_7fr] lg:gap-18">
        <div className="flex flex-col gap-6 lg:sticky lg:top-30">
          <SectionLabel>{t("label")}</SectionLabel>
          <h2 id="path-heading" className="type-h2">
            {t("heading")}
          </h2>
          <p className="type-lead text-muted">{t("intro")}</p>

          <div
            aria-hidden="true"
            /*
              The design sets this counter in gold. On the light page that is
              #F2BC54 on #FBFCFD, about 1.75:1, which fails even the 3:1 bar
              for large text and breaks the brief's own rule that gold is
              never text on a light background. Ink on light, gold on dark
              where it reaches about 9:1, and the gold stays in the bar below.
            */
            className="font-head text-[clamp(88px,10vw,160px)] leading-[0.85] font-extrabold tracking-[-0.06em] text-ink tabular-nums dark:text-accent"
          >
            {String(active + 1).padStart(2, "0")}
            <small className="ml-2 text-[0.3em] tracking-[-0.02em] text-muted">
              / {String(total).padStart(2, "0")}
            </small>
          </div>

          <div
            aria-hidden="true"
            className="h-1 overflow-hidden rounded-pill bg-border"
          >
            <span
              className="block h-full rounded-pill bg-accent transition-[width] duration-[600ms] ease-brand-out"
              style={{ width: progress }}
            />
          </div>

          <div>
            <ButtonLink href="/get-help" size="lg">
              {tActions("getHelp")}
            </ButtonLink>
          </div>
        </div>

        <ol className="flex list-none flex-col gap-5">
          {steps.map((step, index) => (
            <li
              key={step.title}
              ref={(node) => {
                panelRefs.current[index] = node;
              }}
              className={cn(
                "flex flex-col justify-center gap-4 rounded-[32px] border bg-card p-7 md:p-12",
                "transition-[border-color,box-shadow] duration-[400ms]",
                "lg:min-h-[52vh]",
                index === active
                  ? "border-border-strong shadow-raised"
                  : "border-border",
              )}
            >
              <div className="flex items-center gap-4">
                <IconTile>
                  <Icon
                    name={isIconName(step.icon) ? step.icon : "Target"}
                    size={26}
                  />
                </IconTile>
                <span className="font-head text-[15px] font-extrabold tracking-[0.08em] text-primary-strong">
                  {t("stepLabel").toUpperCase()}{" "}
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="type-h2 text-[clamp(28px,3vw,44px)]">
                {step.title}
              </h3>
              <p className="type-lead text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </Wrap>
    </Section>
  );
}

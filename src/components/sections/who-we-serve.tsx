import { getTranslations } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { SectionLabel } from "@/components/ui/section-intro";
import { PhotoSlot } from "@/components/ui/photo-slot";
import { Reveal } from "@/components/motion/reveal";

/**
 * Who the programs are for. A photograph on one side, the list on the other.
 *
 * The photograph is a marked slot rather than an image: the brief rules out
 * stock and generated people until real, consented photographs exist, and the
 * slot carries the design's own alt text as the brief for the photographer.
 */
export async function WhoWeServe() {
  const t = await getTranslations("home.served");
  const items = t.raw("items") as string[];

  return (
    <Section surface="alt" aria-labelledby="served-heading">
      <Wrap className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <PhotoSlot
          describe={t("photoSlot")}
          className="min-h-[360px] rounded-[28px] lg:min-h-[600px]"
        />

        <Reveal className="flex flex-col gap-6">
          <SectionLabel>{t("label")}</SectionLabel>
          <h2 id="served-heading" className="type-h2">
            {t("heading")}
          </h2>
          <p className="type-lead text-muted">{t("text")}</p>

          <ul className="grid list-none gap-x-8 gap-y-4.5 sm:grid-cols-2">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="mt-2.5 size-2 flex-none rounded-pill bg-accent shadow-[0_0_0_4px_var(--gold-tint)]"
                />
                {item}
              </li>
            ))}
          </ul>

          <p className="type-small text-muted">{t("note")}</p>
        </Reveal>
      </Wrap>
    </Section>
  );
}

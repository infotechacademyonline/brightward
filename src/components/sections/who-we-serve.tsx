import { getTranslations } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { SectionLabel } from "@/components/ui/section-intro";
import { Reveal } from "@/components/motion/reveal";

/**
 * Who the programs are for.
 *
 * The design pairs this with a photograph. There is no consented photograph
 * of a real learner yet, and the client asked for the visible placeholder to
 * come off before launch, so the section runs full width instead of leaving
 * an empty frame beside the list. A photo can take the left column back
 * whenever one exists.
 */
export async function WhoWeServe() {
  const t = await getTranslations("home.served");
  const items = t.raw("items") as string[];

  return (
    <Section surface="alt" aria-labelledby="served-heading">
      <Wrap className="flex flex-col gap-8">
        <Reveal className="flex max-w-narrow flex-col gap-4">
          <SectionLabel>{t("label")}</SectionLabel>
          <h2 id="served-heading" className="type-h2">
            {t("heading")}
          </h2>
          <p className="type-lead text-muted">{t("text")}</p>
        </Reveal>

        <Reveal>
          <ul className="grid list-none gap-x-10 gap-y-4.5 sm:grid-cols-2 lg:grid-cols-3">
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
        </Reveal>

        <p className="type-small text-muted">{t("note")}</p>
      </Wrap>
    </Section>
  );
}

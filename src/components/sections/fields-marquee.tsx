import { getTranslations } from "next-intl/server";
import { Section, Wrap } from "@/components/ui/layout";
import { Chip } from "@/components/ui/chip";
import { Reveal } from "@/components/motion/reveal";

/**
 * The fields we train in, as two chip rows drifting in opposite directions.
 *
 * This is the one looping animation on the site, and it is a documented
 * exception to the motion rules rather than an oversight: it is in the
 * approved design, it carries no information the reader has to catch, and it
 * stops outright under `prefers-reduced-motion` (see globals.css), where the
 * chips simply wrap into a static row.
 *
 * Each row is duplicated so the 50% translation loops seamlessly. The copy is
 * aria-hidden, and the second row is hidden from assistive technology
 * entirely, so the list is announced exactly once.
 */
export async function FieldsMarquee() {
  const t = await getTranslations("home.fields");
  const fields = t.raw("items") as string[];
  // Split so the two rows carry different chips, as the design does.
  const half = Math.ceil(fields.length / 2);
  const rows = [fields.slice(0, half), fields.slice(half)];

  return (
    <Section
      space="tight"
      surface="alt"
      aria-labelledby="fields-heading"
      className="overflow-hidden"
    >
      <Wrap>
        <Reveal className="mb-12 grid items-end gap-6 lg:grid-cols-[5fr_7fr] lg:gap-18">
          <h2 id="fields-heading" className="type-h2">
            {t("heading")}
          </h2>
          <p className="type-lead text-muted">{t("text")}</p>
        </Reveal>
      </Wrap>

      <div className="flex flex-col gap-3">
        {rows.map((row, index) => (
          <div
            key={index}
            {...(index === 1 ? { "aria-hidden": true } : {})}
            className="marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
          >
            <ul
              className="marquee-track gap-3"
              data-direction={index === 1 ? "reverse" : undefined}
            >
              {row.map((field) => (
                <Chip key={field}>{field}</Chip>
              ))}
              {/* Duplicate, purely to make the loop seamless. */}
              {row.map((field) => (
                <Chip key={`${field}-copy`} aria-hidden>
                  {field}
                </Chip>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

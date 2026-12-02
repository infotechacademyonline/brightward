import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/hero";
import { AudienceBento } from "@/components/sections/audience-bento";
import { WhyWeExist } from "@/components/sections/statement";
import { StickyStory } from "@/components/sections/sticky-story";
import { FieldsMarquee } from "@/components/sections/fields-marquee";
import { ProgramGrid } from "@/components/sections/program-grid";
import { WhoWeServe } from "@/components/sections/who-we-serve";
import { ImpactTeaser } from "@/components/sections/impact-teaser";
import { StoriesTeaser } from "@/components/sections/stories-teaser";
import { DonateBand, EmployersBand } from "@/components/sections/cta-bands";

/**
 * The page composes sections and nothing else: no styling, no copy. Section
 * order follows the approved design, which follows the content file.
 */
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <AudienceBento />
      <WhyWeExist />
      <StickyStory />
      <FieldsMarquee />
      <ProgramGrid />
      <WhoWeServe />
      <ImpactTeaser />
      <StoriesTeaser />
      <EmployersBand />
      <DonateBand />
    </>
  );
}

import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/hero";
import { AudienceBento } from "@/components/sections/audience-bento";
import { WhyWeExist } from "@/components/sections/statement";
import { AreasGrid } from "@/components/sections/areas-grid";
import { PathwaySteps } from "@/components/sections/pathway-steps";
import { WhoWeServe } from "@/components/sections/who-we-serve";
import { ImpactTeaser } from "@/components/sections/impact-teaser";
import { DonateBand } from "@/components/sections/cta-bands";

/**
 * The page composes sections and nothing else: no styling, no copy.
 *
 * Shorter than it was, at the client\'s request. Gone: a nine-card program
 * grid (now three areas), a five-panel sticky pathway (now a row), a looping
 * marquee of fields, and the employers band, whose audience the Workforce
 * Partnerships card already serves.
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
      <AreasGrid />
      <PathwaySteps />
      <WhoWeServe />
      <ImpactTeaser />
      <DonateBand />
    </>
  );
}

import type { Metadata } from "next";
import { AreaPage, areaMetadata } from "@/components/sections/area-page";

const SLUG = "career-development";

export function generateMetadata(): Promise<Metadata> {
  return areaMetadata(SLUG);
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <AreaPage locale={locale} slug={SLUG} />;
}

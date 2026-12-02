import type { MetadataRoute } from "next";
import { routes, siteUrl } from "@/config/site";
import { programs } from "@/config/nav";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages = routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: route === "/" ? 1 : 0.7,
  }));

  const programPages = programs.map((program) => ({
    url: `${siteUrl}/programs/${program.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...pages, ...programPages];
}

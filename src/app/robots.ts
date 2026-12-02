import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Neither is for the public: the design-system page is a build tool and
      // the Studio will be staff-only once phase 3 adds it.
      disallow: ["/dev/", "/studio/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}

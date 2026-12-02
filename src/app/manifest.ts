import type { MetadataRoute } from "next";
import { brand } from "@/config/brand";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: brand.name,
    short_name: brand.shortName,
    description: brand.tagline,
    start_url: "/",
    display: "standalone",
    // Page background and ink, matching the light palette.
    background_color: "#FBFCFD",
    theme_color: "#162B49",
  };
}

import { brand } from "@/config/brand";
import { siteUrl } from "@/config/site";

/**
 * NGO structured data (build plan section 8).
 *
 * Only facts we actually have go in. Email, phone, address and social
 * profiles are still `[[ADD]]` placeholders in the content file, and putting
 * placeholder text into structured data would publish nonsense to search
 * engines, so those fields are left out until they are real.
 */
export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: brand.name,
    alternateName: brand.shortName,
    url: siteUrl,
    slogan: brand.tagline,
    description:
      "We help people get the skills, credentials and connections they need for a career in technology.",
    areaServed: { "@type": "State", name: "Texas" },
  };

  return (
    <script
      type="application/ld+json"
      // A literal object we built above, serialised. No user input reaches it.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

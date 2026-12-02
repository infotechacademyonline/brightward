import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/** Locale-aware Link and navigation helpers. Use these, not next/link. */
// Only Link is needed today. Add redirect/usePathname/useRouter as pages
// start to need them, rather than exporting a surface nothing calls.
export const { Link } = createNavigation(routing);

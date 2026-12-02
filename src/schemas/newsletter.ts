import { z } from "zod";

/**
 * Shared by the browser and, from phase 5, the server action. The server
 * revalidates with this same schema: the client check is only there to give
 * fast feedback (build plan 4.2).
 */
export const newsletterSchema = z.object({
  // Trim first, then apply Zod 4's email format. 254 is the RFC length ceiling.
  email: z.string().trim().pipe(z.email().max(254)),
});

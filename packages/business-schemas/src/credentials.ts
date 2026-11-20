import { z } from "astro/zod";

/** What makes the business safe to hire. Every field is optional; each one left out is left off the page. */
export const credentialsSchema = z.object({
  /** As it should read, e.g. "OH Lic. #PL.48213". */
  license: z.string().optional(),
  /** As it should read, e.g. "Fully insured, $2M liability". */
  insured: z.string().optional(),
  bonded: z.boolean().optional(),
  /** Certifications held, e.g. "EPA Lead-Safe Certified", "NATE Certified". */
  certifications: z.array(z.string()).default([]),
});

export type Credentials = z.output<typeof credentialsSchema>;

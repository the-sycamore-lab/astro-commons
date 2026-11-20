import { z } from "astro/zod";

/** Wording of the CredentialsSection sheet. */
export const credentialsTextSchema = z.object({
  title: z.string().optional(),
  intro: z.string().optional(),
  /** Typed along the top of the credentials sheet. */
  sheet: z.string().optional(),
  ratings: z.string().optional(),
  /** Follows a platform's review count: "212 reviews". */
  reviews: z.string().optional(),
  license: z.string().optional(),
  insured: z.string().optional(),
  /** The label of the cell that says the business is bonded. */
  bond: z.string().optional(),
  bonded: z.string().optional(),
  inBusiness: z.string().optional(),
  /** How long the business has been going, from `founded`: "14 years, since 2012". */
  years: z.string().optional(),
  certifications: z.string().optional(),
  affiliations: z.string().optional(),
  guarantees: z.string().optional(),
});

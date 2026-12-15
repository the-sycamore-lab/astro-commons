import { z } from "astro/zod";

/** The wording around the capabilities collection, `capabilities` in ./text-schema.ts. */
export const capabilitiesTextSchema = z.object({
  title: z.string().optional(),
  intro: z.string().optional(),
  seeAll: z.string().optional(),
  /** Label before a capability's processes. */
  processes: z.string().optional(),
  /** Label before a capability's materials. */
  materials: z.string().optional(),
  /** Label before a capability's tolerance. */
  tolerance: z.string().optional(),
  /** Label before a capability's capacity. */
  capacity: z.string().optional(),
});

/**
 * QualitySection's wording, around company.certificates and
 * company.inspection: `quality` in ./text-schema.ts.
 */
export const qualityTextSchema = z.object({
  title: z.string().optional(),
  intro: z.string().optional(),
  /** Heading over the certificates. */
  certificates: z.string().optional(),
  /** Label before a certificate's number. */
  number: z.string().optional(),
  /** Label before a certificate's issuer. */
  issuer: z.string().optional(),
  /** Label before a certificate's expiry date. */
  validUntil: z.string().optional(),
  /** The link to a certificate's PDF. `{name}` is the certificate. */
  document: z.string().optional(),
  /** Heading over the inspection methods. */
  inspection: z.string().optional(),
  /** The link from another page's section to the quality page. */
  seeAll: z.string().optional(),
});

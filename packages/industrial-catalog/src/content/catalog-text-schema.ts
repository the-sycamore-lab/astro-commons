import { z } from "astro/zod";

/** DistributorsSection's wording, around the distributors collection: `distributors` in ./text-schema.ts. */
export const distributorsTextSchema = z.object({
  title: z.string().optional(),
  intro: z.string().optional(),
  /** The link from another page's section to /distributors. */
  seeAll: z.string().optional(),
  /** Label before a distributor's area. */
  area: z.string().optional(),
  /** Label before a distributor's phone number. */
  phone: z.string().optional(),
  /** Label before a distributor's email. */
  email: z.string().optional(),
  /** The link to a distributor's website. */
  website: z.string().optional(),
});

/**
 * DownloadsSection's wording, around company.downloads and each product's
 * downloads: `downloads` in ./text-schema.ts.
 */
export const downloadsTextSchema = z.object({
  title: z.string().optional(),
  intro: z.string().optional(),
  /** Heading over company.downloads. */
  general: z.string().optional(),
  /** Heading over the products' downloads. */
  products: z.string().optional(),
  /** The link from another page's section to /downloads. */
  seeAll: z.string().optional(),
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

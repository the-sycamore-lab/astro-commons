/**
 * Data shapes for every collection the library reads. A child layer (e.g. a
 * plumbing library) or a client can `.extend()` these, and can change a
 * default with `.default()` so clients no longer have to fill a field in.
 * Wording is the exception: its shape is in ./text-schema.ts and its defaults in the locale packs in ./packs/, so they can differ per language.
 *
 * Optional fields (`.optional()`) can be left out; every element that shows
 * them is then left out too, along with any label or sentence built around them.
 */
import {
  contactSchema,
  credentialsSchema,
  hoursSchema,
  ratingsSchema,
  socialSchema,
} from "@sycamore-lab/astro-business-schemas/content";
import { z } from "astro/zod";

/** One generation of the family business, for the timeline. */
export const generationSchema = z.object({
  /** Who ran it, e.g. "Walter Brandt" or "Nora & Kate Brandt". */
  name: z.string(),
  /** Free text, e.g. "1962–1989" or "2016–today". */
  years: z.string(),
  /** One or two sentences about their years. */
  note: z.string().optional(),
});

/** What is true about the business. Lives in src/content/company.yaml. */
export const companySchema = z.object({
  name: z.string(),
  legalName: z.string().optional(),
  tagline: z.string().optional(),
  description: z.string(),
  /** Year the business opened. Shown on the seal ("Est. 1962") and in the header. */
  founded: z.number().optional(),
  /** schema.org LocalBusiness subtype, e.g. "Plumber", "Electrician", "RoofingContractor". */
  businessType: z.string().default("HomeAndConstructionBusiness"),
  /** `text` is lettered around the seal and beside it; `mark` (initials, e.g. "B&D") sits in its middle. */
  logo: z.object({
    text: z.string(),
    mark: z.string(),
    /** The logo as an image file, for search engines: a path in public/ ("/images/logo.png") or a full URL. */
    image: z.string().optional(),
  }),
  /**
   * The picture shown when a page is shared (Open Graph) and with the business
   * in search results: a path in public/ ("/images/share.jpg") or a full URL,
   * ideally 1200×630. A page can pass its own to the layout.
   */
  image: z.string().optional(),
  contact: contactSchema,
  hours: hoursSchema.optional(),
  emergency: z
    .object({ enabled: z.boolean(), label: z.string(), note: z.string() })
    .optional(),
  /** License, insurance, bond and certifications, shown by `CredentialsSection`. */
  credentials: credentialsSchema.optional(),
  /** The business's rating on each review platform, the one to lead with first. */
  ratings: ratingsSchema,
  stats: z
    .object({
      jobsCompleted: z.string().optional(),
      technicians: z.number().optional(),
    })
    .optional(),
  /** Promises to the customer. `CredentialsSection` lists their titles; `GuaranteeSection` shows them in full. */
  guarantees: z
    .array(z.object({ title: z.string(), body: z.string() }))
    .optional(),
  /** Trade associations and memberships, e.g. "Bay View Business Association". */
  affiliations: z.array(z.string()).optional(),
  /** External scheduler (ServiceTitan, Housecall Pro, Jobber…). Set it to show "Book online" buttons. */
  booking: z.object({ url: z.string().optional() }).prefault({}),
  social: socialSchema.optional(),
  /** The family behind the name. Leave it out and the timeline and signature are left out. */
  story: z
    .object({
      /** Oldest first: each generation that ran the business. */
      generations: z.array(generationSchema).default([]),
      /** Who signs the workmanship guarantee, e.g. "Nora & Kate Brandt". */
      signedBy: z.string().optional(),
    })
    .optional(),
});

/** Display order of service categories. Lives in src/content/services/categories.yaml. */
export const serviceCategoriesSchema = z.object({
  /** Categories not listed sort last. */
  order: z.array(z.string()).default([]),
});

export const serviceSchema = z.object({
  title: z.string(),
  summary: z.string(),
  category: z.string(),
  icon: z.string(),
  order: z.number().default(100),
  featured: z.boolean().default(false),
  emergency: z.boolean().default(false),
  priceFrom: z.string().optional(),
  signs: z.array(z.string()).default([]),
  image: z.string().optional(),
});

export const areaSchema = z.object({
  name: z.string(),
  /** The wider district the area is in, as it should read: "Franklin County", "Greater Manchester". */
  region: z.string().optional(),
  primary: z.boolean().default(false),
  /** Postal codes (ZIP codes, postcodes) the area covers. */
  postalCodes: z.array(z.string()).default([]),
  blurb: z.string().optional(),
});

export const reviewSchema = z.object({
  author: z.string(),
  location: z.string(),
  rating: z.number().min(1).max(5),
  source: z.string(),
  date: z.coerce.date(),
  service: z.string().optional(),
  body: z.string(),
  featured: z.boolean().default(false),
});

export const faqSchema = z.object({
  question: z.string(),
  answer: z.string(),
  topic: z.string().default("General"),
  home: z.boolean().default(false),
});

export const teamSchema = z.object({
  name: z.string(),
  role: z.string(),
  since: z.number(),
  bio: z.string(),
  photo: z.string().optional(),
});

export const specialSchema = z.object({
  amount: z.string(),
  title: z.string(),
  details: z.string(),
  expires: z.string().optional(),
});

export type Company = z.output<typeof companySchema>;
export type Generation = z.output<typeof generationSchema>;
export type ServiceCategories = z.output<typeof serviceCategoriesSchema>;
export type ServiceData = z.output<typeof serviceSchema>;
export type AreaData = z.output<typeof areaSchema>;
export type ReviewData = z.output<typeof reviewSchema>;
export type FaqData = z.output<typeof faqSchema>;
export type TeamData = z.output<typeof teamSchema>;
export type SpecialData = z.output<typeof specialSchema>;

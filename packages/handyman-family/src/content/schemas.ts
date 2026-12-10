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

/** What is true about the business. Lives in src/content/company.yaml. */
export const companySchema = z.object({
  name: z.string(),
  legalName: z.string().optional(),
  tagline: z.string().optional(),
  description: z.string(),
  founded: z.number().optional(),
  /** schema.org LocalBusiness subtype, e.g. "Plumber", "Electrician", "RoofingContractor". */
  businessType: z.string().default("HomeAndConstructionBusiness"),
  /** `mark` is one or two letters for the round badge beside `text`. */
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
  /** First name of whoever usually picks up the phone, e.g. "Ruth". Shown beside the number. */
  answeredBy: z.string().optional(),
  hours: hoursSchema.optional(),
  emergency: z
    .object({ enabled: z.boolean(), label: z.string(), note: z.string() })
    .optional(),
  /** License, insurance, bonding and certifications. Shown by CredentialsSection and the footers. */
  credentials: credentialsSchema.optional(),
  /** Ratings on review platforms, the one to lead with first: it is the one the hero, reviews and structured data show. */
  ratings: ratingsSchema,
  /** Promises the family makes on every job. Shown by PromisesSection and CredentialsSection. */
  guarantees: z
    .array(z.object({ title: z.string(), body: z.string() }))
    .optional(),
  affiliations: z.array(z.string()).optional(),
  /** How the business started, told by the family, with the years since. Shown by StorySection. */
  story: z
    .object({
      title: z.string().optional(),
      /** One string per paragraph. */
      body: z.array(z.string()).default([]),
      milestones: z
        .array(
          z.object({
            year: z.number(),
            title: z.string(),
            body: z.string().optional(),
          }),
        )
        .default([]),
    })
    .optional(),
  /** Teams, causes and events the family turns up for. Shown by CommunitySection. */
  community: z
    .array(
      z.object({
        title: z.string(),
        body: z.string(),
        /** When it happens, e.g. "Every October". */
        when: z.string().optional(),
      }),
    )
    .optional(),
  /** Plain prices for the common charges (trip fee, hourly rate…). Shown by PricingSection. */
  pricing: z
    .object({
      enabled: z.boolean(),
      items: z.array(
        z.object({
          label: z.string(),
          price: z.string(),
          note: z.string().optional(),
        }),
      ),
      /** A closing line under the list, e.g. what is never charged. */
      note: z.string().optional(),
    })
    .optional(),
  /** External scheduler (Housecall Pro, Jobber…). Set it to show "Book online" buttons. */
  booking: z.object({ url: z.string().optional() }).prefault({}),
  social: socialSchema.optional(),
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
  /** How they fit in the family, e.g. "Dale’s son" or "Mom". */
  relation: z.string().optional(),
  role: z.string(),
  since: z.number(),
  bio: z.string(),
  /** Something to ask them about, e.g. "old farmhouse wells". */
  askAbout: z.string().optional(),
  photo: z.string().optional(),
  order: z.number().default(100),
});

export const specialSchema = z.object({
  amount: z.string(),
  title: z.string(),
  details: z.string(),
  expires: z.string().optional(),
});

export type Company = z.output<typeof companySchema>;
export type ServiceCategories = z.output<typeof serviceCategoriesSchema>;
export type ServiceData = z.output<typeof serviceSchema>;
export type AreaData = z.output<typeof areaSchema>;
export type ReviewData = z.output<typeof reviewSchema>;
export type FaqData = z.output<typeof faqSchema>;
export type TeamData = z.output<typeof teamSchema>;
export type SpecialData = z.output<typeof specialSchema>;

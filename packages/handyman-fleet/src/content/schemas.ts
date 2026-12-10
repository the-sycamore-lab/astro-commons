/**
 * Data shapes for every collection the library reads. A child layer (e.g. a
 * plumbing library) or a client can `.extend()` these, and can change a
 * default with `.default()` so clients no longer have to fill a field in.
 * Wording is the exception: its shape is in ./text-schema.ts and its defaults
 * in the locale packs in ./packs/, so they can differ per language.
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
  logo: z.object({
    text: z.string(),
    mark: z.string(),
    /** A second, smaller line under the name, e.g. "Plumbing & Drain". */
    subtext: z.string().optional(),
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
  /** Ratings on review platforms, the one to lead with first; the stats sections show each one with a link to it. */
  ratings: ratingsSchema,
  credentials: credentialsSchema.optional(),
  stats: z
    .object({
      jobsCompleted: z.string().optional(),
      technicians: z.number().optional(),
    })
    .optional(),
  guarantees: z
    .array(z.object({ title: z.string(), body: z.string() }))
    .optional(),
  affiliations: z.array(z.string()).optional(),
  financing: z
    .object({
      enabled: z.boolean(),
      headline: z.string(),
      body: z.string(),
      /** Plans to compare in a table, e.g. { term: "12 months", rate: "0% APR", note: "Same as cash" }. */
      terms: z
        .array(
          z.object({
            term: z.string(),
            rate: z.string(),
            note: z.string().optional(),
          }),
        )
        .default([]),
    })
    .optional(),
  membership: z
    .object({
      enabled: z.boolean(),
      name: z.string(),
      price: z.string(),
      perks: z.array(z.string()),
    })
    .optional(),
  /**
   * The dispatch desk: the live-looking figures in the header and hero, and
   * the arrival windows the booking form offers. Update the figures as often
   * as the client likes; each one is left out when unset.
   */
  dispatch: z
    .object({
      enabled: z.boolean(),
      /** Technicians out on a typical weekday, e.g. 38. */
      techsOnRoad: z.number().optional(),
      /** Door-to-door average for same-day calls, written as it should read, e.g. "52 min". */
      averageArrival: z.string().optional(),
      /** Written as it should read, e.g. "14,200". */
      jobsThisYear: z.string().optional(),
      /** Arrival windows offered in the booking form. Without them the form offers morning, afternoon and evening. */
      windows: z
        .array(z.object({ label: z.string(), time: z.string() }))
        .default([]),
    })
    .optional(),
  /** The commercial service line: who it serves and what an account gets. Leave out for a residential-only company. */
  commercial: z
    .object({
      enabled: z.boolean(),
      headline: z.string(),
      body: z.string(),
      /** Kinds of property served, e.g. "Restaurants", "Property managers". */
      sectors: z.array(z.string()).default([]),
      /** What a commercial account gets, e.g. { title: "Net-30 billing", body: "…" }. */
      points: z
        .array(z.object({ title: z.string(), body: z.string() }))
        .default([]),
      /** A separate number for the commercial desk; the main number otherwise. */
      phone: z.string().optional(),
      phoneHref: z.string().optional(),
    })
    .optional(),
  /** External scheduler (ServiceTitan, Housecall Pro, Jobber…). Set it to show "Book online" buttons. */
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
  /** Service lines it is sold under; the services tabs and the commercial section group by them. */
  lines: z
    .array(z.enum(["residential", "commercial"]))
    .default(["residential"]),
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
export type ServiceCategories = z.output<typeof serviceCategoriesSchema>;
export type ServiceLine = ServiceData["lines"][number];
export type ServiceData = z.output<typeof serviceSchema>;
export type AreaData = z.output<typeof areaSchema>;
export type ReviewData = z.output<typeof reviewSchema>;
export type FaqData = z.output<typeof faqSchema>;
export type TeamData = z.output<typeof teamSchema>;
export type SpecialData = z.output<typeof specialSchema>;

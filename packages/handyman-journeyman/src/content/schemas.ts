/**
 * Data shapes for every collection the library reads, sized for a one-person
 * business: the owner, their rates and what they turn down are part of the
 * company. A child layer or a client can `.extend()` these, and can change a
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

/** The person who runs the business and does the work. */
export const ownerSchema = z.object({
  name: z.string(),
  /** How they describe their role, e.g. "Owner, and the one who shows up". */
  title: z.string().optional(),
  /** Path to a portrait in public/, e.g. "/images/owner.jpg". */
  portrait: z.string().optional(),
  bio: z.string().optional(),
  /** Registrations, insurance and certificates, one line each. */
  credentials: z.array(z.string()).default([]),
});

/** The terms every job is billed on. Each figure is written as it should read, e.g. "$85 / hour". */
export const ratesSchema = z.object({
  hourly: z.string().optional(),
  /** The smallest bill for a visit, e.g. "$125, covers the first hour". */
  minimum: z.string().optional(),
  tripFee: z.string().optional(),
  /** Fine print: materials, billing steps, payment methods. */
  notes: z.array(z.string()).default([]),
});

/** Work the business turns down, with where to go instead. */
export const notOfferedSchema = z.object({
  title: z.string(),
  /** Who to call instead, or why it's turned down. */
  note: z.string().optional(),
});

/** What is true about the business. Lives in src/content/company.yaml. */
export const companySchema = z.object({
  name: z.string(),
  legalName: z.string().optional(),
  tagline: z.string().optional(),
  description: z.string(),
  founded: z.number().optional(),
  /** schema.org LocalBusiness subtype, e.g. "HomeAndConstructionBusiness", "GeneralContractor". */
  businessType: z.string().default("HomeAndConstructionBusiness"),
  logo: z.object({
    text: z.string(),
    mark: z.string(),
    /** The logo as an image file, for search engines: a path in public/ ("/images/logo.png") or a full URL. */
    image: z.string().optional(),
  }),
  owner: ownerSchema.optional(),
  rates: ratesSchema.optional(),
  notOffered: z.array(notOfferedSchema).default([]),
  /**
   * The picture shown when a page is shared (Open Graph) and with the business
   * in search results: a path in public/ ("/images/share.jpg") or a full URL,
   * ideally 1200×630. A page can pass its own to the layout.
   */
  image: z.string().optional(),
  contact: contactSchema,
  hours: hoursSchema.optional(),
  credentials: credentialsSchema.optional(),
  /** Ratings on review platforms, the one to lead with first. */
  ratings: ratingsSchema,
  /** Trade associations and memberships, one line each, e.g. "Member, Builders Guild of Western PA". */
  affiliations: z.array(z.string()).default([]),
  guarantees: z
    .array(z.object({ title: z.string(), body: z.string() }))
    .optional(),
  booking: z
    .object({
      /** External scheduler (Jobber, Housecall Pro…). Set it to show "Book online" buttons. */
      url: z.string().optional(),
      /** How far out the calendar is, e.g. "Booking about 8 days out". */
      leadTime: z.string().optional(),
    })
    .prefault({}),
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
  /** A name from the library's Icon component, e.g. "hammer", "drill". */
  icon: z.string().optional(),
  order: z.number().default(100),
  featured: z.boolean().default(false),
  /** Flat rate or starting price, written as it should read: "$149", "from $95", "hourly". */
  price: z.string().optional(),
  /** What the price covers, e.g. "Per patch up to 12 in, primed for paint". */
  priceNote: z.string().optional(),
  /** What the job includes, one line each. */
  includes: z.array(z.string()).default([]),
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
  /** The job, as it would read on a punch list: "Rehung a sagging gate". */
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

export const specialSchema = z.object({
  amount: z.string(),
  title: z.string(),
  details: z.string(),
  expires: z.string().optional(),
});

export type Company = z.output<typeof companySchema>;
export type Owner = z.output<typeof ownerSchema>;
export type Rates = z.output<typeof ratesSchema>;
export type NotOfferedData = z.output<typeof notOfferedSchema>;
export type ServiceCategories = z.output<typeof serviceCategoriesSchema>;
export type ServiceData = z.output<typeof serviceSchema>;
export type AreaData = z.output<typeof areaSchema>;
export type ReviewData = z.output<typeof reviewSchema>;
export type FaqData = z.output<typeof faqSchema>;
export type SpecialData = z.output<typeof specialSchema>;

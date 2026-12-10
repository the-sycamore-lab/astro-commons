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
  /** The name as the header and footer letter it. `mark` is a short form (initials) for small spaces. */
  logo: z.object({
    text: z.string(),
    mark: z.string(),
    /** The logo as an image file, for search engines: a path in public/ ("/images/logo.png") or a full URL. */
    image: z.string().optional(),
  }),
  /**
   * The one person who does the work. Set it to show the portrait intro, the
   * about-the-owner section and the signature; without it those sections fall
   * back to the company's name or are left out.
   */
  owner: z
    .object({
      name: z.string(),
      /** What the site calls them ("Hi, I'm Dana"). Defaults to the first word of `name`. */
      firstName: z.string().optional(),
      /** e.g. "Licensed plumber", "Owner and only plumber". */
      role: z.string().optional(),
      /** Path to the portrait in public/, e.g. /images/dana.jpg. A placeholder shows until it is set. */
      portrait: z.string().optional(),
      /** A few sentences in the owner's own voice. */
      bio: z.string().optional(),
      /** Licenses, certifications and training, one line each. */
      credentials: z.array(z.string()).default([]),
      /** Sign-off written under the owner's notes, e.g. "Dana". Shown in a handwritten face. */
      signature: z.string().optional(),
    })
    .optional(),
  /**
   * How soon the owner can get to a new job, e.g. "I'm booking about 4 days
   * out." Shown in the hero, the contact page and the CTA. Update it by hand;
   * leave it out to hide it.
   */
  availability: z
    .object({
      note: z.string(),
      /** When the note was last true, e.g. "Nov 14". */
      updated: z.string().optional(),
    })
    .optional(),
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
  /** License, insurance, bond and certifications, shown by CredentialsSection. */
  credentials: credentialsSchema.optional(),
  /**
   * The score on each review platform, the one to lead with first. The first
   * one is the rating in the reviews' summary and the structured data.
   */
  ratings: ratingsSchema,
  stats: z
    .object({
      jobsCompleted: z.string().optional(),
    })
    .optional(),
  /** Promises the owner makes on every job, shown by PromisesSection. */
  guarantees: z
    .array(z.object({ title: z.string(), body: z.string() }))
    .optional(),
  /** Trade associations and memberships, e.g. "Tucson Plumbing Contractors Association". */
  affiliations: z.array(z.string()).optional(),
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
  /** Name of an icon in the library's Icon component. */
  icon: z.string().optional(),
  order: z.number().default(100),
  featured: z.boolean().default(false),
  emergency: z.boolean().default(false),
  /** What the job typically costs, as written, e.g. "$180–$350". Lists say what's usual, not a quote. */
  priceRange: z.string().optional(),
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

/** Kept for sites that grow a helper or two; none of the library's sections need it. */
export const teamSchema = z.object({
  name: z.string(),
  role: z.string(),
  since: z.number(),
  bio: z.string(),
  photo: z.string().optional(),
});

/** Small standing offers (a senior discount, a second fixture on the same visit). */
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

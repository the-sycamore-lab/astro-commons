/**
 * Data shapes for the collections this library defines itself: the company,
 * capabilities, testimonials and FAQs (products, customers and works use the shared schemas
 * of business-schemas). A client can `.extend()` these, and can change a default with `.default()` so it no
 * longer has to fill a field in. Wording is the exception: its shape is in
 * ./text-schema.ts and its defaults in the locale packs in ./packs/, so they
 * can differ per language.
 *
 * Optional fields (`.optional()`) can be left out; every element that shows
 * them is then left out too, along with any label or sentence built around them.
 */
import {
  contactSchema,
  credentialsSchema,
  hoursSchema,
  ratingsSchema,
  statSchema,
} from "@sycamore-lab/astro-business-schemas/content";
import { z } from "astro/zod";

const point = z.object({ title: z.string(), body: z.string() });

const imageSlot = z.object({
  /** Leave out until the photo exists; templates show a labelled placeholder. */
  src: z.string().optional(),
  alt: z.string(),
});

/** A photo with a short note pointed at it by a leader line, e.g. "Cell 3, five-axis". */
const calloutImageSlot = imageSlot.extend({
  callout: z.string().optional(),
});

/** A certificate the company holds, as the quality page lists it. */
const certificateSchema = z.object({
  /** As it should read, e.g. "ISO 9001:2015". */
  name: z.string(),
  /** The certificate's number, e.g. "QMS-48213". */
  number: z.string().optional(),
  /** Who issued it, e.g. the registrar's name. */
  issuer: z.string().optional(),
  /** The date it runs out, e.g. 2028-03-31. */
  validUntil: z.coerce.date().optional(),
  /** The certificate as a PDF: a path in public/ ("/certificates/iso-9001.pdf") or a full URL. */
  document: z.string().optional(),
});

/** A figure that counts a collection: "42+" from 42 products and a "+" suffix. */
const countedStat = z.object({
  count: z.enum(["products", "customers", "works"]),
  /** Written after the count, e.g. "+". */
  suffix: z.string().optional(),
  label: z.string(),
});

/** What is true about the manufacturer. Lives in src/content/company.yaml. */
export const companySchema = z.object({
  name: z.string(),
  legalName: z.string().optional(),
  /** One line under the name, used in the page title and the title block. */
  tagline: z.string().optional(),
  description: z.string(),
  /** The year the company was founded. CredentialsSection shows the years in business. */
  founded: z.number().optional(),
  /**
   * schema.org type, e.g. "Organization", "LocalBusiness"… Left out, it is
   * "LocalBusiness" when the company sets an address and hours, else
   * "Organization".
   */
  businessType: z.string().optional(),
  logo: z.object({
    /** The company's name as the header sets it, and the logo's spoken name. */
    text: z.string(),
    /**
     * Path to an SVG logo in public/, e.g. /logo.svg. Without it the header
     * and hero set `text` as a wordmark.
     */
    svg: z.string().optional(),
    /** The SVG's width divided by its height, e.g. 1 for a square mark, 4.2 for a wide wordmark. */
    ratio: z.number().default(1),
    /**
     * Paint the SVG in the theme's ink, so one file works in light and dark
     * mode: only its shape is used. Set false to show a multi-color file as it is.
     */
    monochrome: z.boolean().default(true),
    /** The SVG already spells the name, so the header doesn't set `text` beside it. */
    wordmark: z.boolean().default(false),
  }),
  /**
   * The picture shown when a page is shared (Open Graph) and with the business
   * in search results: a path in public/ ("/images/share.jpg") or a full URL,
   * ideally 1200×630. A page can pass its own to the layout.
   */
  image: z.string().optional(),
  /**
   * The photo HeroDrawingSection shows beside the headline: the floor, a
   * machine, a finished part. `callout` is a short note pointed at it.
   */
  heroImage: calloutImageSlot.optional(),
  contact: contactSchema,
  hours: hoursSchema.optional(),
  /**
   * The company's score on each review platform (Google, Alibaba, Trustpilot…), the
   * one to lead with first. Shown by CredentialsSection; the first also feeds
   * the structured data's AggregateRating.
   */
  ratings: ratingsSchema,
  /**
   * Insurance, license and certifications (e.g. "ISO 9001"). With
   * `certificates` set, CredentialsSection names those instead of
   * `certifications`, so a certificate is typed once.
   */
  credentials: credentialsSchema.optional(),
  /** Certificates with their number, issuer, expiry and PDF, for the quality page. */
  certificates: z.array(certificateSchema).default([]),
  /** How parts are checked, e.g. { title: CMM inspection, body: … }, for the quality page. */
  inspection: z.array(point).default([]),
  /** Organizations the company belongs to, e.g. "the regional chamber of commerce". */
  affiliations: z.array(z.string()).default([]),
  /** Promises the company makes to every customer, shown by CredentialsSection. */
  guarantees: z.array(point).default([]),
  /** Figures shown as a row of big numbers, e.g. "40+ CNC machines". */
  stats: z.array(z.union([statSchema, countedStat])).default([]),
  /** Reasons to buy from the company, each with the name of an icon. */
  strengths: z.array(point.extend({ icon: z.string().optional() })).default([]),
  strengthsImage: imageSlot.optional(),
  /** The machines on the floor. */
  equipment: z
    .array(
      z.object({
        name: z.string(),
        detail: z.string(),
        image: imageSlot.optional(),
      }),
    )
    .default([]),
  /** How an order goes from enquiry to delivery, in order. */
  process: z.array(point).default([]),
  /** Countries or regions the company ships to. */
  exportMarkets: z.array(z.string()).default([]),
  /** Choices for the enquiry form's fields; each is free text without them. */
  enquiry: z
    .object({
      quantities: z.array(z.string()).default([]),
      materials: z.array(z.string()).default([]),
    })
    .prefault({}),
  /** Profiles linked from the footer, e.g. { label: LinkedIn, url: … }. */
  social: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
});

/** One kind of work the company takes on, for the capabilities page. Lives in src/content/<locale>/capabilities.yaml. */
export const capabilitySchema = z.object({
  title: z.string(),
  summary: z.string(),
  /** The processes it covers, e.g. "5-axis milling", "Live-tool turning". */
  processes: z.array(z.string()).default([]),
  /** The materials it runs, e.g. "6061 aluminum", "17-4 PH stainless". */
  materials: z.array(z.string()).default([]),
  /** The tightest tolerance held, as it should read, e.g. "±0.0005 in". */
  tolerance: z.string().optional(),
  /** Size or volume, as it should read, e.g. "Parts up to 40 × 20 × 20 in". */
  capacity: z.string().optional(),
  image: imageSlot.optional(),
  /** Where it sits in the list: lower numbers first; equal numbers keep the file's order. */
  order: z.number().default(0),
});

export const testimonialSchema = z.object({
  quote: z.string(),
  author: z.string(),
  role: z.string().optional(),
  company: z.string().optional(),
  /** The customer's score, 1 to 5, shown as stars. */
  rating: z.number().min(1).max(5).optional(),
  /** Where the review was left, e.g. "Google", "Trustpilot". */
  source: z.string().optional(),
  /** When the review was left, e.g. 2025-03-14. */
  date: z.coerce.date().optional(),
  featured: z.boolean().default(false),
});

export const faqSchema = z.object({
  question: z.string(),
  answer: z.string(),
  /** Also show it in the home page's short FAQ. */
  home: z.boolean().default(false),
  /** Where it sits in the list: lower numbers first; equal numbers keep the file's order. */
  order: z.number().default(0),
});

export type Company = z.output<typeof companySchema>;
export type CapabilityData = z.output<typeof capabilitySchema>;
export type CertificateData = z.output<typeof certificateSchema>;
export type TestimonialData = z.output<typeof testimonialSchema>;
export type FaqData = z.output<typeof faqSchema>;

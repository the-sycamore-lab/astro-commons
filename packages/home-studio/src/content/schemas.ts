/**
 * Data shapes for every collection the library reads. A client can
 * `.extend()` these, and can change a default with `.default()` so it no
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
} from "@sycamore-lab/astro-business-schemas/content";
import { z } from "astro/zod";

const point = z.object({ title: z.string(), body: z.string() });

/** What is true about the studio. Lives in src/content/company.yaml. */
export const companySchema = z.object({
  name: z.string(),
  legalName: z.string().optional(),
  /** One line under the name, used in the page title and the hero's eyebrow. */
  tagline: z.string().optional(),
  description: z.string(),
  /** The year the studio opened. CredentialsSection shows the years in business. */
  founded: z.number().optional(),
  /** schema.org type, e.g. "ProfessionalService", "MarketingAgency"… */
  businessType: z.string().default("ProfessionalService"),
  logo: z.object({
    /** The studio's name as the header sets it, and the logo's spoken name. */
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
  contact: contactSchema,
  hours: hoursSchema.optional(),
  /** What the studio stands for, shown by PrinciplesSection (e.g. on the about page). */
  principles: z.array(point).default([]),
  /** Names of clients, set in type by ClientsSection. */
  clients: z.array(z.string()).default([]),
  /**
   * The studio's score on each review platform (Google, Clutch, Upwork…), the
   * one to lead with first. Shown by CredentialsSection; the first also feeds
   * the structured data's AggregateRating.
   */
  ratings: ratingsSchema,
  /** Insurance, license and certifications (e.g. "Google Partner"). */
  credentials: credentialsSchema.optional(),
  /** Organizations the studio belongs to, e.g. "AIGA Portland". */
  affiliations: z.array(z.string()).default([]),
  /** Promises the studio makes to every client, shown by CredentialsSection. */
  guarantees: z.array(point).default([]),
  /**
   * The call visitors can book from /book. `embed` is a scheduler's embed URL
   * (Cal.com, Calendly, TidyCal…) shown in the page; `url` is its booking page,
   * linked when there is no embed.
   */
  booking: z
    .object({
      url: z.string().optional(),
      embed: z.string().optional(),
      /** e.g. "30 minutes". Shown beside "Book a call". */
      duration: z.string().optional(),
    })
    .prefault({}),
  /**
   * Choices for the enquiry form's budget and timeline fields. Leave a list
   * out to drop that field.
   */
  enquiry: z
    .object({
      budgets: z.array(z.string()).default([]),
      timelines: z.array(z.string()).default([]),
    })
    .prefault({}),
  /** Profiles linked from the footer, e.g. { label: LinkedIn, url: … }. */
  social: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
});

/** A service the studio sells. One Markdown file per service in src/content/services/. */
export const serviceSchema = z.object({
  title: z.string(),
  summary: z.string(),
  /** Name of an icon in the library's Icon component. */
  icon: z.string().optional(),
  order: z.number().default(100),
  featured: z.boolean().default(false),
  /** What the client gets, one line each. */
  deliverables: z.array(z.string()).default([]),
  /** Where pricing starts, as written, e.g. "From $4,500". */
  price: z.string().optional(),
  /** How long it usually takes, e.g. "4–6 weeks". */
  timeline: z.string().optional(),
});

/**
 * A kind of business the studio knows well (a restaurant, a clinic that takes
 * bookings), and what it builds for it. One Markdown file each in src/content/use-cases/.
 */
export const useCaseSchema = z.object({
  title: z.string(),
  summary: z.string(),
  icon: z.string().optional(),
  order: z.number().default(100),
  featured: z.boolean().default(false),
  /** What the studio sets up for this kind of business, one line each. */
  features: z.array(z.string()).default([]),
  /** The id of the service this use case leads to, e.g. "business-consulting". */
  service: z.string().optional(),
});

/**
 * A how-to for the studio's clients (buying a domain, getting listed on maps).
 * One Markdown file each in src/content/guides/.
 */
export const guideSchema = z.object({
  title: z.string(),
  summary: z.string(),
  icon: z.string().optional(),
  order: z.number().default(100),
  /** As written, e.g. "6 min read". */
  readingTime: z.string().optional(),
  updated: z.coerce.date().optional(),
  /** The id of the service that does this for the client, linked under the guide. */
  service: z.string().optional(),
});

export const testimonialSchema = z.object({
  quote: z.string(),
  author: z.string(),
  role: z.string().optional(),
  company: z.string().optional(),
  /** The client's score, 1 to 5, shown as stars. */
  rating: z.number().min(1).max(5).optional(),
  /** Where the review was left, e.g. "Google", "Clutch". */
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
});

export type Company = z.output<typeof companySchema>;
export type ServiceData = z.output<typeof serviceSchema>;
export type UseCaseData = z.output<typeof useCaseSchema>;
export type GuideData = z.output<typeof guideSchema>;
export type TestimonialData = z.output<typeof testimonialSchema>;
export type FaqData = z.output<typeof faqSchema>;

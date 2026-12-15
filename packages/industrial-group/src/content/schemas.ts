/**
 * Data shapes for the collections this library defines itself: the company,
 * industries, locations, distributors, testimonials and FAQs (products,
 * customers and works use the shared schemas
 * of business-schemas). A client can `.extend()` these, and can change a default with `.default()` so it no
 * longer has to fill a field in. Wording is the exception: its shape is in
 * ./text-schema.ts and its defaults in the locale packs in ./packs/, so they
 * can differ per language.
 *
 * Optional fields (`.optional()`) can be left out; every element that shows
 * them is then left out too, along with any label or sentence built around them.
 */
import {
  addressSchema,
  contactSchema,
  credentialsSchema,
  hoursSchema,
  productDownloadSchema,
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
  count: z.enum([
    "products",
    "customers",
    "works",
    "distributors",
    "industries",
    "locations",
  ]),
  /** Written after the count, e.g. "+". */
  suffix: z.string().optional(),
  label: z.string(),
});

/** One region's sales contact. Everything but `region` can be left out. */
const salesContactSchema = z.object({
  /** The region it covers, e.g. "North America", "Europe and Middle East". */
  region: z.string(),
  /** The person or desk, e.g. "Dana Whitfield, sales director". */
  name: z.string().optional(),
  /**
   * As visitors read it, e.g. "+1 704 555 0144". Without `phoneHref` the
   * call link dials its digits, so set `phoneHref` for an extension.
   */
  phone: z.string().optional(),
  /** The phone's `tel:` link, e.g. tel:+17045550144,2 for extension 2. */
  phoneHref: z.string().optional(),
  email: z.string().optional(),
});

/** What is true about the manufacturer. Lives in src/content/company.yaml. */
export const companySchema = z.object({
  name: z.string(),
  legalName: z.string().optional(),
  /** One line under the name, used in the page title and on the catalogue's cover. */
  tagline: z.string().optional(),
  description: z.string(),
  /** The year the company was founded. CredentialsSection shows the years in business. */
  founded: z.number().optional(),
  /**
   * schema.org type, e.g. "Organization", "Corporation". Left out, it is
   * "Organization": a group with several sites is not one local business.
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
  /** The photograph HeroExhibitSection opens with: a plant, a line, the product at work. */
  heroImage: imageSlot.optional(),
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
  /** How products are tested, e.g. { title: Shell test, body: … }, for the quality page. */
  inspection: z.array(point).default([]),
  /** Organizations the company belongs to, e.g. "the regional chamber of commerce". */
  affiliations: z.array(z.string()).default([]),
  /** Promises the company makes to every customer, shown by CredentialsSection. */
  guarantees: z.array(point).default([]),
  /** Figures set large, as an annual report's key figures, e.g. "3 Plants on two continents". */
  stats: z.array(z.union([statSchema, countedStat])).default([]),
  /** Reasons to buy from the company, each with the name of an icon. */
  strengths: z.array(point.extend({ icon: z.string().optional() })).default([]),
  strengthsImage: imageSlot.optional(),
  /** Countries or regions the company ships to. */
  exportMarkets: z.array(z.string()).default([]),
  /**
   * Files that belong to no one product: the full catalogue, a price-free
   * product guide, installation manuals. Listed first on /downloads, e.g.
   * { label: "Full catalogue (PDF, 4.2 MB)", href: /downloads/catalogue.pdf }.
   */
  downloads: z.array(productDownloadSchema).default([]),
  /**
   * Who to talk to in each sales region, listed by region on the contact page
   * and fed to the structured data's contact points, e.g.
   * { region: Europe, name: Jana Novák, phone: +49 40 555 0190, email: … }.
   */
  salesContacts: z.array(salesContactSchema).default([]),
  /** The company's history, oldest first, for TimelineSection on the about page. */
  timeline: z
    .array(
      z.object({
        /** As it should read, e.g. 1987. */
        year: z.union([z.number(), z.string()]),
        title: z.string(),
        body: z.string().optional(),
      }),
    )
    .default([]),
  /** The machines and lines across the plants, for EquipmentSection on /locations and the about page. */
  equipment: z
    .array(
      z.object({
        name: z.string(),
        detail: z.string(),
        /** The location it stands in, as visitors read it, e.g. "Monterrey". */
        site: z.string().optional(),
        image: imageSlot.optional(),
      }),
    )
    .default([]),
  /** Choices for the enquiry form's quantity field; free text without them. */
  enquiry: z
    .object({
      quantities: z.array(z.string()).default([]),
    })
    .prefault({}),
  /** Profiles linked from the footer, e.g. { label: LinkedIn, url: … }. */
  social: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
});

/**
 * A company that stocks and sells the products. Lives in
 * src/content/<locale>/distributors.yaml; DistributorsSection groups them by
 * `region`, in the order the regions first appear.
 */
export const distributorSchema = z.object({
  name: z.string(),
  /** The heading it is listed under, e.g. "Texas and Oklahoma", "Canada". */
  region: z.string(),
  /** Where it delivers or which cities it covers, as visitors read it. */
  area: z.string().optional(),
  /**
   * As visitors read it, e.g. "(918) 555-0190". Without `phoneHref` the call
   * link dials its digits, so set `phoneHref` for an extension or a number
   * spelled in letters.
   */
  phone: z.string().optional(),
  /** The phone's `tel:` link, e.g. tel:+19185550190,2 for extension 2. */
  phoneHref: z.string().optional(),
  email: z.string().optional(),
  /** The distributor's website, a full URL with its https://. */
  url: z.url().optional(),
  /** Where it sits in the list: lower numbers first; equal numbers keep the file's order. */
  order: z.number().default(0),
});

/**
 * A market the company serves. One Markdown file per industry in
 * src/content/<locale>/industries/, its story as the body; /industries/<id>
 * lists its products and the case studies whose `industry` is its id.
 */
export const industrySchema = z.object({
  title: z.string(),
  /** One or two sentences for the industry's row and its page. */
  summary: z.string(),
  image: imageSlot.optional(),
  /** Ids of the products it uses (files in products/). An id with no product fails the build. */
  products: z.array(z.string()).default([]),
  /** Where it sits in the list: lower numbers first; equal numbers keep the id's order. */
  order: z.number().default(0),
});

/**
 * A plant, office or warehouse. Lives in src/content/<locale>/locations.yaml;
 * LocationsSection lists them as a table, coordinates as text rather than a map.
 */
export const locationSchema = z.object({
  /** As visitors read it, e.g. "Monterrey plant". */
  name: z.string(),
  /** What the site does, as visitors read it, e.g. "Plant", "Sales office", "Warehouse". */
  role: z.string(),
  address: addressSchema,
  /** People working there. */
  headcount: z.number().optional(),
  /** Certificates the site holds, e.g. "IATF 16949". */
  certificates: z.array(z.string()).default([]),
  /** Where it is, in decimal degrees, e.g. { latitude: 25.6866, longitude: -100.3161 }. */
  geo: z.object({ latitude: z.number(), longitude: z.number() }).optional(),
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
export type CertificateData = z.output<typeof certificateSchema>;
export type IndustryData = z.output<typeof industrySchema>;
export type LocationData = z.output<typeof locationSchema>;
export type SalesContact = z.output<typeof salesContactSchema>;
export type TimelineEntry = Company["timeline"][number];
export type EquipmentData = Company["equipment"][number];
export type DistributorData = z.output<typeof distributorSchema>;
export type TestimonialData = z.output<typeof testimonialSchema>;
export type FaqData = z.output<typeof faqSchema>;

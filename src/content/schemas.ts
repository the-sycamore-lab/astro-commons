/**
 * Data shapes for every collection the library reads. A child layer (e.g. a
 * plumbing library) or a client can `.extend()` these, and can change a
 * default with `.default()` so clients no longer have to fill a field in.
 *
 * Optional fields (`.optional()`) can be left out; every element that shows
 * them is then left out too, along with any label or sentence built around them.
 */
import { z } from "astro/zod";

const address = z.object({
  street: z.string().optional(),
  city: z.string().optional(),
  region: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string().optional(),
});

/** What is true about the business. Lives in src/content/company.yaml. */
export const companySchema = z.object({
  name: z.string(),
  legalName: z.string().optional(),
  tagline: z.string().optional(),
  description: z.string(),
  founded: z.number().optional(),
  /** schema.org LocalBusiness subtype, e.g. "Plumber", "Electrician", "RoofingContractor". */
  businessType: z.string().default("HomeAndConstructionBusiness"),
  logo: z.object({ text: z.string(), mark: z.string() }),
  contact: z.object({
    phone: z.string(),
    phoneHref: z.string(),
    email: z.string(),
    sms: z.string().optional(),
    whatsapp: z.string().optional(),
    address: address.optional(),
    mapEmbed: z.string().optional(),
  }),
  hours: z.array(z.object({ days: z.string(), time: z.string() })).optional(),
  emergency: z
    .object({ enabled: z.boolean(), label: z.string(), note: z.string() })
    .optional(),
  credentials: z
    .object({
      license: z.string().optional(),
      insured: z.string().optional(),
      bonded: z.boolean().optional(),
    })
    .optional(),
  stats: z
    .object({
      rating: z.number().optional(),
      reviewCount: z.number().optional(),
      reviewSource: z.string().optional(),
      jobsCompleted: z.string().optional(),
      technicians: z.number().optional(),
    })
    .optional(),
  guarantees: z
    .array(z.object({ title: z.string(), body: z.string() }))
    .optional(),
  affiliations: z.array(z.string()).optional(),
  financing: z
    .object({ enabled: z.boolean(), headline: z.string(), body: z.string() })
    .optional(),
  membership: z
    .object({
      enabled: z.boolean(),
      name: z.string(),
      price: z.string(),
      perks: z.array(z.string()),
    })
    .optional(),
  /** External scheduler (ServiceTitan, Housecall Pro, Jobber…). Set it to show "Book online" buttons. */
  booking: z.object({ url: z.string().optional() }).prefault({}),
  social: z
    .object({
      facebook: z.string().optional(),
      instagram: z.string().optional(),
      google: z.string().optional(),
      yelp: z.string().optional(),
      nextdoor: z.string().optional(),
    })
    .optional(),
});

const step = z.object({ title: z.string(), body: z.string() });

/**
 * Wording that depends on the trade. Defaults are trade-neutral; a trade layer
 * or the client's site.yaml replaces them. `{city}` and `{name}` are filled in
 * from company.yaml. Keys ending in `NoCity` are used when no city is set.
 */
export const copySchema = z.object({
  heroFormTitle: z
    .string()
    .default("Done right, priced up front, finished today."),
  heroFormRequestTitle: z.string().default("Request a visit"),
  heroLiveryTitle: z
    .string()
    .default("Something broken? A licensed pro can be at your door today."),
  heroPickerTitle: z
    .string()
    .default("Tell us what’s wrong. We’ll send the right person."),
  heroPickerPhotoAlt: z
    .string()
    .default("{name} technician at a customer’s front door"),
  ctaEmergencyTitle: z.string().default("Something urgent? Call now."),
  ctaSplitEmergencyBody: z
    .string()
    .default("Something broken that can’t wait until tomorrow."),
  ctaSplitBookBody: z
    .string()
    .default(
      "Pick a time that suits you. We’ll confirm by text and send a photo of your technician before they arrive.",
    ),
  /** Plural noun phrase for the people on staff, e.g. "licensed plumbers". */
  staff: z.string().default("licensed technicians"),
  areasTitle: z.string().default("Serving {city} and nearby"),
  areasTitleNoCity: z.string().default("Serving the whole area"),
  guaranteesIntro: z
    .string()
    .default(
      "Every job, every technician. If we don’t keep one of these, tell us and we’ll make it right.",
    ),
  guaranteesPhotoAlt: z
    .string()
    .default("Technician laying a drop cloth before starting work"),
  guaranteesPhotoBrief: z
    .string()
    .default("Technician in shoe covers laying a drop cloth indoors"),
  membershipBody: z
    .string()
    .default(
      "Catch small problems before they turn into big repairs. One yearly visit, and you skip the line whenever something goes wrong.",
    ),
  processSteps: z.array(step).default([
    {
      title: "Call or book online",
      body: "A real person answers. We give you a two-hour arrival window.",
    },
    {
      title: "We text when we’re on the way",
      body: "With your technician’s name and photo, so you know who’s at the door.",
    },
    {
      title: "You approve the price",
      body: "Your technician diagnoses the problem and shows you options with flat-rate prices.",
    },
    {
      title: "Fixed, cleaned up, guaranteed",
      body: "We test the work, clean up, and back it with a written warranty.",
    },
  ]),
  servicesCategoriesTitle: z.string().default("Our services"),
});

/** How this build presents the business. Lives in src/content/site.yaml. */
export const siteSchema = z.object({
  /** daisyUI theme from the library's styles.css (livery, copper, clearwater) or one the client adds. */
  theme: z.string().default("livery"),
  /**
   * Light/dark mode. `default: system` follows the visitor's OS setting.
   * `toggle` shows a light/dark button in the header; the choice is remembered.
   */
  colorMode: z
    .object({
      default: z.enum(["system", "light", "dark"]).default("system"),
      toggle: z.boolean().default(true),
    })
    .prefault({}),
  /** Switch whole pages on or off. Nav links and internal CTAs follow these. */
  pages: z
    .object({
      services: z.boolean().default(true),
      serviceAreas: z.boolean().default(true),
      about: z.boolean().default(true),
      reviews: z.boolean().default(true),
      specials: z.boolean().default(true),
      faq: z.boolean().default(true),
      contact: z.boolean().default(true),
    })
    .prefault({}),
  /** Switch smaller features on or off. */
  features: z
    .object({
      mobileCallBar: z.boolean().default(true),
      textUs: z.boolean().default(true),
      quoteForm: z.boolean().default(true),
    })
    .prefault({}),
  /**
   * Web3Forms access key (free at https://web3forms.com, created with the client's email).
   * Requests are emailed straight to that inbox. Empty = mailto fallback.
   */
  web3formsKey: z.string().optional(),
  /** Display order of service categories. Categories not listed sort last. */
  serviceCategories: z.array(z.string()).default([]),
  copy: copySchema.prefault({}),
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
  county: z.string(),
  primary: z.boolean().default(false),
  zips: z.array(z.string()).default([]),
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
export type Site = z.output<typeof siteSchema>;
export type Copy = z.output<typeof copySchema>;
export type ServiceData = z.output<typeof serviceSchema>;
export type AreaData = z.output<typeof areaSchema>;
export type ReviewData = z.output<typeof reviewSchema>;
export type FaqData = z.output<typeof faqSchema>;
export type TeamData = z.output<typeof teamSchema>;
export type SpecialData = z.output<typeof specialSchema>;

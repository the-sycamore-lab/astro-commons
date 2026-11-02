/**
 * Data shapes for every collection the library reads. A child layer (e.g. a
 * plumbing library) or a client can `.extend()` these, and can change a
 * default with `.default()` so clients no longer have to fill a field in.
 * Copy and UI wording is the exception: its defaults live in the locale packs
 * in src/i18n/, so they can differ per language.
 *
 * Optional fields (`.optional()`) can be left out; every element that shows
 * them is then left out too, along with any label or sentence built around them.
 */
import { z } from "astro/zod";

import { en } from "../i18n/en";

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
 * Wording that depends on the trade. Lives in src/content/copy.yaml (and
 * src/content/<locale>/copy.yaml per extra locale). Every key can be left out:
 * the trade-neutral wording in the library's locale packs (src/i18n/) fills it
 * in. `{city}` and `{name}` are filled in from company.yaml. Keys ending in
 * `NoCity` are used when no city is set.
 */
export const copySchema = z.object({
  heroFormTitle: z.string().optional(),
  heroFormRequestTitle: z.string().optional(),
  heroLiveryTitle: z.string().optional(),
  heroPickerTitle: z.string().optional(),
  heroPickerPhotoAlt: z.string().optional(),
  /** Describes the shot for the hero photo placeholder until a photo is set. */
  heroPickerPhotoBrief: z.string().optional(),
  ctaEmergencyTitle: z.string().optional(),
  /** CtaEmergencySection's title when emergency service is off. */
  ctaReadyTitle: z.string().optional(),
  /** CtaEmergencySection's text when emergency service is off. */
  ctaReadyBody: z.string().optional(),
  ctaSplitEmergencyBody: z.string().optional(),
  ctaSplitBookBody: z.string().optional(),
  /** Plural noun phrase for the people on staff, e.g. "licensed plumbers". */
  staff: z.string().optional(),
  areasTitle: z.string().optional(),
  areasTitleNoCity: z.string().optional(),
  guaranteesIntro: z.string().optional(),
  guaranteesPhotoAlt: z.string().optional(),
  guaranteesPhotoBrief: z.string().optional(),
  membershipBody: z.string().optional(),
  processSteps: z.array(step).optional(),
  servicesCategoriesTitle: z.string().optional(),
});

/**
 * Interface wording (labels, headings, button text) the library's components
 * use. Lives in src/content/ui.yaml (and src/content/<locale>/ui.yaml); most
 * sites leave it out. Each key's description shows its English wording.
 * Placeholders such as `{phone}` are filled in by the component.
 */
export const uiSchema = z.object(
  Object.fromEntries(
    Object.entries(en.ui).map(([key, wording]) => [
      key,
      z.string().optional().describe(wording),
    ]),
  ) as Record<keyof typeof en.ui, z.ZodOptional<z.ZodString>>,
);

/**
 * A page's own wording, one Markdown file per page in src/content/<locale>/pages/:
 * text fields (title, description, intro…) in the frontmatter, long-form text
 * in the body. Which fields a page uses is up to its page file. Placeholders
 * such as `{name}` and `{years}` are filled in by `getPage`.
 */
export const pageSchema = z.record(z.string(), z.string());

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
export type Copy = z.output<typeof copySchema>;
export type Ui = z.output<typeof uiSchema>;
export type PageData = z.output<typeof pageSchema>;
export type ServiceCategories = z.output<typeof serviceCategoriesSchema>;
export type ServiceData = z.output<typeof serviceSchema>;
export type AreaData = z.output<typeof areaSchema>;
export type ReviewData = z.output<typeof reviewSchema>;
export type FaqData = z.output<typeof faqSchema>;
export type TeamData = z.output<typeof teamSchema>;
export type SpecialData = z.output<typeof specialSchema>;

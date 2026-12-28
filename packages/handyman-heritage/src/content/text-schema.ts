import { z } from "astro/zod";

import { blogTextSchema } from "./blog-text-schema";

/**
 * The wording the library's components use: interface labels, headings and
 * button text, and the wording that depends on the trade. Lives in
 * src/content/<locale>/text.yaml. Every key and group can be left out: the
 * trade-neutral wording in the library's locale packs (./packs/) fills it in.
 * The wording is used as written, so company facts such as the name, city or
 * phone number are spelled out. Some keys are a label the component puts
 * beside a value, such as `services.priceFrom` before a service's price.
 */
export const textSchema = z.object({
  nav: z
    .object({
      links: z
        .object({
          services: z.string().optional(),
          specials: z.string().optional(),
          works: z.string().optional(),
          blog: z.string().optional(),
          serviceAreas: z.string().optional(),
          reviews: z.string().optional(),
          about: z.string().optional(),
          faq: z.string().optional(),
          contact: z.string().optional(),
          home: z.string().optional(),
        })
        .optional(),
      main: z.string().optional(),
      footer: z.string().optional(),
      breadcrumb: z.string().optional(),
      language: z.string().optional(),
    })
    .optional(),
  skipToContent: z.string().optional(),
  menu: z.string().optional(),
  logoHome: z.string().optional(),
  callPhone: z.string().optional(),
  bookOnline: z.string().optional(),
  requestService: z.string().optional(),
  switchToDark: z.string().optional(),
  switchToLight: z.string().optional(),
  photoPlaceholder: z.string().optional(),
  starsLabel: z.string().optional(),
  seal: z
    .object({
      /** Lettered along the bottom of the seal, e.g. "Est. 1962". */
      established: z.string().optional(),
      /** What a screen reader hears for the seal. */
      label: z.string().optional(),
    })
    .optional(),
  header: z
    .object({
      /** The strip above the sign board, e.g. "Family-run since 1962". */
      since: z.string().optional(),
      callUs: z.string().optional(),
    })
    .optional(),
  hero: z
    .object({
      seal: z
        .object({
          /** Line above the headline, e.g. "Milwaukee, third generation". */
          kicker: z.string().optional(),
          title: z.string().optional(),
        })
        .optional(),
      storefront: z
        .object({
          title: z.string().optional(),
          visit: z.string().optional(),
          photoAlt: z.string().optional(),
          /** Describes the shot for the hero photo placeholder until a photo is set. */
          photoBrief: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  credentials: z
    .object({
      title: z.string().optional(),
      license: z.string().optional(),
      insured: z.string().optional(),
      bonded: z.string().optional(),
      bondedValue: z.string().optional(),
      /** Names the list of review-platform ratings, for screen readers. */
      rating: z.string().optional(),
      /** Under a platform's score, e.g. "{count} reviews". */
      reviewCount: z.string().optional(),
      /** The link to a platform's profile, e.g. "Check on {platform}". */
      verify: z.string().optional(),
      years: z.string().optional(),
      /** How long the business has run, e.g. "64 years". */
      yearsValue: z.string().optional(),
      certifications: z.string().optional(),
      guarantees: z.string().optional(),
      memberOf: z.string().optional(),
    })
    .optional(),
  timeline: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      /** Labels for each generation in order, e.g. "First generation". */
      ordinals: z.array(z.string()).optional(),
    })
    .optional(),
  services: z
    .object({
      title: z.string().optional(),
      ledgerTitle: z.string().optional(),
      seeAll: z.string().optional(),
      priceFrom: z.string().optional(),
      priceStartingAt: z.string().optional(),
      freeEstimate: z.string().optional(),
      detail: z
        .object({
          signs: z.string().optional(),
          related: z.string().optional(),
          available247: z.string().optional(),
          book: z.string().optional(),
          photoBrief: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  /** Plural noun phrase for the people on staff, e.g. "licensed plumbers". */
  staff: z.string().optional(),
  reviews: z
    .object({
      title: z.string().optional(),
      columnTitle: z.string().optional(),
      leave: z.string().optional(),
      readMore: z.string().optional(),
      readOn: z.string().optional(),
      /** Joins a review's date and source, e.g. "on". */
      date: z.string().optional(),
      average: z.string().optional(),
      fromReviews: z.string().optional(),
      onSource: z.string().optional(),
    })
    .optional(),
  guarantee: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      /** Label before the `story.signedBy` signature. */
      signed: z.string().optional(),
    })
    .optional(),
  specials: z
    .object({
      seeAll: z.string().optional(),
      title: z.string().optional(),
      intro: z.string().optional(),
      expires: z.string().optional(),
      claim: z.string().optional(),
    })
    .optional(),
  works: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      seeAll: z.string().optional(),
      readStory: z.string().optional(),
      /** WorksSection's title on a service page. */
      serviceTitle: z.string().optional(),
      /** WorksSection's title on an area page. */
      areaTitle: z.string().optional(),
      play: z.string().optional(),
    })
    .optional(),
  blog: blogTextSchema.optional(),
  cta: z
    .object({
      signboard: z
        .object({
          title: z.string().optional(),
          /** The text under the title when emergency service is off. */
          body: z.string().optional(),
        })
        .optional(),
      card: z
        .object({
          title: z.string().optional(),
          intro: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  footer: z
    .object({
      motto: z.string().optional(),
      visit: z.string().optional(),
      allAreas: z.string().optional(),
      rights: z.string().optional(),
      privacy: z.string().optional(),
      sitemap: z.string().optional(),
    })
    .optional(),
  areas: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      /** Label beside the area marked `primary`. */
      home: z.string().optional(),
      mapTitle: z.string().optional(),
      postalCodesCovered: z.string().optional(),
    })
    .optional(),
  contact: z
    .object({
      callOrText: z.string().optional(),
      hours: z.string().optional(),
      shop: z.string().optional(),
      mapTitle: z.string().optional(),
    })
    .optional(),
  /** The buttons that start a conversation (`ContactLinks`), one per channel. */
  contactLinks: z
    .object({
      call: z.string().optional(),
      text: z.string().optional(),
      whatsapp: z.string().optional(),
      messenger: z.string().optional(),
      instagram: z.string().optional(),
      email: z.string().optional(),
      /** Prefilled in the visitor's WhatsApp message. */
      whatsappMessage: z.string().optional(),
    })
    .optional(),
  faq: z
    .object({
      title: z.string().optional(),
      all: z.string().optional(),
    })
    .optional(),
  team: z
    .object({
      title: z.string().optional(),
      portrait: z.string().optional(),
      since: z.string().optional(),
    })
    .optional(),
  form: z
    .object({
      name: z.string().optional(),
      phone: z.string().optional(),
      email: z.string().optional(),
      address: z.string().optional(),
      postalCode: z.string().optional(),
      service: z.string().optional(),
      somethingElse: z.string().optional(),
      date: z.string().optional(),
      window: z
        .object({
          label: z.string().optional(),
          any: z.string().optional(),
          morning: z.string().optional(),
          afternoon: z.string().optional(),
          evening: z.string().optional(),
        })
        .optional(),
      details: z.string().optional(),
      smsConsent: z.string().optional(),
      callback: z.string().optional(),
      notification: z
        .object({
          subject: z.string().optional(),
          from: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
});

export type Text = z.output<typeof textSchema>;

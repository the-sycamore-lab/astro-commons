import { z } from "astro/zod";

import { blogTextSchema } from "./blog-text-schema";

const text = z.string().optional();

/**
 * The wording the library's components use: interface labels, headings and
 * button text, and the copy each family words its own way (hero titles, the
 * letter, sign-offs). Lives in src/content/<locale>/text.yaml. Every key and
 * group can be left out: the neutral wording in the library's locale packs
 * (./packs/) fills it in. The wording is used as written, so company facts
 * such as the name, city or phone number are spelled out, except where a key
 * documents a `{placeholder}` the component fills in.
 */
export const textSchema = z.object({
  nav: z
    .object({
      links: z
        .object({
          services: text,
          specials: text,
          serviceAreas: text,
          reviews: text,
          about: text,
          faq: text,
          contact: text,
          home: text,
          works: text,
          blog: text,
        })
        .optional(),
      main: text,
      footer: text,
      breadcrumb: text,
      language: text,
    })
    .optional(),
  skipToContent: text,
  menu: text,
  logoHome: text,
  callPhone: text,
  bookOnline: text,
  requestService: text,
  switchToDark: text,
  switchToLight: text,
  photoPlaceholder: text,
  starsLabel: text,
  ratedValue: text,
  header: z
    .object({
      /** `{days}` and `{time}` are the first line of `hours` in company.yaml. */
      hours: text,
      /** `{name}` is `answeredBy` in company.yaml. Also used by the hero and contact page. */
      answeredBy: text,
      /** The header's call button. */
      call: text,
    })
    .optional(),
  hero: z
    .object({
      photo: z
        .object({
          title: text,
          /** `{names}` is the team's first names, in team.yaml order. */
          caption: text,
          ratingWithCount: text,
          photoAlt: text,
          /** Describes the shot for the hero photo placeholder until a photo is set. */
          photoBrief: text,
        })
        .optional(),
      letter: z
        .object({
          title: text,
          greeting: text,
          /** One string per paragraph. */
          body: z.array(z.string()).optional(),
          signOff: text,
          photoAlt: text,
          photoBrief: text,
        })
        .optional(),
    })
    .optional(),
  credentials: z
    .object({
      label: text,
      since: text,
      /** Under a platform's score; `{count}` is the rating's `count`. */
      reviewCount: text,
      bonded: text,
      /** Heading over the guarantees' titles. */
      promises: text,
    })
    .optional(),
  family: z
    .object({
      title: text,
      intro: text,
      /** `{name}` is the person's name. */
      portrait: text,
      /** `{year}` is `since` in team.yaml. */
      since: text,
      /** `{topic}` is `askAbout` in team.yaml. */
      askAbout: text,
    })
    .optional(),
  story: z
    .object({
      /** Used when company.yaml's story has no title. */
      title: text,
      milestones: text,
    })
    .optional(),
  community: z
    .object({
      title: text,
      intro: text,
    })
    .optional(),
  pricing: z
    .object({
      title: text,
      intro: text,
    })
    .optional(),
  promises: z
    .object({
      title: text,
      intro: text,
    })
    .optional(),
  services: z
    .object({
      title: text,
      listTitle: text,
      seeAll: text,
      priceFrom: text,
      freeEstimate: text,
      detail: z
        .object({
          signs: text,
          related: text,
          book: text,
          priceNote: text,
          /** Follows the service's title in its photo placeholder. */
          photoBrief: text,
        })
        .optional(),
    })
    .optional(),
  works: z
    .object({
      title: text,
      intro: text,
      seeAll: text,
      readStory: text,
      /** WorksSection's title on a service page. */
      serviceTitle: text,
      /** WorksSection's title on an area page. */
      areaTitle: text,
      play: text,
    })
    .optional(),
  blog: blogTextSchema.optional(),
  reviews: z
    .object({
      leave: text,
      notes: z.object({ title: text }).optional(),
      quote: z.object({ title: text }).optional(),
      summary: text,
      readMore: text,
      readOn: text,
    })
    .optional(),
  cta: z
    .object({
      card: z
        .object({
          title: text,
          body: text,
          /** CtaCardSection's text when `answeredBy` is set; `{name}` is its value. */
          bodyWithName: text,
        })
        .optional(),
      band: z
        .object({
          title: text,
          body: text,
        })
        .optional(),
    })
    .optional(),
  specials: z
    .object({
      seeAll: text,
      title: text,
      intro: text,
      expires: text,
      claim: text,
      /** The promo bar's offer; `{amount}` and `{title}` are the first special's. */
      promo: text,
    })
    .optional(),
  areas: z
    .object({
      title: text,
      intro: text,
      mapTitle: text,
      postalCodesCovered: text,
    })
    .optional(),
  contact: z
    .object({
      callOrText: text,
      hours: text,
      visit: text,
      mapTitle: text,
    })
    .optional(),
  faq: z
    .object({
      title: text,
      all: text,
    })
    .optional(),
  /** Button labels of ContactLinks, one per channel; other platforms use their `label` in company.yaml. */
  contactLinks: z
    .object({
      call: text,
      text: text,
      whatsapp: text,
      messenger: text,
      instagram: text,
      email: text,
      /** Prefilled in the visitor's WhatsApp when they tap the button. */
      whatsappMessage: text,
    })
    .optional(),
  footer: z
    .object({
      thanks: text,
      aroundHere: text,
      allAreas: text,
      findUs: text,
      rights: text,
      privacy: text,
      sitemap: text,
    })
    .optional(),
  form: z
    .object({
      name: text,
      phone: text,
      email: text,
      address: text,
      postalCode: text,
      service: text,
      somethingElse: text,
      date: text,
      window: z
        .object({
          label: text,
          any: text,
          morning: text,
          afternoon: text,
          evening: text,
        })
        .optional(),
      details: text,
      smsConsent: text,
      callback: text,
      notification: z
        .object({
          subject: text,
          from: text,
        })
        .optional(),
    })
    .optional(),
});

export type Text = z.output<typeof textSchema>;

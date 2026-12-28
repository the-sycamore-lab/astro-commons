import { z } from "astro/zod";

import { blogTextSchema } from "./blog-text-schema";
import { contactLinksTextSchema } from "./contact-links-text-schema";
import { credentialsTextSchema } from "./credentials-text-schema";

const step = z.object({ title: z.string(), body: z.string() });

/**
 * The wording the library's components use: interface labels, headings and
 * button text, and the copy each business words in its own voice. Lives in
 * src/content/<locale>/text.yaml. Every key and group can be left out: the
 * wording in the library's locale packs (./packs/), written in the first
 * person for a one-person business, fills it in. The wording is used as
 * written, so company facts such as the name, city or phone number are spelled
 * out. Some keys are a label the component puts beside a value, such as
 * `rates.hourly` before the hourly rate.
 */
export const textSchema = z.object({
  nav: z
    .object({
      links: z
        .object({
          services: z.string().optional(),
          specials: z.string().optional(),
          serviceAreas: z.string().optional(),
          reviews: z.string().optional(),
          about: z.string().optional(),
          faq: z.string().optional(),
          contact: z.string().optional(),
          home: z.string().optional(),
          works: z.string().optional(),
          blog: z.string().optional(),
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
  /** BookButton's label without a booking URL: it opens the job ticket. */
  requestService: z.string().optional(),
  switchToDark: z.string().optional(),
  switchToLight: z.string().optional(),
  photoPlaceholder: z.string().optional(),
  starsLabel: z.string().optional(),
  ratedValue: z.string().optional(),
  fromReviews: z.string().optional(),
  onSource: z.string().optional(),
  header: z
    .object({
      callOrText: z.string().optional(),
    })
    .optional(),
  stamp: z
    .object({
      /** The stamp's wording, set in capitals. */
      licensed: z.string().optional(),
    })
    .optional(),
  credentials: credentialsTextSchema.optional(),
  hero: z
    .object({
      ticket: z
        .object({
          title: z.string().optional(),
          intro: z.string().optional(),
          /** Link from the call button down to the ticket on small screens. */
          orTicket: z.string().optional(),
        })
        .optional(),
      rates: z
        .object({
          title: z.string().optional(),
          intro: z.string().optional(),
          card: z.string().optional(),
          jobs: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  owner: z
    .object({
      portrait: z.string().optional(),
      /** Describes the shot for the portrait placeholder until a photo is set. */
      portraitBrief: z.string().optional(),
      credentials: z.string().optional(),
    })
    .optional(),
  rates: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      hourly: z.string().optional(),
      minimum: z.string().optional(),
      tripFee: z.string().optional(),
      notes: z.string().optional(),
    })
    .optional(),
  notOffered: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
    })
    .optional(),
  services: z
    .object({
      title: z.string().optional(),
      seeAll: z.string().optional(),
      /** Shown in place of a price for a service without one. */
      quote: z.string().optional(),
      /** Below a price list, for jobs it doesn't name. */
      unlisted: z.string().optional(),
      detail: z
        .object({
          includes: z.string().optional(),
          related: z.string().optional(),
          price: z.string().optional(),
          book: z.string().optional(),
          /** Follows the service's title in its photo placeholder. */
          photoBrief: z.string().optional(),
        })
        .optional(),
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
  reviews: z
    .object({
      leave: z.string().optional(),
      punchList: z
        .object({
          title: z.string().optional(),
        })
        .optional(),
      indexCards: z
        .object({
          title: z.string().optional(),
        })
        .optional(),
      readMore: z.string().optional(),
      /** Joins a review's date and its source: "Aug 2026 on Google". */
      date: z.string().optional(),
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
  cta: z
    .object({
      stamp: z
        .object({
          title: z.string().optional(),
          intro: z.string().optional(),
        })
        .optional(),
      tearOff: z
        .object({
          title: z.string().optional(),
          intro: z.string().optional(),
          /** Printed on each tear-off tab. */
          tab: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  areas: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      /** Marks the primary area in the list. */
      base: z.string().optional(),
      mapTitle: z.string().optional(),
      postalCodesCovered: z.string().optional(),
    })
    .optional(),
  contact: z
    .object({
      sendText: z.string().optional(),
      /** Under the phone number: when calls are answered. */
      pickUp: z.string().optional(),
      email: z.string().optional(),
      calendar: z.string().optional(),
      hours: z.string().optional(),
      based: z.string().optional(),
      mapTitle: z.string().optional(),
      /** Above the buttons for texting and messaging apps. */
      message: z.string().optional(),
    })
    .optional(),
  /** The label of each button `ContactLinks` shows, by channel. */
  contactLinks: contactLinksTextSchema.optional(),
  faq: z
    .object({
      title: z.string().optional(),
      all: z.string().optional(),
    })
    .optional(),
  guarantees: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
    })
    .optional(),
  process: z
    .object({
      title: z.string().optional(),
      steps: z.array(step).optional(),
    })
    .optional(),
  form: z
    .object({
      title: z.string().optional(),
      name: z.string().optional(),
      phone: z.string().optional(),
      email: z.string().optional(),
      address: z.string().optional(),
      postalCode: z.string().optional(),
      service: z.string().optional(),
      /** The job list's empty first choice. */
      choose: z.string().optional(),
      /** A choice for a list of small jobs in one visit. */
      list: z.string().optional(),
      somethingElse: z.string().optional(),
      date: z.string().optional(),
      window: z
        .object({
          label: z.string().optional(),
          any: z.string().optional(),
          morning: z.string().optional(),
          afternoon: z.string().optional(),
        })
        .optional(),
      details: z.string().optional(),
      smsConsent: z.string().optional(),
      submit: z.string().optional(),
      callback: z.string().optional(),
      notification: z
        .object({
          subject: z.string().optional(),
          from: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  footer: z
    .object({
      /** Along the footer's perforated edge. */
      keep: z.string().optional(),
      work: z.string().optional(),
      area: z.string().optional(),
      credentials: z.string().optional(),
      allAreas: z.string().optional(),
      rights: z.string().optional(),
      privacy: z.string().optional(),
      sitemap: z.string().optional(),
    })
    .optional(),
});

export type Text = z.output<typeof textSchema>;

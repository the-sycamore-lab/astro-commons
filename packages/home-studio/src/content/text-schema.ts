import { z } from "astro/zod";

import { blogTextSchema } from "./blog-text-schema";

const step = z.object({ title: z.string(), body: z.string() });

/**
 * The wording the library's components use: interface labels, headings and
 * button text, and the copy each studio words differently. Lives in
 * src/content/<locale>/text.yaml. Every key and group can be left out: the
 * library's locale packs (./packs/) fill it in, in the studio's voice ("we").
 * The wording is used as written, so company facts such as the studio's name
 * or the length of a call are spelled out. Some keys are a label the component
 * puts beside a value, such as `services.timeline` before a service's timeline.
 */
export const textSchema = z.object({
  nav: z
    .object({
      links: z
        .object({
          services: z.string().optional(),
          useCases: z.string().optional(),
          guides: z.string().optional(),
          about: z.string().optional(),
          faq: z.string().optional(),
          contact: z.string().optional(),
          book: z.string().optional(),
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
  /** The button that leads to the enquiry form. */
  startProject: z.string().optional(),
  /** The button that leads to /book. */
  bookCall: z.string().optional(),
  switchToDark: z.string().optional(),
  switchToLight: z.string().optional(),
  /** Link from a card to its page. */
  readMore: z.string().optional(),
  /** Before the alt text on a screenshot or photo that has no `src` yet. */
  photoPlaceholder: z.string().optional(),
  /** Spoken label of a row of stars. `{score}` is the rating, e.g. 4.9. */
  stars: z.string().optional(),
  hero: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      /** Spoken label of the list of services under the hero. */
      servicesLabel: z.string().optional(),
    })
    .optional(),
  services: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      seeAll: z.string().optional(),
      /** Label before a service's price. */
      price: z.string().optional(),
      /** Label before a service's timeline. */
      timeline: z.string().optional(),
      detail: z
        .object({
          deliverables: z.string().optional(),
          related: z.string().optional(),
          askTitle: z.string().optional(),
          askBody: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  useCases: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      seeAll: z.string().optional(),
      detail: z
        .object({
          features: z.string().optional(),
          /** Label before the link to the use case's service. */
          service: z.string().optional(),
          askTitle: z.string().optional(),
          askBody: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  guides: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      seeAll: z.string().optional(),
      /** Label before a guide's updated date. */
      updated: z.string().optional(),
      detail: z
        .object({
          more: z.string().optional(),
          askTitle: z.string().optional(),
          /** `{service}` becomes a link to the guide's service. */
          askBody: z.string().optional(),
          /** The guide's ask without a service to link to. */
          askBodyNoService: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  works: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      seeAll: z.string().optional(),
      /** Link from a project's card to its story on /works. */
      readStory: z.string().optional(),
      /** WorksSection's title on a service page. */
      serviceTitle: z.string().optional(),
      /** Spoken label of an embedded video's play button, before its title. */
      play: z.string().optional(),
    })
    .optional(),
  blog: blogTextSchema.optional(),
  process: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      steps: z.array(step).optional(),
    })
    .optional(),
  principles: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
    })
    .optional(),
  clients: z
    .object({
      title: z.string().optional(),
    })
    .optional(),
  testimonials: z
    .object({
      title: z.string().optional(),
    })
    .optional(),
  credentials: z
    .object({
      title: z.string().optional(),
      /** Under a platform's score. `{count}` is the number of reviews. */
      reviewCount: z.string().optional(),
      /** The link to a platform's profile. `{platform}` is its name. */
      platformLink: z.string().optional(),
      /** Label before the years in business. */
      experience: z.string().optional(),
      /** `{years}` is the number of years since company.founded. */
      years: z.string().optional(),
      certifications: z.string().optional(),
      /** Label before company.affiliations. */
      affiliations: z.string().optional(),
      /** Label before credentials.insured and bonded. */
      insurance: z.string().optional(),
      /** Shown when credentials.bonded is true. */
      bonded: z.string().optional(),
      license: z.string().optional(),
      /** Heading over company.guarantees. */
      guarantees: z.string().optional(),
    })
    .optional(),
  /** The buttons for each way to reach the studio (ContactLinks). */
  contactLinks: z
    .object({
      /** Over the buttons, after the main calls to action. */
      title: z.string().optional(),
      call: z.string().optional(),
      text: z.string().optional(),
      whatsapp: z.string().optional(),
      messenger: z.string().optional(),
      instagram: z.string().optional(),
      email: z.string().optional(),
      /** Prefilled in the WhatsApp chat the button opens. */
      whatsappMessage: z.string().optional(),
    })
    .optional(),
  cta: z
    .object({
      band: z
        .object({
          title: z.string().optional(),
          intro: z.string().optional(),
        })
        .optional(),
      split: z
        .object({
          title: z.string().optional(),
          enquireTitle: z.string().optional(),
          enquireBody: z.string().optional(),
          bookTitle: z.string().optional(),
          bookBody: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  faq: z
    .object({
      title: z.string().optional(),
      all: z.string().optional(),
    })
    .optional(),
  contact: z
    .object({
      formTitle: z.string().optional(),
      formIntro: z.string().optional(),
      emailTitle: z.string().optional(),
      phoneTitle: z.string().optional(),
      /** Heading over the address. */
      studioTitle: z.string().optional(),
      hoursTitle: z.string().optional(),
      bookTitle: z.string().optional(),
      bookBody: z.string().optional(),
    })
    .optional(),
  book: z
    .object({
      expectTitle: z.string().optional(),
      expect: z.array(step).optional(),
      /** Label before company.booking.duration. */
      duration: z.string().optional(),
      /** Beside the button to the scheduler, when it isn't embedded. */
      chooseBody: z.string().optional(),
      /** The button to the scheduler's booking page. */
      choose: z.string().optional(),
      /** Spoken title of the embedded scheduler. */
      schedulerTitle: z.string().optional(),
      /** Shown when company.yaml has no scheduler. */
      noScheduler: z.string().optional(),
    })
    .optional(),
  footer: z
    .object({
      statement: z.string().optional(),
      studio: z.string().optional(),
      pages: z.string().optional(),
      guides: z.string().optional(),
      social: z.string().optional(),
      privacy: z.string().optional(),
    })
    .optional(),
  form: z
    .object({
      name: z.string().optional(),
      email: z.string().optional(),
      company: z.string().optional(),
      website: z.string().optional(),
      service: z.string().optional(),
      notSure: z.string().optional(),
      budget: z.string().optional(),
      timeline: z.string().optional(),
      message: z.string().optional(),
      submit: z.string().optional(),
      /** Under the form. */
      reply: z.string().optional(),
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

import { z } from "astro/zod";

import { blogTextSchema } from "./blog-text-schema";

const step = z.object({ title: z.string(), body: z.string() });

/**
 * The wording the library's components use: interface labels, headings and
 * button text, and the wording that depends on the trade. Lives in
 * src/content/<locale>/text.yaml. Every key and group can be left out: the
 * library's locale packs (./packs/) fill it in, in the owner's first person
 * ("I"), since a site built on this library speaks for one person.
 * The wording is used as written, so company facts such as the owner's name,
 * the city or the phone number are spelled out. Some keys are a label the
 * component puts beside a value, such as `services.usually` before a
 * service's price range.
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
  /** The "Text me" button. */
  textMe: z.string().optional(),
  /** Spoken label of a link that opens a text to the phone number. */
  textPhone: z.string().optional(),
  /** Spoken label of a link that calls the phone number. */
  callPhone: z.string().optional(),
  /** Short label for calling, e.g. "Call". */
  callShort: z.string().optional(),
  /** Label before the phone number, e.g. "Text or call". */
  textOrCall: z.string().optional(),
  bookOnline: z.string().optional(),
  requestService: z.string().optional(),
  switchToDark: z.string().optional(),
  switchToLight: z.string().optional(),
  photoPlaceholder: z.string().optional(),
  starsLabel: z.string().optional(),
  availability: z
    .object({
      /** Label before availability.updated, e.g. "Updated". */
      updated: z.string().optional(),
    })
    .optional(),
  hero: z
    .object({
      title: z.string().optional(),
      /** The hero's title when company.yaml names no owner. */
      titleNoOwner: z.string().optional(),
      intro: z.string().optional(),
      /** Link to call, shown beside "Text me". */
      orCall: z.string().optional(),
      /** Closing line above the signature in HeroNoteSection. */
      signoff: z.string().optional(),
      photoAlt: z.string().optional(),
      /** Describes the shot for the portrait placeholder until a photo is set. */
      photoBrief: z.string().optional(),
    })
    .optional(),
  owner: z
    .object({
      title: z.string().optional(),
      credentials: z.string().optional(),
    })
    .optional(),
  credentials: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      bonded: z.string().optional(),
      /** Under a platform's score, e.g. "214 reviews on {platform}". `{count}` and `{platform}` are filled in. */
      ratingCount: z.string().optional(),
      /** Under a platform's score without a review count, e.g. "on {platform}". */
      ratingOn: z.string().optional(),
      /** Years in business, from company.yaml's founded. */
      years: z.string().optional(),
      /** Heading over company.yaml's affiliations. */
      memberOf: z.string().optional(),
      /** Heading over the titles of company.yaml's guarantees. */
      promises: z.string().optional(),
    })
    .optional(),
  promises: z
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
  services: z
    .object({
      title: z.string().optional(),
      seeAll: z.string().optional(),
      /** Label before a price range in running text, e.g. "Usually". */
      usually: z.string().optional(),
      /** Shown instead of a price for a service without priceRange. */
      priceOnSite: z.string().optional(),
      /** Says the ranges are typical, not quotes. */
      note: z.string().optional(),
      detail: z
        .object({
          price: z.string().optional(),
          signs: z.string().optional(),
          related: z.string().optional(),
          textAbout: z.string().optional(),
          textAboutBody: z.string().optional(),
          /** Follows the service's name in the photo placeholder. */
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
      title: z.string().optional(),
      listTitle: z.string().optional(),
      /** The lead rating in a sentence, from the first of company.yaml's ratings. */
      summary: z.string().optional(),
      leave: z.string().optional(),
      readMore: z.string().optional(),
    })
    .optional(),
  cta: z
    .object({
      textCard: z
        .object({
          title: z.string().optional(),
          intro: z.string().optional(),
          /** An example of a good first text, shown in a message bubble. */
          example: z.string().optional(),
          /** Spoken label for the example bubble. */
          exampleLabel: z.string().optional(),
          /** CtaTextCardSection's title without contact.sms. */
          titleNoText: z.string().optional(),
          /** CtaTextCardSection's intro without contact.sms. */
          introNoText: z.string().optional(),
        })
        .optional(),
      plain: z
        .object({
          title: z.string().optional(),
          intro: z.string().optional(),
          textOrCall: z.string().optional(),
          /** CtaPlainSection's label above the number without contact.sms. */
          call: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  specials: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      /** Label before an expiry date. */
      expires: z.string().optional(),
    })
    .optional(),
  areas: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      mapTitle: z.string().optional(),
      postalCodesCovered: z.string().optional(),
    })
    .optional(),
  contact: z
    .object({
      textTitle: z.string().optional(),
      textBody: z.string().optional(),
      callTitle: z.string().optional(),
      /** Under "Call" when emergency service is off. */
      callBody: z.string().optional(),
      emailTitle: z.string().optional(),
      emailBody: z.string().optional(),
      hours: z.string().optional(),
      /** Heading over the address. */
      base: z.string().optional(),
      mapTitle: z.string().optional(),
      formTitle: z.string().optional(),
      formIntro: z.string().optional(),
      /** Heading over the messaging apps (WhatsApp, Messenger…), when contact sets any. */
      messageTitle: z.string().optional(),
      messageBody: z.string().optional(),
    })
    .optional(),
  /** Labels of the ContactLinks buttons, one per channel. */
  contactLinks: z
    .object({
      call: z.string().optional(),
      text: z.string().optional(),
      whatsapp: z.string().optional(),
      messenger: z.string().optional(),
      instagram: z.string().optional(),
      email: z.string().optional(),
      /** The message a WhatsApp link opens with, ready to send. */
      whatsappMessage: z.string().optional(),
    })
    .optional(),
  faq: z
    .object({
      title: z.string().optional(),
      all: z.string().optional(),
    })
    .optional(),
  footer: z
    .object({
      signoff: z.string().optional(),
      signoffBody: z.string().optional(),
      reach: z.string().optional(),
      hours: z.string().optional(),
      pages: z.string().optional(),
      privacy: z.string().optional(),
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
      details: z.string().optional(),
      textBack: z.string().optional(),
      submit: z.string().optional(),
      /** Under the form. The phone number in it becomes a link. */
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

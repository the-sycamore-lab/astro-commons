import { z } from "astro/zod";

const step = z.object({ title: z.string(), body: z.string() });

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
          serviceAreas: z.string().optional(),
          reviews: z.string().optional(),
          about: z.string().optional(),
          faq: z.string().optional(),
          contact: z.string().optional(),
          home: z.string().optional(),
          works: z.string().optional(),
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
  reviews: z
    .object({
      leave: z.string().optional(),
      grid: z
        .object({
          title: z.string().optional(),
        })
        .optional(),
      spotlight: z
        .object({
          title: z.string().optional(),
        })
        .optional(),
      readMore: z.string().optional(),
      readOn: z.string().optional(),
      date: z.string().optional(),
    })
    .optional(),
  switchToDark: z.string().optional(),
  switchToLight: z.string().optional(),
  photoPlaceholder: z.string().optional(),
  starsLabel: z.string().optional(),
  specials: z
    .object({
      seeAll: z.string().optional(),
      title: z.string().optional(),
      intro: z.string().optional(),
      expires: z.string().optional(),
      claim: z.string().optional(),
    })
    .optional(),
  footer: z
    .object({
      years: z.string().optional(),
      facts: z.string().optional(),
      allAreas: z.string().optional(),
      getInTouch: z.string().optional(),
      rights: z.string().optional(),
      privacy: z.string().optional(),
      sitemap: z.string().optional(),
    })
    .optional(),
  ratedValue: z.string().optional(),
  ratingAverage: z.string().optional(),
  byNeighbors: z.string().optional(),
  fromReviews: z.string().optional(),
  reviewCount: z.string().optional(),
  onSource: z.string().optional(),
  yearsServingCity: z.string().optional(),
  yearsInCity: z.string().optional(),
  yearsInBusiness: z.string().optional(),
  licensedEmployees: z.string().optional(),
  open247: z.string().optional(),
  sameDayService: z.string().optional(),
  priceAgreed: z.string().optional(),
  hero: z
    .object({
      form: z
        .object({
          title: z.string().optional(),
          requestTitle: z.string().optional(),
        })
        .optional(),
      livery: z
        .object({
          title: z.string().optional(),
        })
        .optional(),
      picker: z
        .object({
          title: z.string().optional(),
          question: z.string().optional(),
          zip: z.string().optional(),
          next: z.string().optional(),
          ratherTalk: z.string().optional(),
          photoAlt: z.string().optional(),
          /** Describes the shot for the hero photo placeholder until a photo is set. */
          photoBrief: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  trust: z
    .object({
      credentials: z.string().optional(),
      since: z.string().optional(),
      stars: z.string().optional(),
      bonded: z.string().optional(),
      /** Put after a platform's review count, e.g. "1,840 reviews". */
      reviews: z.string().optional(),
      ratings: z.string().optional(),
      certifications: z.string().optional(),
      guarantees: z.string().optional(),
    })
    .optional(),
  ledger: z
    .object({
      facts: z.string().optional(),
      founded: z.string().optional(),
      jobs: z.string().optional(),
      staff: z.string().optional(),
      memberOf: z.string().optional(),
      familyOwned: z.string().optional(),
    })
    .optional(),
  cta: z
    .object({
      emergency: z
        .object({
          title: z.string().optional(),
          /** CtaEmergencySection's title when emergency service is off. */
          readyTitle: z.string().optional(),
          /** CtaEmergencySection's text when emergency service is off. */
          readyBody: z.string().optional(),
        })
        .optional(),
      split: z
        .object({
          emergencyTitle: z.string().optional(),
          waitTitle: z.string().optional(),
          emergencyBody: z.string().optional(),
          bookBody: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  services: z
    .object({
      title: z.string().optional(),
      indexTitle: z.string().optional(),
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
      categoriesTitle: z.string().optional(),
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
  /** Plural noun phrase for the people on staff, e.g. "licensed plumbers". */
  staff: z.string().optional(),
  areas: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      mapTitle: z.string().optional(),
      zipCodesCovered: z.string().optional(),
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
  /** Labels of the buttons that start a conversation; other platforms use their `label` from company.yaml. */
  contactLinks: z
    .object({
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
  faq: z
    .object({
      title: z.string().optional(),
      all: z.string().optional(),
    })
    .optional(),
  financing: z
    .object({
      ask: z.string().optional(),
    })
    .optional(),
  guarantees: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      photoAlt: z.string().optional(),
      photoBrief: z.string().optional(),
    })
    .optional(),
  membership: z
    .object({
      cancel: z.string().optional(),
      join: z.string().optional(),
      body: z.string().optional(),
    })
    .optional(),
  process: z
    .object({
      title: z.string().optional(),
      steps: z.array(step).optional(),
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
      zip: z.string().optional(),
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

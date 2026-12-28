import { z } from "astro/zod";

import { blogTextSchema } from "./blog-text-schema";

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
  nav: group({
    links: group({
      services: key(),
      specials: key(),
      serviceAreas: key(),
      reviews: key(),
      about: key(),
      faq: key(),
      contact: key(),
      home: key(),
      works: key(),
      blog: key(),
    }),
    main: key(),
    footer: key(),
    breadcrumb: key(),
    language: key(),
    /** Label of the header's menu of service lines and their services. */
    serviceLines: key(),
    allServices: key(),
  }),
  skipToContent: key(),
  menu: key(),
  logoHome: key(),
  callPhone: key(),
  bookOnline: key(),
  /** Book buttons when company.yaml has no booking.url: they go to the booking form. */
  bookVisit: key(),
  switchToDark: key(),
  switchToLight: key(),
  photoPlaceholder: key(),
  starsLabel: key(),
  /** Names of the two service lines in services/*.md `lines`. */
  lines: group({
    residential: key(),
    commercial: key(),
  }),
  status: group({
    open247: key(),
    sameDay: key(),
    onTheRoad: key(),
  }),
  stats: group({
    label: key(),
    techsOnRoad: key(),
    averageArrival: key(),
    jobsThisYear: key(),
    technicians: key(),
    rating: key(),
    founded: key(),
    license: key(),
    insured: key(),
  }),
  /** Labels in the stats sections' ratings row and credentials board. */
  credentials: group({
    label: key(),
    ratings: key(),
    /** Beside each platform's score; `{count}` is its number of reviews. */
    reviewCount: key(),
    bonded: key(),
    /** The value beside `bonded` when credentials.bonded is true. */
    bondedYes: key(),
    certifications: key(),
    affiliations: key(),
    guarantees: key(),
  }),
  hero: group({
    booking: group({
      title: key(),
      formTitle: key(),
    }),
    board: group({
      title: key(),
    }),
  }),
  booking: group({
    title: key(),
    intro: key(),
    phoneTitle: key(),
    phoneBody: key(),
    steps: group({
      job: key(),
      when: key(),
      who: key(),
    }),
  }),
  form: group({
    line: key(),
    name: key(),
    phone: key(),
    email: key(),
    address: key(),
    postalCode: key(),
    service: key(),
    somethingElse: key(),
    freeEstimate: key(),
    date: key(),
    /** Arrival windows offered when company.yaml has no dispatch.windows. */
    window: group({
      label: key(),
      any: key(),
      morning: key(),
      afternoon: key(),
      evening: key(),
    }),
    details: key(),
    smsConsent: key(),
    callback: key(),
    submit: key(),
    notification: group({
      subject: key(),
      from: key(),
    }),
  }),
  services: group({
    title: key(),
    seeAll: key(),
    priceFrom: key(),
    freeEstimate: key(),
    linesLabel: key(),
    detail: group({
      signs: key(),
      related: key(),
      available247: key(),
      book: key(),
      photoBrief: key(),
      priceStartingAt: key(),
      offeredFor: key(),
    }),
  }),
  works: group({
    title: key(),
    intro: key(),
    seeAll: key(),
    readStory: key(),
    /** WorksSection's title on a service page. */
    serviceTitle: key(),
    /** WorksSection's title on an area page. */
    areaTitle: key(),
    play: key(),
  }),
  blog: blogTextSchema.optional(),
  commercial: group({
    accounts: key(),
    servicesTitle: key(),
    sectorsTitle: key(),
  }),
  reviews: group({
    title: key(),
    readMore: key(),
    readOn: key(),
    leave: key(),
    date: key(),
  }),
  ratingAverage: key(),
  fromReviews: key(),
  reviewCount: key(),
  onSource: key(),
  process: group({
    title: key(),
    steps: z.array(step).optional(),
  }),
  membership: group({
    join: key(),
    cancel: key(),
    body: key(),
    perk: key(),
    member: key(),
    standard: key(),
    included: key(),
    notIncluded: key(),
  }),
  financing: group({
    ask: key(),
    term: key(),
    rate: key(),
    note: key(),
  }),
  guarantees: group({
    title: key(),
    intro: key(),
  }),
  areas: group({
    title: key(),
    intro: key(),
    mapTitle: key(),
    postalCodesCovered: key(),
    postalCodeCount: key(),
    homeBase: key(),
  }),
  contact: group({
    callOrText: key(),
    sendText: key(),
    hours: key(),
    office: key(),
    email: key(),
    mapTitle: key(),
  }),
  /** Buttons of ContactLinks, one per channel in company.yaml contact. */
  contactLinks: group({
    call: key(),
    text: key(),
    whatsapp: key(),
    messenger: key(),
    instagram: key(),
    email: key(),
    /** The message WhatsApp opens with, ready to send. */
    whatsappMessage: key(),
  }),
  faq: group({
    title: key(),
    all: key(),
  }),
  team: group({
    title: key(),
    portrait: key(),
    since: key(),
  }),
  specials: group({
    seeAll: key(),
    title: key(),
    intro: key(),
    expires: key(),
    claim: key(),
  }),
  footer: group({
    office: key(),
    allAreas: key(),
    getInTouch: key(),
    rights: key(),
    privacy: key(),
    sitemap: key(),
  }),
  cta: group({
    dispatch: group({
      title: key(),
      /** CtaDispatchSection's title when emergency service is off. */
      readyTitle: key(),
      /** CtaDispatchSection's text when emergency service is off. */
      readyBody: key(),
    }),
    lines: group({
      residentialTitle: key(),
      residentialBody: key(),
      commercialTitle: key(),
      commercialBody: key(),
    }),
  }),
});

export type Text = z.output<typeof textSchema>;

/** A group of wording keys, every one of them optional. */
function group<T extends z.ZodRawShape>(
  shape: T,
): z.ZodOptional<z.ZodObject<T>> {
  return z.object(shape).optional();
}

function key(): z.ZodOptional<z.ZodString> {
  return z.string().optional();
}

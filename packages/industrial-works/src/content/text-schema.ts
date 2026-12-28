import { z } from "astro/zod";

import { blogTextSchema } from "./blog-text-schema";
import {
  capabilitiesTextSchema,
  qualityTextSchema,
} from "./capabilities-text-schema";

/**
 * The wording the library's components use: interface labels, headings and
 * button text, and the copy each company words differently. Lives in
 * src/content/<locale>/text.yaml. Every key and group can be left out: the
 * library's locale packs (./packs/) fill it in, in the company's voice ("we").
 * The wording is used as written, so company facts such as its name are
 * spelled out. Some keys are a label the component puts beside a value, such
 * as `products.detail.leadTime` before a product's lead time.
 */
export const textSchema = z.object({
  nav: z
    .object({
      links: z
        .object({
          capabilities: z.string().optional(),
          products: z.string().optional(),
          quality: z.string().optional(),
          customers: z.string().optional(),
          works: z.string().optional(),
          blog: z.string().optional(),
          about: z.string().optional(),
          faq: z.string().optional(),
          contact: z.string().optional(),
          enquiry: z.string().optional(),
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
  /** The button that leads to the enquiry form. */
  enquire: z.string().optional(),
  /** Spoken label of a call button that shows only its icon. `{phone}` is the number. */
  callPhone: z.string().optional(),
  /** A part's drawing number. `{number}` is its place in the catalogue, e.g. 0142. */
  drawingNumber: z.string().optional(),
  switchToDark: z.string().optional(),
  switchToLight: z.string().optional(),
  /** Before the alt text on a photo that has no `src` yet. */
  photoPlaceholder: z.string().optional(),
  /** Spoken label of a row of stars. `{score}` is the rating, e.g. 4.9. */
  stars: z.string().optional(),
  hero: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      /** Field names of the facts in HeroSpecSection's title block. */
      spec: z
        .object({
          /** Before the year in company.founded. */
          founded: z.string().optional(),
          /** Before the city the company works in. */
          location: z.string().optional(),
          /** Before the company's first certification. */
          certified: z.string().optional(),
          /** Before the first line of company.hours. */
          hours: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  products: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      seeAll: z.string().optional(),
      /** Under a category's name. `{count}` is its number of products. */
      count: z.string().optional(),
      /** Under a category's name when it holds one product. */
      countOne: z.string().optional(),
      /** FeaturedProductsSection's heading and intro. */
      featured: z
        .object({
          title: z.string().optional(),
          intro: z.string().optional(),
        })
        .optional(),
      detail: z
        .object({
          /** Label before a product's SKU. */
          sku: z.string().optional(),
          highlights: z.string().optional(),
          specs: z.string().optional(),
          /** Label before a product's minimum order. */
          minimumOrder: z.string().optional(),
          /** Label before a product's lead time. */
          leadTime: z.string().optional(),
          downloads: z.string().optional(),
          related: z.string().optional(),
          /** The button to the enquiry form with the product filled in. */
          enquire: z.string().optional(),
          /** Spoken label of a gallery thumbnail. `{number}` is its place. */
          showImage: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  capabilities: capabilitiesTextSchema.optional(),
  quality: qualityTextSchema.optional(),
  customers: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      seeAll: z.string().optional(),
      /** The heading of customers with no `group`, when others have one. */
      otherGroup: z.string().optional(),
    })
    .optional(),
  works: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      seeAll: z.string().optional(),
      /** Link from a job's card to its story on /works. */
      readStory: z.string().optional(),
      /** WorksSection's title on a product page. */
      productTitle: z.string().optional(),
      /** Spoken label of an embedded video's play button, before its title. */
      play: z.string().optional(),
    })
    .optional(),
  blog: blogTextSchema.optional(),
  /** Over company.stats. */
  stats: z
    .object({
      title: z.string().optional(),
    })
    .optional(),
  /** Over company.strengths. */
  strengths: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
    })
    .optional(),
  /** Over company.equipment. */
  equipment: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
    })
    .optional(),
  /** Over company.process. */
  process: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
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
      /** Label before company.exportMarkets. */
      exportMarkets: z.string().optional(),
      /** Heading over company.guarantees. */
      guarantees: z.string().optional(),
    })
    .optional(),
  /** The buttons for each way to reach the company (ContactLinks). */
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
      /** CtaRfqSection's headline and intro. */
      rfq: z
        .object({
          title: z.string().optional(),
          intro: z.string().optional(),
        })
        .optional(),
      /** CtaTwoViewSection: the headline, then the quote and the call panels. */
      twoView: z
        .object({
          title: z.string().optional(),
          quoteTitle: z.string().optional(),
          quoteBody: z.string().optional(),
          callTitle: z.string().optional(),
          callBody: z.string().optional(),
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
  /** EnquirySection, the body of the /enquiry page. */
  enquiry: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
    })
    .optional(),
  /** ContactSection, the body of the /contact page. */
  contact: z
    .object({
      addressTitle: z.string().optional(),
      phoneTitle: z.string().optional(),
      faxTitle: z.string().optional(),
      emailTitle: z.string().optional(),
      hoursTitle: z.string().optional(),
      /** Spoken title of the embedded map. */
      mapTitle: z.string().optional(),
    })
    .optional(),
  footer: z
    .object({
      /** The title block's field name before the company's name. */
      drawnBy: z.string().optional(),
      company: z.string().optional(),
      pages: z.string().optional(),
      social: z.string().optional(),
      privacy: z.string().optional(),
    })
    .optional(),
  form: z
    .object({
      name: z.string().optional(),
      company: z.string().optional(),
      email: z.string().optional(),
      phone: z.string().optional(),
      product: z.string().optional(),
      quantity: z.string().optional(),
      material: z.string().optional(),
      /** The field for a link to the customer's drawings or models. */
      drawingsUrl: z.string().optional(),
      /** Under the drawings field: where the files can be shared from. */
      drawingsHint: z.string().optional(),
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

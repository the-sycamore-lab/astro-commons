import { z } from "astro/zod";

import { blogTextSchema } from "./blog-text-schema";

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
          products: z.string().optional(),
          customers: z.string().optional(),
          blog: z.string().optional(),
          about: z.string().optional(),
          faq: z.string().optional(),
          contact: z.string().optional(),
          enquiry: z.string().optional(),
          home: z.string().optional(),
        })
        .optional(),
      /** The first entry of the header's products menu, to the products page. */
      allProducts: z.string().optional(),
      /** The products menu's and footer's link to the featured products. */
      hotItems: z.string().optional(),
      main: z.string().optional(),
      footer: z.string().optional(),
      breadcrumb: z.string().optional(),
      language: z.string().optional(),
    })
    .optional(),
  skipToContent: z.string().optional(),
  menu: z.string().optional(),
  logoHome: z.string().optional(),
  /** The button that leads to the request form. */
  enquire: z.string().optional(),
  /** Label of the phone number, as the line customers call. */
  hotline: z.string().optional(),
  /** Spoken label of a call button that shows only its icon. `{phone}` is the number. */
  callPhone: z.string().optional(),
  switchToDark: z.string().optional(),
  switchToLight: z.string().optional(),
  /** Before the alt text on a photo that has no `src` yet. */
  photoPlaceholder: z.string().optional(),
  hero: z
    .object({
      title: z.string().optional(),
      /** Set after `title` in the brand color, e.g. "made in Hong Kong". */
      highlight: z.string().optional(),
      intro: z.string().optional(),
      /** The button to the products page. */
      browse: z.string().optional(),
    })
    .optional(),
  products: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      seeAll: z.string().optional(),
      /** Over a category's name. `{count}` is its number of products. */
      count: z.string().optional(),
      /** Over a category's name when it holds one product. */
      countOne: z.string().optional(),
      /** FeaturedProductsSection's heading, intro and link to every product. */
      featured: z
        .object({
          title: z.string().optional(),
          intro: z.string().optional(),
          seeAll: z.string().optional(),
        })
        .optional(),
      /** ProductListSection, the body of a category's page. */
      category: z
        .object({
          /** Over the category's highlights. */
          highlights: z.string().optional(),
          /** Over the category's products. */
          products: z.string().optional(),
          /** Over the links to the other categories. */
          others: z.string().optional(),
        })
        .optional(),
      detail: z
        .object({
          /** Label of a product's SKU, e.g. "Model". */
          sku: z.string().optional(),
          highlights: z.string().optional(),
          specs: z.string().optional(),
          /** Label before a product's minimum order. */
          minimumOrder: z.string().optional(),
          /** Label before a product's lead time. */
          leadTime: z.string().optional(),
          downloads: z.string().optional(),
          /** Over the products related to this one. */
          related: z.string().optional(),
          /** Spoken label of a gallery thumbnail. `{number}` is its place, `{total}` the number of photos. */
          showImage: z.string().optional(),
          /** The link on the large photo to the photo at full size. */
          openFull: z.string().optional(),
        })
        .optional(),
      /** The quote panel beside a product's description. */
      quote: z
        .object({
          title: z.string().optional(),
          body: z.string().optional(),
          /** What to put in a request, one line each. */
          include: z.array(z.string()).optional(),
          /** Before the button to the request form. */
          or: z.string().optional(),
          /** The button to the request form with the product filled in. */
          action: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  /** The partners: customers.yaml. */
  customers: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      seeAll: z.string().optional(),
      /** The heading of partners with no `group`, when others have one. */
      otherGroup: z.string().optional(),
    })
    .optional(),
  /** The posts in blog/. */
  blog: blogTextSchema.optional(),
  /** Over company.stats, for screen readers. */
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
  /** Over company.commitment. */
  commitment: z
    .object({
      title: z.string().optional(),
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
      hotline: z
        .object({
          /** Over the number. */
          title: z.string().optional(),
          /** The headline in place of the number when contact has no phone. */
          titleWithoutPhone: z.string().optional(),
          /** Under the headline when contact has no phone. */
          introWithoutPhone: z.string().optional(),
          /** The button to the contact page. */
          action: z.string().optional(),
        })
        .optional(),
      band: z
        .object({
          title: z.string().optional(),
          intro: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  faq: z
    .object({
      title: z.string().optional(),
      intro: z.string().optional(),
      all: z.string().optional(),
    })
    .optional(),
  /** EnquirySection, the body of the /enquiry page. */
  enquiry: z
    .object({
      /** Over the visitor's name, company and contact details. */
      detailsTitle: z.string().optional(),
      /** Over the product and what to make. */
      jobTitle: z.string().optional(),
      /** The panel beside the form, with the hotline. */
      asideTitle: z.string().optional(),
      asideBody: z.string().optional(),
    })
    .optional(),
  /** ContactSection, the body of the /contact page. */
  contact: z
    .object({
      addressTitle: z.string().optional(),
      phoneTitle: z.string().optional(),
      faxTitle: z.string().optional(),
      emailTitle: z.string().optional(),
      /** Label of the address quote requests go to, when it isn't contact.email. */
      quoteEmailTitle: z.string().optional(),
      hoursTitle: z.string().optional(),
      /** Spoken title of the embedded map. */
      mapTitle: z.string().optional(),
      /** The link under the address to the company's place on a map. */
      openMap: z.string().optional(),
      /** Over the request form beside the map. */
      formTitle: z.string().optional(),
    })
    .optional(),
  footer: z
    .object({
      products: z.string().optional(),
      company: z.string().optional(),
      contact: z.string().optional(),
      social: z.string().optional(),
      privacy: z.string().optional(),
      /** After the company's name in the copyright line. */
      rights: z.string().optional(),
    })
    .optional(),
  form: z
    .object({
      name: z.string().optional(),
      company: z.string().optional(),
      email: z.string().optional(),
      phone: z.string().optional(),
      product: z.string().optional(),
      material: z.string().optional(),
      colors: z.string().optional(),
      size: z.string().optional(),
      quantity: z.string().optional(),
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

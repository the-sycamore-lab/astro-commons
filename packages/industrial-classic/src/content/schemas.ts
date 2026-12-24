/**
 * Data shapes for the collections this library defines itself: the company,
 * product categories (the shared schema with a badge, a note and highlights)
 * and FAQs (products and customers use the shared schemas of
 * business-schemas). A client can `.extend()` these, and can change a default
 * with `.default()` so it no longer has to fill a field in. Wording is the
 * exception: its shape is in ./text-schema.ts and its defaults in the locale
 * packs in ./packs/, so they can differ per language.
 *
 * Optional fields (`.optional()`) can be left out; every element that shows
 * them is then left out too, along with any label or sentence built around them.
 */
import {
  contactSchema,
  hoursSchema,
  productCategorySchema,
  statSchema,
} from "@sycamore-lab/astro-business-schemas/content";
import { z } from "astro/zod";

const imageSlot = z.object({
  /** Leave out until the photo exists; templates show a labelled placeholder. */
  src: z.string().optional(),
  alt: z.string(),
});

/** A figure that counts a collection: "42+" from 42 products and a "+" suffix. */
const countedStat = z.object({
  count: z.enum(["products", "customers"]),
  /** Written after the count, e.g. "+". */
  suffix: z.string().optional(),
  label: z.string(),
});

/** What is true about the manufacturer. Lives in src/content/company.yaml. */
export const companySchema = z.object({
  name: z.string(),
  legalName: z.string().optional(),
  /** One line under the name: the page title, the footer, the hotline band's eyebrow. */
  tagline: z.string().optional(),
  description: z.string(),
  /** The year the company was founded. */
  founded: z.number().optional(),
  /**
   * schema.org type, e.g. "Organization", "LocalBusiness"… Left out, it is
   * "LocalBusiness" when the company sets an address and hours, else
   * "Organization".
   */
  businessType: z.string().optional(),
  logo: z.object({
    /** The company's name as the header sets it, and the logo's spoken name. */
    text: z.string(),
    /**
     * Path to an SVG logo in public/, e.g. /logo.svg. Without it the header
     * sets `text` as a wordmark.
     */
    svg: z.string().optional(),
    /** The SVG's width divided by its height, e.g. 1 for a square mark, 4.2 for a wide wordmark. */
    ratio: z.number().default(1),
    /**
     * Paint the SVG in the theme's ink, so one file works in light and dark
     * mode: only its shape is used. Set false to show a multi-color file as it is.
     */
    monochrome: z.boolean().default(true),
    /** The SVG already spells the name, so the header doesn't set `text` beside it. */
    wordmark: z.boolean().default(false),
  }),
  /**
   * The picture shown when a page is shared (Open Graph) and with the business
   * in search results: a path in public/ ("/images/share.jpg") or a full URL,
   * ideally 1200×630. A page can pass its own to the layout.
   */
  image: z.string().optional(),
  /** The photo beside the home page's headline: a press, a roll of labels, a finished job. */
  heroImage: imageSlot.optional(),
  /** The photo behind the hotline band (CtaHotlineSection), darkened under its text. */
  hotlineImage: imageSlot.optional(),
  contact: contactSchema,
  hours: hoursSchema.optional(),
  /** Figures shown as a row of big numbers, e.g. "20+ Years of label printing". */
  stats: z.array(z.union([statSchema, countedStat])).default([]),
  /** Reasons to buy from the company, each with the name of an icon. */
  strengths: z
    .array(
      z.object({
        title: z.string(),
        body: z.string(),
        icon: z.string().optional(),
      }),
    )
    .default([]),
  /** The wide photo over the strengths. */
  strengthsImage: imageSlot.optional(),
  /** Photos of the company at work, beside the about page's text. */
  photos: z.array(imageSlot).default([]),
  /** A wide photo of the shop floor, set beside the equipment's title and intro. */
  equipmentImage: imageSlot.optional(),
  /** The machines the company works with, each with a photo. */
  equipment: z
    .array(
      z.object({
        name: z.string(),
        detail: z.string().optional(),
        image: imageSlot.optional(),
      }),
    )
    .default([]),
  /** The company's promise, a line each, set large and centered by CommitmentSection. */
  commitment: z.array(z.string()).default([]),
  enquiry: z
    .object({
      /**
       * Where quote requests go, when it isn't contact.email: the request form
       * sends to it, and the quote panels show it.
       */
      email: z.string().optional(),
      /** Choices for the request form's quantity field; free text without them. */
      quantities: z.array(z.string()).default([]),
    })
    .prefault({}),
  /** Profiles linked from the footer, e.g. { label: Facebook, url: … }. */
  social: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
});

/**
 * A group of products, e.g. "Label & sticker printing". One Markdown file per
 * category in src/content/product-categories/, its introduction as the body.
 */
export const classicProductCategorySchema = productCategorySchema.extend({
  /** A short word on the category's card, e.g. "Most popular". */
  badge: z.string().optional(),
  /** Small print under the category's photo on its page. */
  note: z.string().optional(),
  /** The kinds of product or service the category offers, listed on its page. */
  highlights: z
    .array(z.object({ title: z.string(), body: z.string().optional() }))
    .default([]),
});

export const faqSchema = z.object({
  question: z.string(),
  answer: z.string(),
  /** Also show it in the home page's short FAQ. */
  home: z.boolean().default(false),
  /** Where it sits in the list: lower numbers first; equal numbers keep the file's order. */
  order: z.number().default(0),
});

export type Company = z.output<typeof companySchema>;
export type ClassicProductCategoryData = z.output<
  typeof classicProductCategorySchema
>;
export type FaqData = z.output<typeof faqSchema>;

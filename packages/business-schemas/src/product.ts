import { z } from "astro/zod";

/** A photo of a product. */
export const productImageSchema = z.object({
  /** Leave out until the photo exists; templates show a labelled placeholder. */
  src: z.string().optional(),
  alt: z.string(),
  caption: z.string().optional(),
});

/** A file visitors can download, e.g. a datasheet. */
export const productDownloadSchema = z.object({
  /** What the link says, e.g. "Datasheet (PDF)". */
  label: z.string(),
  href: z.string(),
});

/** One row of a product's specification table, e.g. { label: "Width", value: "40 mm" }. */
export const productSpecSchema = z.object({
  label: z.string(),
  value: z.string(),
});

/** A group of products, e.g. "Woven labels". */
export const productCategorySchema = z.object({
  title: z.string(),
  summary: z.string(),
  /** A photo that represents the category. */
  image: z
    .object({
      /** Leave out until the photo exists; templates show a labelled placeholder. */
      src: z.string().optional(),
      alt: z.string(),
    })
    .optional(),
  /** Lower numbers come first. */
  order: z.number().default(0),
});

/**
 * One product in a catalogue. Its description is the entry's Markdown body.
 * Products carry no price: visitors send an enquiry instead.
 */
export const productSchema = z.object({
  title: z.string(),
  summary: z.string(),
  /** Id of the product category the product belongs to. */
  category: z.string(),
  /** The manufacturer's stock-keeping code. */
  sku: z.string().optional(),
  images: z.array(productImageSchema).default([]),
  /** Short selling points, one per line. */
  highlights: z.array(z.string()).default([]),
  specs: z.array(productSpecSchema).default([]),
  /** The smallest order accepted, as visitors read it, e.g. "500 pieces". */
  minimumOrder: z.string().optional(),
  /** How long an order takes, as visitors read it, e.g. "2-3 weeks". */
  leadTime: z.string().optional(),
  downloads: z.array(productDownloadSchema).default([]),
  /** Ids of products to suggest beside this one, most relevant first. */
  related: z.array(z.string()).default([]),
  /** Featured products come first. */
  featured: z.boolean().default(false),
  /**
   * A featured product's place among the featured ones, lower numbers first.
   * Those without one follow, in catalogue order.
   */
  featuredOrder: z.number().optional(),
  /** Lower numbers come first. */
  order: z.number().default(0),
});

export type ProductImage = z.output<typeof productImageSchema>;
export type ProductDownload = z.output<typeof productDownloadSchema>;
export type ProductSpec = z.output<typeof productSpecSchema>;
export type ProductCategoryData = z.output<typeof productCategorySchema>;
export type ProductData = z.output<typeof productSchema>;

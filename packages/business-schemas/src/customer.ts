import { z } from "astro/zod";

/** A customer the business is proud to serve, for a "trusted by" strip or page. */
export const customerSchema = z.object({
  name: z.string(),
  /** Leave out until the logo exists; templates show the name instead. */
  logo: z.string().optional(),
  /** The customer's website. */
  url: z.string().optional(),
  /** A heading to list the customer under, e.g. "Retail". */
  group: z.string().optional(),
  /** Featured customers come first. */
  featured: z.boolean().default(false),
  /** Lower numbers come first; equal numbers keep the file's order. */
  order: z.number().default(0),
  /** Set when the logo is already in color, so templates don't turn it grayscale. */
  colorLogo: z.boolean().default(false),
});

export type CustomerData = z.output<typeof customerSchema>;

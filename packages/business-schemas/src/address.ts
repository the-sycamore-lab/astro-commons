import { z } from "astro/zod";

const addressPartsSchema = z.object({
  street: z.string().optional(),
  city: z.string().optional(),
  region: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string().optional(),
});

/**
 * The address in parts, or as one string when it only exists written out,
 * e.g. "12-345 Main St, Burnaby, BC V5H 0A1". A string is read as the whole
 * of `street`, so it shows on one line and no fact such as the city is taken
 * from it.
 */
export const addressSchema = z.union([
  z.string().transform((street): AddressParts => ({ street })),
  addressPartsSchema,
]);

export type Address = z.output<typeof addressSchema>;

type AddressParts = z.output<typeof addressPartsSchema>;

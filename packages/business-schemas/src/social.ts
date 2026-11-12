import { z } from "astro/zod";

export const socialSchema = z.object({
  facebook: z.string().optional(),
  instagram: z.string().optional(),
  google: z.string().optional(),
  yelp: z.string().optional(),
  nextdoor: z.string().optional(),
});

export type Social = z.output<typeof socialSchema>;

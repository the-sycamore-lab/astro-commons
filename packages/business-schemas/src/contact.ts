import { z } from "astro/zod";

import { addressSchema } from "./address";

export const contactSchema = z.object({
  phone: z.string(),
  phoneHref: z.string(),
  email: z.string(),
  sms: z.string().optional(),
  whatsapp: z.string().optional(),
  address: addressSchema.optional(),
  mapEmbed: z.string().optional(),
});

export type Contact = z.output<typeof contactSchema>;

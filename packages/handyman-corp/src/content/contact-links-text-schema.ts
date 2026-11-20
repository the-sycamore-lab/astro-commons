import { z } from "astro/zod";

/** Labels of the ContactLinks buttons, one per channel. */
export const contactLinksTextSchema = z.object({
  call: z.string().optional(),
  text: z.string().optional(),
  whatsapp: z.string().optional(),
  messenger: z.string().optional(),
  instagram: z.string().optional(),
  email: z.string().optional(),
  /** Prefilled in the WhatsApp chat the button opens. */
  whatsappMessage: z.string().optional(),
});

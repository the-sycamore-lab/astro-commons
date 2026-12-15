import { z } from "astro/zod";

import { addressSchema } from "./address";

/** A messaging platform not covered by its own field, e.g. { label: Telegram, url: https://t.me/… }. */
export const messagingChannelSchema = z.object({
  /** The platform's name as the button says it, e.g. "Telegram". */
  label: z.string(),
  /** The link that opens a conversation with the business. */
  url: z.string(),
});

export const contactSchema = z.object({
  /** The number as visitors read it, e.g. (614) 555-0142. Leave it and `phoneHref` out for a business that takes no calls. */
  phone: z.string().optional(),
  /** The phone's `tel:` link, e.g. tel:+16145550142. Set it whenever `phone` is. */
  phoneHref: z.string().optional(),
  /** The fax number as visitors read it. Search engines read it from the structured data. */
  fax: z.string().optional(),
  /** Leave it out for a business that takes no email. */
  email: z.string().optional(),
  /** The `sms:` link texts go to, e.g. sms:+16145550142. Set it to show "Text" buttons. */
  sms: z.string().optional(),
  /** The WhatsApp number in international format, digits only, e.g. 16145550142. Set it to show WhatsApp buttons. */
  whatsapp: z.string().optional(),
  /** The Facebook page's username, for a https://m.me/<page> Messenger link. */
  messenger: z.string().optional(),
  /** The Instagram handle without @, for a https://ig.me/m/<handle> direct-message link. */
  instagram: z.string().optional(),
  /** Any other platform the business answers messages on. */
  messaging: z.array(messagingChannelSchema).default([]),
  address: addressSchema.optional(),
  /** Where the business is on the map, in decimal degrees, e.g. { latitude: 39.9412, longitude: -83.0458 }. Search engines read it from the structured data. */
  geo: z.object({ latitude: z.number(), longitude: z.number() }).optional(),
  mapEmbed: z.string().optional(),
});

export type Contact = z.output<typeof contactSchema>;
export type MessagingChannel = z.output<typeof messagingChannelSchema>;

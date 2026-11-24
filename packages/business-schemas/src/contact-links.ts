import type { Contact } from "./contact";

/**
 * Every way to reach the business that `contact` sets, in the order call,
 * text, WhatsApp, Messenger, Instagram, other platforms, email. A channel
 * whose field is unset is left out.
 */
export function listContactLinks(
  contact: Contact,
  options: ContactLinkOptions = {},
): ContactLink[] {
  const links: (ContactLink | undefined)[] = [
    contact.phoneHref
      ? { channel: "call", href: contact.phoneHref }
      : undefined,
    contact.sms ? { channel: "text", href: contact.sms } : undefined,
    contact.whatsapp
      ? {
          channel: "whatsapp",
          href: getWhatsAppHref(contact.whatsapp, options.whatsappText),
        }
      : undefined,
    contact.messenger
      ? {
          channel: "messenger",
          href: `https://m.me/${encodeURIComponent(contact.messenger)}`,
        }
      : undefined,
    contact.instagram
      ? {
          channel: "instagram",
          href: `https://ig.me/m/${encodeURIComponent(contact.instagram.replace(/^@/, ""))}`,
        }
      : undefined,
    ...contact.messaging.map(({ label, url }): ContactLink => ({
      channel: "other",
      href: url,
      label,
    })),
    contact.email
      ? { channel: "email", href: `mailto:${contact.email}` }
      : undefined,
  ];
  return links.filter((link) => link !== undefined);
}

/** A https://wa.me/ link to `number`, with `text` prefilled when given. */
export function getWhatsAppHref(number: string, text?: string): string {
  const digits = number.replaceAll(/\D/g, "");
  const query = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${digits}${query}`;
}

/** A way to start a conversation, ready to render as a button or link. */
export interface ContactLink {
  channel: ContactChannel;
  href: string;
  /** The platform's name, for channels in `contact.messaging`. */
  label?: string;
}

export type ContactChannel =
  "call" | "email" | "instagram" | "messenger" | "other" | "text" | "whatsapp";

export interface ContactLinkOptions {
  /** Message to prefill in WhatsApp, e.g. "Hi, I'd like a quote". */
  whatsappText?: string;
}

import { describe, expect, it } from "vitest";

import { contactSchema } from "./contact";
import { getWhatsAppHref, listContactLinks } from "./contact-links";

const base = {
  phone: "(614) 555-0142",
  phoneHref: "tel:+16145550142",
  email: "hi@example.com",
};

describe("listContactLinks", () => {
  it("lists only call and email when nothing else is set", () => {
    const links = listContactLinks(contactSchema.parse(base));
    expect(links.map((link) => link.channel)).toEqual(["call", "email"]);
    expect(links[1]?.href).toBe("mailto:hi@example.com");
  });

  it("leaves out call and email when they are unset", () => {
    const contact = contactSchema.parse({ whatsapp: "16145550142" });
    expect(listContactLinks(contact).map((link) => link.channel)).toEqual([
      "whatsapp",
    ]);
    expect(listContactLinks(contactSchema.parse({}))).toEqual([]);
  });

  it("builds every channel that is set, in order", () => {
    const contact = contactSchema.parse({
      ...base,
      sms: "sms:+16145550142",
      whatsapp: "+1 614 555 0142",
      messenger: "acme",
      instagram: "@acme",
      messaging: [{ label: "Telegram", url: "https://t.me/acme" }],
    });
    expect(listContactLinks(contact, { whatsappText: "Hi there" })).toEqual([
      { channel: "call", href: "tel:+16145550142" },
      { channel: "text", href: "sms:+16145550142" },
      {
        channel: "whatsapp",
        href: "https://wa.me/16145550142?text=Hi%20there",
      },
      { channel: "messenger", href: "https://m.me/acme" },
      { channel: "instagram", href: "https://ig.me/m/acme" },
      { channel: "other", href: "https://t.me/acme", label: "Telegram" },
      { channel: "email", href: "mailto:hi@example.com" },
    ]);
  });
});

describe("getWhatsAppHref", () => {
  it("leaves out the query without text", () => {
    expect(getWhatsAppHref("16145550142")).toBe("https://wa.me/16145550142");
  });
});

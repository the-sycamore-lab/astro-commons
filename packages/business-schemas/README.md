# @sycamore-lab/astro-business-schemas

Zod schemas for the facts most business sites hold: contact details, address, opening hours, social profiles, past works, blog posts, products, customers, stats, review-platform ratings and credentials. Use them in the schemas of your [Astro](https://astro.build) content collections, and build the links that start a conversation with `listContactLinks`.

## Install

```sh
npm install @sycamore-lab/astro-business-schemas
```

## Usage

```ts
// src/content.config.ts
import {
  contactSchema,
  credentialsSchema,
  hoursSchema,
  ratingsSchema,
  socialSchema,
} from "@sycamore-lab/astro-business-schemas/content";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const company = defineCollection({
  loader: glob({ base: "src/content", pattern: "company.yaml" }),
  schema: z.object({
    name: z.string(),
    contact: contactSchema,
    hours: hoursSchema,
    social: socialSchema.optional(),
    ratings: ratingsSchema,
    credentials: credentialsSchema.optional(),
  }),
});

export const collections = { company };
```

`workSchema` describes one past job for a portfolio (title, summary, date, linked service and area, and `media`: images, self-hosted videos and video embeds); load it with a Markdown glob so each job's story is its body.

`postSchema` describes one blog post (title, summary, date, and optionally an author, a cover `image` with `imageAlt`, and `tags`); load it with a Markdown glob so the article is its body and the file name is its address.

`productSchema` and `productCategorySchema` describe a catalogue (a product has no price: visitors send an enquiry), `customerSchema` a customer for a "trusted by" strip and `statSchema` a figure such as "35+ years in business". A work can link to a `product`, a `customer` and an `industry`; `contactSchema` has an optional `fax`. From `/server`, `pickRelatedProducts`, `countProductsByCategory`, `assertProductCategories` and `getEnquiryHref` build the views of a catalogue; pass them product ids without the locale prefix.

Each schema is a plain Zod schema, so you can `.extend()` it with your own fields. Their fields are in `src/`.

`contact.address` is written in parts (`street`, `city`, `region`, `postalCode`, `country`) or, when the address only exists written out, as one string: `address: 12-345 Main St, Burnaby, BC V5H 0A1`. A string is read as the whole of `street`. `contact.geo` (`latitude`, `longitude` in decimal degrees) places the business on the map for search engines.

Every field of `contactSchema` is optional, `phone` (with its `phoneHref`) and `email` included: a business sets the channels it answers on, and whatever shows an unset one should leave it out.

## Contact links

`listContactLinks(contact, { whatsappText })`, from `/server`, turns a parsed `contact` into every way to reach the business that it sets, in the order call, text, WhatsApp, Messenger, Instagram, other platforms, email. Each link has a `channel`, an `href` (`tel:`, `sms:`, `https://wa.me/<digits>?text=…`, `https://m.me/<page>`, `https://ig.me/m/<handle>`, `mailto:`) and, for a platform in `contact.messaging`, its `label`. A channel whose field is unset is left out.

```astro
---
import { listContactLinks } from "@sycamore-lab/astro-business-schemas/server";

const links = listContactLinks(company.contact, {
  whatsappText: "Hi, I'd like a quote",
});
---

{links.map((link) => (
  <a href={link.href}>{link.label ?? link.channel}</a>
))}
```

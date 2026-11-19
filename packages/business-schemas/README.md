# @sycamore-lab/astro-business-schemas

Zod schemas for the facts most business sites hold: contact details, address, opening hours, social profiles and past works. Use them in the schemas of your [Astro](https://astro.build) content collections.

## Install

```sh
npm install @sycamore-lab/astro-business-schemas
```

## Usage

```ts
// src/content.config.ts
import {
  contactSchema,
  hoursSchema,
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
  }),
});

export const collections = { company };
```

`workSchema` describes one past job for a portfolio (title, summary, date, linked service and area, and `media`: images, self-hosted videos and video embeds); load it with a Markdown glob so each job's story is its body.

Each schema is a plain Zod schema, so you can `.extend()` it with your own fields. Their fields are in `src/`.

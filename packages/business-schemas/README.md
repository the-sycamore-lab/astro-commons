# @sycamore-lab/business-schemas

Zod schemas for the facts most business sites hold: contact details, address, opening hours and social profiles. Use them in the schemas of your [Astro](https://astro.build) content collections.

## Install

```sh
npm install @sycamore-lab/business-schemas
```

Requires Astro 7. The package ships TypeScript source, which your Astro build compiles.

## Usage

```ts
// src/content.config.ts
import {
  contactSchema,
  hoursSchema,
  socialSchema,
} from "@sycamore-lab/business-schemas/content";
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

Each schema is a plain Zod schema, so you can `.extend()` it with your own fields. Their fields are in `src/`.

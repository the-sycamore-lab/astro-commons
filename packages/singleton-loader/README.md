# @sycamore/singleton-loader

An [Astro](https://astro.build) content loader that reads one YAML file as a single collection entry.

Astro's own `file()` loader expects a list of entries keyed by id, which is awkward for a file that describes one thing, such as the site's settings or the company's details.

## Install

```sh
npm install @sycamore/singleton-loader
```

Requires Astro 7. The package ships TypeScript source, which your Astro build compiles.

## Usage

```yaml
# src/content/company.yaml
name: Fairwater Plumbing
founded: 1998
```

```ts
// src/content.config.ts
import { singleton } from "@sycamore/singleton-loader/content";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const company = defineCollection({
  loader: singleton("src/content/company.yaml", "company"),
  schema: z.object({ name: z.string(), founded: z.number() }),
});

export const collections = { company };
```

```astro
---
import { getEntry } from "astro:content";

const company = await getEntry("company", "company");
---

<p>
  {company?.data.name}, since {company?.data.founded}
</p>
```

## API

`singleton(fileName, id)`, from `@sycamore/singleton-loader/content`:

- `fileName` is the YAML file's path, relative to the project root.
- `id` is the id of the collection's one entry.

An empty file loads as an entry with no data.

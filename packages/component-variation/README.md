# @sycamore/component-variation

[Astro](https://astro.build) sections that come in more than one style. You pick one variant per slot in a single file, and a dev-only button on each section lets you preview the others in place.

## Install

```sh
npm install @sycamore/component-variation
```

Requires Astro 7. The package ships TypeScript and `.astro` source, which your Astro build compiles.

## Usage

Group your variants by slot in a catalog, and pick one per slot:

```ts
// src/config/variants.ts
import { defineVariants } from "@sycamore/component-variation/server";

import HeroForm from "../components/hero-form.astro";
import HeroPhoto from "../components/hero-photo.astro";
import FooterCompact from "../components/footer-compact.astro";
import FooterFull from "../components/footer-full.astro";

const catalog = {
  Hero: { HeroForm, HeroPhoto },
  Footer: { FooterCompact, FooterFull },
};

export const { Hero, Footer } = defineVariants(catalog, {
  Hero: catalog.Hero.HeroPhoto,
  Footer: catalog.Footer.FooterFull,
});
```

Pages and layouts import the slots, not the variants, so changing a pick changes every page that uses the slot:

```astro
---
import { Footer, Hero } from "../config/variants";
---

<Hero title="Welcome" />
<Footer />
```

All variants in a slot should take the same props. `defineVariants` throws if a pick is not one of its slot's variants in the catalog.

## Previewing variants in dev

Add the integration:

```js
// astro.config.mjs
import { variantSwitcher } from "@sycamore/component-variation/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  integrations: [variantSwitcher()],
});
```

On the dev server, each section then gets a button at its bottom-right corner:

- Click it to cycle to the slot's next variant. The page reloads with it, and the pick sticks across pages.
- Click × to go back to the pick in your `variants.ts`.
- Press Alt+V to hide or show the buttons.

It only previews: copy the name you like into `variants.ts`. None of this is in the production build, where `defineVariants` returns your picks as they are.

## API

| Entry                                       | Export                                      | What it is                                              |
| ------------------------------------------- | ------------------------------------------- | ------------------------------------------------------- |
| `@sycamore/component-variation/server`      | `defineVariants(catalog, picks)`            | Checks the picks and returns them, one component a slot |
| `@sycamore/component-variation/server`      | `VariantCatalog`, `Picks`, `AstroComponent` | The types of a catalog, its picks and a component       |
| `@sycamore/component-variation/integration` | `variantSwitcher()`                         | The integration that makes the dev buttons work         |

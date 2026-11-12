# Client projects

A client project (`packages/handyman-demo`, and every copy of it) owns wording, picks and page composition. It
holds no markup of its own unless the client needs a true one-off.

## Contents

- Where a change belongs
- Pages
- Layouts
- Variants
- Styles and config
- Adding a section or a variant to the library

## Where a change belongs

| The client wants                        | Change                                                                            |
| --------------------------------------- | --------------------------------------------------------------------------------- |
| Different facts, lists, services        | `src/content/<locale>/*.yaml`, `services/*.md`, in every locale                   |
| Different trade or interface wording    | `src/content/<locale>/copy.yaml` or `ui.yaml`                                     |
| A different title or intro on one page  | That page's file in `src/pages/`                                                  |
| Sections added, removed or reordered    | The page's layout in `src/layouts/`                                               |
| Another style of hero, header, reviews… | The pick in `src/config/variants.ts`                                              |
| Other colors or headline voice          | The theme import in `src/styles/global.css`                                       |
| Something the library can't do          | A new prop, section or variant in the library, so every client gets it            |
| A true one-off                          | A component in the client's `src/components/`, built from the library's UI blocks |

Don't copy a library section into a client to edit it: the copy stops receiving upgrades.

## Pages

A page file holds wording and nothing else: no Tailwind classes, no sections, no layout markup.

A page whose wording is fixed is Markdown; its frontmatter names the layout and fills its props:

```md
---
layout: ../layouts/services-layout.astro
title: Plumbing services
intro: Repairs, replacements and new installs for homes across the region.
---
```

A page whose wording uses company facts is MDX, which renders the same layout itself:

```mdx
import { getLocalizedEntry } from "@sycamore/handyman/server";

import PrivacyLayout from "../layouts/privacy-layout.astro";

export const entry = await getLocalizedEntry("en", "company", "company");
export const company = entry.data;

<PrivacyLayout title="Privacy policy">

{company.legalName} collects the details you send through our forms…

</PrivacyLayout>
```

- One file per page and locale: `src/pages/about.mdx` and `src/pages/es/about.mdx`, with the locale written as a
  literal in each (`"en"`, `"es"`). Add, rename or delete a page in every locale at once.
- **Keep every `import` and `export` before the layout on one line.** When one wraps, Astro puts a second
  `<meta charset>` in front of `<html>`. This is why MDX pages import one name per statement, repeating the
  module.
- `[slug]` pages are MDX, since only MDX can export `getStaticPaths`:
  `export const getStaticPaths = () => getServicePageStaticPaths("en");`. Props from the paths are read as
  `props.area.name`.
- Nothing type-checks frontmatter or MDX props against the layout. After changing a layout's props, update every
  page that uses it, in every locale.
- Long text (about, privacy, 404) is the page body, rendered into the layout's `<slot />` inside a section that
  styles it (`ProseSection`, `AboutUsSection`, `MessageSection`).

## Layouts

`src/layouts/layout.astro` wraps the library's `BaseLayout` with the promo bar and the picked header and footer.
Each page has a `<page>-layout.astro` that wraps it and stacks sections:

```astro
---
import type { PageLayoutProps } from "@sycamore/handyman/server";
import { PageHeader, unpackPageLayoutProps } from "@sycamore/handyman/server";

import { CtaSection, TrustSection } from "../config";
import Layout from "./layout.astro";

type Props = PageLayoutProps<{
  title: string;
  heading: string;
  intro: string;
}>;
const props = unpackPageLayoutProps(Astro.props);
---

<Layout title={props.title}>
  <PageHeader title={props.heading} intro={props.intro} />
  <TrustSection />
  <slot />
  <CtaSection />
</Layout>
```

- `PageLayoutProps<{…}>` with `unpackPageLayoutProps(Astro.props)` lets one layout serve both a Markdown page
  (props in `frontmatter`) and an MDX page (props passed directly). Name the result `props`.
- Common wording props: `title` (the `<title>`), `heading` (the `<h1>`), `intro`, `description` (meta).
- Slot variants come from `../config`; single-style sections and UI blocks from `@sycamore/handyman/server`.
- A layout is shared by every locale: it holds no wording, and gets labels from `getUi(locale)`.
- A `[slug]` layout reads its entry itself: `getLocalizedEntry(locale, "services", Astro.params.slug!)`.
- A layout's body is a flat stack of sections. Markup beyond that belongs in a section.
- A layout serving one kind of page says which in a doc comment
  (`/** For each locale's services/[slug].mdx: one page per service in services/. */`).

## Variants

`src/config/variants.ts` is the one place a client picks variants; `src/config/index.ts` is its barrel.

```ts
export const { Header, Footer, HeroSection /* … */ } = defineVariants(catalog, {
  ...defaults,
  HeroSection: catalog.HeroSection.HeroFormSection, // HeroLiverySection | HeroFormSection | HeroPickerSection
});
```

- Pick through the catalog (`catalog.HeroSection.HeroFormSection`), with the slot's other variants in a trailing
  comment.
- Layouts use the slot name (`<HeroSection />`), never a variant by name, so a pick changes every page.
- A client-only variant is added by spreading the catalog:
  `{ ...catalog, HeroSection: { ...catalog.HeroSection, MyHero } }`. It must take the slot's props.

## Styles and config

- `src/styles/global.css` imports `@sycamore/handyman/styles` and one theme, and is imported once, at the top of
  `layout.astro`. A client-only theme is two `@plugin "daisyui/theme"` blocks named `light` and `dark`, plus the
  `--display-*` headline variables, copied from a library theme.
- `astro.config.mjs` holds `site`, `i18n` and `integrations: [handyman({ … })]`, nothing else.
- `src/content.config.ts` is `export { collections } from "@sycamore/handyman/content";`, or a spread of it to
  swap a schema or loader.
- Secrets and keys come from `.env`, documented in `.env.example`.

## Adding a section or a variant to the library

A single-style section:

1. `components/sections/<name>-section.astro`, following [components.md](components.md).
2. Export it from `components/sections/index.ts`.
3. Add its wording to the packs ([content-and-i18n.md](content-and-i18n.md)).
4. Use it in a demo layout, where no section already on that page shows the same data, and add it to the
   README's list of single-style sections.
5. Look at it in the demo (`npx nx run handyman-demo:run`), in both color modes and with the data it needs
   removed.

A variant of an existing slot:

1. `components/<kind>/<kind>-<style>-section.astro`, with a doc comment starting `<Kind> variant:` and
   `type Props = <Kind>ComponentProps;` when the slot has a shared props type.
2. Export it from the folder's `index.ts`.
3. Add it to its slot in `components/variant-catalog.ts`. `defaults` changes only if it should be the new default.
4. Update the trailing comment in the demo's `variants.ts` and the README's slot table.
5. Check it in dev with the variant switcher, in both color modes and every theme.

A new slot also needs a key in `catalog` and `defaults`, a destructured export in the demo's `variants.ts`, and a
props type shared by its variants.

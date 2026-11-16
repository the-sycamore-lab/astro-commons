# @sycamore/i18n

Helpers for multi-language [Astro](https://astro.build) sites, on top of [Astro's i18n routing](https://docs.astro.build/en/guides/internationalization/):

- Content loaders that read one folder per locale
- `getEntry` and `getCollection` by locale
- Locale-free paths and hreflang links
- A check that every page exists in every locale

## Install

```sh
npm install @sycamore/i18n
```

Requires Astro 7. The package ships TypeScript and `.astro` source, which your Astro build compiles.

## Setup

Set `i18n` in your Astro config and add the integration:

```js
// astro.config.mjs
import { i18nConfig } from "@sycamore/i18n/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://example.com",
  i18n: { defaultLocale: "en", locales: ["en", "es"] },
  integrations: [i18nConfig()],
});
```

`i18nConfig({ contentDir })` takes the folder that holds one folder per locale, relative to the project root. It defaults to `src/content`.

## Content by locale

Each locale has its own folder, the default locale included:

```
src/content/
  en/
    faqs.yaml
    services/drains.md
  es/
    faqs.yaml
    services/drains.md
```

`localizedGlob` and `localizedFile` take the same arguments as Astro's `glob` and `file` loaders, with paths relative to each locale's folder:

```ts
// src/content.config.ts
import { localizedFile, localizedGlob } from "@sycamore/i18n/content";
import { defineCollection } from "astro:content";

const services = defineCollection({
  loader: localizedGlob({ base: "services", pattern: "**/*.md" }),
});
const faqs = defineCollection({
  loader: localizedFile("faqs.yaml"),
});

export const collections = { services, faqs };
```

Entry ids are `<locale>/<id>`, such as `es/drains`. Nothing falls back to another locale: an entry missing from `es/` doesn't exist in Spanish.

Read content with the locale in front:

```astro
---
import {
  destructureLocalizedId,
  getLocalizedCollection,
  getLocalizedEntry,
} from "@sycamore/i18n/server";

const locale = Astro.currentLocale ?? "en";
const services = await getLocalizedCollection(locale, "services");
const drains = await getLocalizedEntry(locale, "services", "drains");
const slug = destructureLocalizedId(drains.id).id; // "drains"
---
```

## Pages in every locale

Each page has a file per locale: `src/pages/about.astro` and `src/pages/es/about.astro`. The integration fails the build when a page is missing from a locale, and the dev server warns. The 404 and 500 pages are left out, since Astro serves them once for the whole site.

Add hreflang links to your layout's `<head>`. They need `site` in your Astro config:

```astro
---
import { HreflangLinks } from "@sycamore/i18n/server";
---

<head>
  <HreflangLinks />
</head>
```

To link to the current page in another locale, such as in a language switcher:

```astro
---
import { getRelativeLocaleUrl } from "astro:i18n";
import { locales, removeLocaleFromPath } from "@sycamore/i18n/server";

const path = removeLocaleFromPath(Astro.url.pathname); // "/es/about/" → "/about/"
---

{locales.map((locale) => (
  <a href={getRelativeLocaleUrl(locale, path)}>{locale}</a>
))}
```

With [`@astrojs/sitemap`](https://docs.astro.build/en/guides/integrations-guide/sitemap/), `sitemapI18n` turns your `i18n` config into the sitemap's `i18n` option:

```js
import sitemap from "@astrojs/sitemap";
import { i18nConfig, sitemapI18n } from "@sycamore/i18n/integration";

const i18n = { defaultLocale: "en", locales: ["en", "es"] };

export default defineConfig({
  i18n,
  integrations: [i18nConfig(), sitemap({ i18n: sitemapI18n(i18n) })],
});
```

## API

| Entry                        | Exports                                                                              |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| `@sycamore/i18n/integration` | `i18nConfig()`, `sitemapI18n()`                                                      |
| `@sycamore/i18n/content`     | `localizedGlob()`, `localizedFile()`, `getLocalizedId()`, `destructureLocalizedId()` |
| `@sycamore/i18n/server`      | `getLocalizedEntry()`, `getLocalizedCollection()`, `HreflangLinks`, and all of below |
| `@sycamore/i18n/client`      | `defaultLocale`, `locales`, `removeLocaleFromPath()`, `hasAlternates()`              |

- `getLocalizedId(locale, id)` builds an entry id (`"es/drains"`), and `destructureLocalizedId(id)` splits one into `{ locale, id }`.
- `hasAlternates(Astro.routePattern)` tells whether a page exists in other locales: false on single-locale sites and on the 404 and 500 pages.

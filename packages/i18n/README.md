# @sycamore-lab/astro-i18n

Helpers for multi-language [Astro](https://astro.build) sites, on top of [Astro's i18n routing](https://docs.astro.build/en/guides/internationalization/):

- Content loaders that read one folder per locale, over content shared by every locale
- `getEntry` and `getCollection` by locale
- Locale-free paths and hreflang links
- A check that every page exists in every locale

## Install

```sh
npm install @sycamore-lab/astro-i18n
```

## Setup

Set `i18n` in your Astro config and add the integration:

```js
// astro.config.mjs
import { i18nConfig } from "@sycamore-lab/astro-i18n/integration";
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
import { localizedFile, localizedGlob } from "@sycamore-lab/astro-i18n/content";
import { defineCollection } from "astro:content";

const services = defineCollection({
  loader: localizedGlob({ base: "services", pattern: "**/*.md" }),
});
const faqs = defineCollection({
  loader: localizedFile("faqs.yaml"),
});

export const collections = { services, faqs };
```

Entry ids are `<locale>/<id>`, such as `es/drains`. Nothing falls back to another locale: an entry missing from `es/` doesn't exist in Spanish, unless it is shared.

### Shared content

Content that reads the same in every language, such as a phone number or an email address, can be written once, at the same path outside the locale folders:

```
src/content/
  company.yaml      # phone, email, address
  en/
    company.yaml    # tagline, opening hours
  es/
    company.yaml
```

`localizedGlob` and `localizedFile` load the shared files along with each locale's:

- An entry in both is merged, and read as one entry (`en/company`, `es/company`). Objects merge key by key, and the locale's value wins. A list is taken whole from the locale.
- An entry that is only shared exists in every locale, such as `src/content/services/drains.md` as `en/drains` and `es/drains`.
- The schema checks the merged entry, so a required field can be in either file.
- For an entry with a body, such as Markdown, the body is the locale's; only the frontmatter is merged.

For editor completion in a YAML file that holds only part of an entry, point it at the collection's partial schema, which is Astro's editor schema with no field required:

```yaml
# yaml-language-server: $schema=../../.astro/collections/company.partial.schema.json
```

The dev server reads content when it starts: restart it to see a change to a content file.

The files are also kept as they were written, under ids that start with `@` (`@shared/company`, `@en/company`). `getLocalizedCollection` and `getLocalizedEntry` never return those; Astro's own `getCollection` does, unchecked by the schema.

Read content with the locale in front:

```astro
---
import {
  destructureLocalizedId,
  getLocalizedCollection,
  getLocalizedEntry,
} from "@sycamore-lab/astro-i18n/server";

const locale = Astro.currentLocale ?? "en";
const services = await getLocalizedCollection(locale, "services");
const drains = await getLocalizedEntry(locale, "services", "drains");
const slug = destructureLocalizedId(drains.id).id; // "drains"
---
```

## Wording with placeholders

`fillWording` fills a wording string's `{placeholder}`s from an object, so each language can put the value where its grammar wants it. A placeholder with no value is left as written, so a missing value shows up in review.

```ts
import { fillWording } from "@sycamore-lab/astro-i18n/server";

fillWording(text.reviewCount, { count: (3260).toLocaleString(locale) }); // "3,260 reviews"
```

## Pages in every locale

Each page has a file per locale: `src/pages/about.astro` and `src/pages/es/about.astro`. The integration fails the build when a page is missing from a locale, and the dev server warns. The 404 and 500 pages are left out: `src/pages/404.astro` is the whole site's, and a locale may have its own, `src/pages/es/404.astro`, without the other locales having one. Astro's dev server answers `/es/no-such-page` with the locale's 404 page when there is one, and the site's otherwise. A built site does so only when its host is given the page where it looks for it, which [`@sycamore-lab/astro-cloudflare-404-pages`](../cloudflare-404-pages) does for Cloudflare.

Add hreflang links to your layout's `<head>`. They need `site` in your Astro config:

```astro
---
import { HreflangLinks } from "@sycamore-lab/astro-i18n/server";
---

<head>
  <HreflangLinks />
</head>
```

To link to the current page in another locale, such as in a language switcher:

```astro
---
import { getRelativeLocaleUrl } from "astro:i18n";
import { locales, removeLocaleFromPath } from "@sycamore-lab/astro-i18n/server";

const path = removeLocaleFromPath(Astro.url.pathname); // "/es/about/" → "/about/"
---

{locales.map((locale) => (
  <a href={getRelativeLocaleUrl(locale, path)}>{locale}</a>
))}
```

With [`@astrojs/sitemap`](https://docs.astro.build/en/guides/integrations-guide/sitemap/), `sitemapI18n` turns your `i18n` config into the sitemap's `i18n` option:

```js
import sitemap from "@astrojs/sitemap";
import { i18nConfig, sitemapI18n } from "@sycamore-lab/astro-i18n/integration";

const i18n = { defaultLocale: "en", locales: ["en", "es"] };

export default defineConfig({
  i18n,
  integrations: [i18nConfig(), sitemap({ i18n: sitemapI18n(i18n) })],
});
```

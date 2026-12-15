# @sycamore-lab/astro-seo

What search engines need from every [Astro](https://astro.build) site, and one switch that keeps a site out of their results: a staging copy, a site not yet launched, or one its owner only hands out by link.

- `/robots.txt`, which lets every crawler in and names the sitemap.
- `SitemapLink`, a `<link rel="sitemap">` for the `<head>`.
- Builders for schema.org structured data (`getBusinessJsonLd`, `getBreadcrumbJsonLd`…) and `JsonLd` to render it.
- `index: false`, which puts `noindex` on every page.

With `index: false`, `RobotsMeta` renders `<meta name="robots" content="noindex, nofollow">`, and `seo.index` is `false` for your own code to read. With `index: true`, the default, `RobotsMeta` renders nothing.

## Install

```sh
npm install @sycamore-lab/astro-seo
```

## Usage

Add the integration:

```js
// astro.config.mjs
import { seoConfig } from "@sycamore-lab/astro-seo/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  integrations: [seoConfig({ index: false })],
});
```

Put the tags in your layout's `<head>`:

```astro
---
import { RobotsMeta, SitemapLink } from "@sycamore-lab/astro-seo/server";
---

<html>
  <head>
    <RobotsMeta />
    <SitemapLink />
  </head>
  <body>
    <slot />
  </body>
</html>
```

## Structured data

Builders that turn plain values into schema.org JSON-LD, and `JsonLd` to render one. A value left `undefined` leaves its property out, so pass your optional content straight in.

```astro
---
import {
  getBusinessId,
  getBusinessJsonLd,
  getBreadcrumbJsonLd,
  JsonLd,
} from "@sycamore-lab/astro-seo/server";

const business = getBusinessJsonLd({
  id: getBusinessId(Astro.site),
  type: "Plumber",
  name: "Fairwater Plumbing",
  url: Astro.site?.href,
  telephone: "(614) 555-0142",
  address: { city: "Columbus", region: "OH" },
  geo: { latitude: 39.937, longitude: -83.034 },
  areaServed: ["Columbus", "Dublin"],
  rating: { score: 4.9, count: 1840 },
});
const trail = getBreadcrumbJsonLd([
  { name: "Home", url: "https://example.com/" },
  { name: "Services" },
]);
---

<JsonLd data={business} />
<JsonLd data={trail} />
```

| Builder               | schema.org type                     | Where it belongs                  |
| --------------------- | ----------------------------------- | --------------------------------- |
| `getBusinessJsonLd`   | The `type` you pass, e.g. `Plumber` | Every page                        |
| `getWebSiteJsonLd`    | `WebSite`                           | The home page                     |
| `getBreadcrumbJsonLd` | `BreadcrumbList`                    | Beside the breadcrumbs it mirrors |
| `getServiceJsonLd`    | `Service`                           | A service's page                  |
| `getProductJsonLd`    | `Product` (no `offers`)             | A product's page                  |
| `getItemListJsonLd`   | `ItemList`                          | A list of products or pages       |
| `getFaqPageJsonLd`    | `FAQPage`                           | Beside the questions it lists     |
| `getArticleJsonLd`    | `Article`                           | A guide or post                   |

`getBusinessId(Astro.site)` is the business's `@id`. Pass it as `businessId` to the other builders so a service or article names the business the layout describes. URLs and images must be absolute. A rating without a `count` is left out, because search engines require one.

`JsonLd` escapes `<`, so text in your content can't close the script element.

## robots.txt and the sitemap

The integration adds a `/robots.txt` route:

```txt
User-agent: *
Allow: /

Sitemap: https://example.com/sitemap-index.xml
```

The `Sitemap` line, and the tag `SitemapLink` renders, are there when the site has [`@astrojs/sitemap`](https://docs.astro.build/en/guides/integrations-guide/sitemap/) and a `site` in its config; `sitemapUrl` is that URL for your own code, `undefined` otherwise. A site with its own `public/robots.txt` keeps it: the route isn't added.

`isBuiltPage(page, config)`, from `/integration`, tells whether a static build wrote a file for a page URL. `@astrojs/sitemap` also lists a page whose response had no body and so got no file, such as one a middleware answers with an empty response; pass it as the sitemap's `filter` to leave those out, with the config from `astro:config:done`:

```js
sitemap({ filter: (page) => isBuiltPage(page, config) });
```

## What `index: false` does and doesn't stop

A search engine that reads `noindex` on a page keeps the page out of its results, even when other sites link to it. It has to fetch the page to read the tag, so this package's `robots.txt` never blocks crawlers, and yours shouldn't either: a blocked page can still be listed by its bare URL, because the engine never sees the tag.

The tag is a request. Search engines honor it; a scraper that ignores it still reads the site. To keep pages private, put them behind a login at your host.

A sitemap can stay: search engines skip the pages in it that say `noindex`.

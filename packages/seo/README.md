# @sycamore-lab/astro-seo

One switch that keeps an [Astro](https://astro.build) site out of search results: a staging copy, a site not yet launched, or one its owner only hands out by link.

With `index: false`:

- `RobotsMeta` renders `<meta name="robots" content="noindex, nofollow">`,
- `seo.index` is `false`, for your own code to leave out a sitemap or a link to it.

With `index: true`, the default, neither happens.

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

Put the meta tag in your layout's `<head>`:

```astro
---
import { RobotsMeta, seo } from "@sycamore-lab/astro-seo/server";
---

<html>
  <head>
    <RobotsMeta />
  </head>
  <body>
    <slot />
    {seo.index && <a href="/sitemap-index.xml">Sitemap</a>}
  </body>
</html>
```

The integration doesn't know about [`@astrojs/sitemap`](https://docs.astro.build/en/guides/integrations-guide/sitemap/); leave it out of `integrations` yourself when `index` is `false`.

## What it does and doesn't stop

A search engine that reads `noindex` on a page keeps the page out of its results, even when other sites link to it. It has to fetch the page to read the tag, so don't block crawlers in `robots.txt` as well: a blocked page can still be listed by its bare URL, because the engine never sees the tag.

The tag is a request. Search engines honor it; a scraper that ignores it still reads the site. To keep pages private, put them behind a login at your host.

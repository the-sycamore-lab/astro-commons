# @sycamore-lab/astro-seo

What search engines need from every [Astro](https://astro.build) site, and one switch that keeps a site out of their results: a staging copy, a site not yet launched, or one its owner only hands out by link.

- `/robots.txt`, which lets every crawler in and names the sitemap.
- `SitemapLink`, a `<link rel="sitemap">` for the `<head>`.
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

## robots.txt and the sitemap

The integration adds a `/robots.txt` route:

```txt
User-agent: *
Allow: /

Sitemap: https://example.com/sitemap-index.xml
```

The `Sitemap` line, and the tag `SitemapLink` renders, are there when the site has [`@astrojs/sitemap`](https://docs.astro.build/en/guides/integrations-guide/sitemap/) and a `site` in its config; `sitemapUrl` is that URL for your own code, `undefined` otherwise. A site with its own `public/robots.txt` keeps it: the route isn't added.

## What `index: false` does and doesn't stop

A search engine that reads `noindex` on a page keeps the page out of its results, even when other sites link to it. It has to fetch the page to read the tag, so this package's `robots.txt` never blocks crawlers, and yours shouldn't either: a blocked page can still be listed by its bare URL, because the engine never sees the tag.

The tag is a request. Search engines honor it; a scraper that ignores it still reads the site. To keep pages private, put them behind a login at your host.

A sitemap can stay: search engines skip the pages in it that say `noindex`.

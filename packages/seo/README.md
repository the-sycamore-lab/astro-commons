# @sycamore-lab/astro-seo

One switch that keeps an [Astro](https://astro.build) site out of search engines: a staging copy, a site not yet launched, or one its owner only hands out by link.

With `index: false`:

- the build writes a `robots.txt` that disallows every crawler,
- `RobotsMeta` renders `<meta name="robots" content="noindex, nofollow">`,
- `seo.index` is `false`, for your own code to leave out a sitemap or a link to it.

With `index: true`, the default, none of this happens.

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

`robots.txt` and the meta tag are requests. Search engines and other well-behaved crawlers honor them; a scraper that ignores them still reads the site. To keep pages private, put them behind a login at your host.

The build writes `robots.txt` to the output folder, replacing one from `public/`. The dev server doesn't serve it.

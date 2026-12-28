# @sycamore-lab/astro-cloudflare-404-pages

Writes each nested 404 page of an [Astro](https://astro.build) site to `404.html`, where [Cloudflare](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/#custom-404-pages) looks for it.

For a URL with no file, Cloudflare serves the nearest `404.html` up the folders: `/es/no-such-page` gets `es/404.html` when there is one, and the root `404.html` otherwise. Astro writes only the root 404 page to `404.html`. A 404 page in a folder, `src/pages/es/404.astro`, is written to `es/404/index.html`, which Cloudflare never serves as a 404 page. This integration moves it to `es/404.html` once the build has finished.

## Install

```sh
npm install @sycamore-lab/astro-cloudflare-404-pages
```

## Usage

Add the integration:

```js
// astro.config.mjs
import { cloudflare404Pages } from "@sycamore-lab/astro-cloudflare-404-pages/integration";
import { defineConfig } from "astro/config";

export default defineConfig({
  integrations: [cloudflare404Pages()],
});
```

Then give a folder its own 404 page:

```
src/pages/
  404.astro        → dist/404.html        (Astro does this itself)
  es/404.astro     → dist/es/404.html     (instead of dist/es/404/index.html)
  docs/404.astro   → dist/docs/404.html
```

Any page named `404` in a folder is moved, whatever the folder is: a locale, a section of the site, or a dynamic segment (`src/pages/[locale]/404.astro`). Keep the root `404.astro`, which answers everywhere no nearer one does. A 404 page is shown at the URL that was not found, so its links and assets need absolute paths.

On Cloudflare Workers, turn the 404 pages on in `wrangler.jsonc`. Cloudflare Pages needs no setting.

```jsonc
{
  "assets": {
    "directory": "./dist",
    "not_found_handling": "404-page",
  },
}
```

## A 404 page per language

With `i18n` in the Astro config, a 404 page in a locale's folder is that locale's 404 page: Astro's dev server already answers `/es/no-such-page` with `src/pages/es/404.astro`, and with this integration so does the built site on Cloudflare.

It works alongside [`@sycamore-lab/astro-i18n`](../i18n), which doesn't ask for a locale's 404 page in every other locale and gives it no hreflang links. A locale with no 404 page of its own falls back to the root one.

## What is left alone

- The root 404 page, which Astro writes to `404.html` itself.
- Sites with `build.format` set to `"file"` or `"preserve"`, where Astro already writes `es/404.html`.
- Pages rendered on demand: only files of the build are moved.
- `500` pages, which Cloudflare doesn't serve.

// @ts-check
import { handymanJourneyman } from "@sycamore-lab/astro-handyman-journeyman/integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-kowalski-repair.com",
  // Each language's pages are in src/pages/<locale>/, its content in src/content/<locale>/.
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es", "zh-hant", "zh-hans", "pa"],
  },
  integrations: [
    handymanJourneyman({
      // Also registers the brand fonts (IBM Plex Sans and IBM Plex Mono).
      // colorMode default: system | light | dark. toggle: light/dark button in the header.
      colorMode: { default: "system", toggle: true },
      // seo: { index: false } keeps the site out of search engines: no sitemap,
      // robots.txt disallows every crawler, noindex on every page.
    }),
  ],
});

// @ts-check
import { handymanHeritage } from "@sycamore-lab/astro-handyman-heritage/integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-brandt-plumbing.com",
  // Each locale has its pages in src/pages/<locale>/ and content in src/content/<locale>/.
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es", "zh-hant", "zh-hans", "pa"],
  },
  integrations: [
    handymanHeritage({
      // Also registers the brand fonts (Zilla Slab and Source Sans 3).
      // colorMode default: system | light | dark. toggle: light/dark button in the header.
      colorMode: { default: "system", toggle: true },
      // seo: { index: false } keeps the site out of search engines: no sitemap,
      // robots.txt disallows every crawler, noindex on every page.
    }),
  ],
});

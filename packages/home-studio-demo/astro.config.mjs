// @ts-check
import { homeStudio } from "@sycamore-lab/astro-home-studio/integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-haldenstudio.com",
  // Each locale other than English has its pages in src/pages/<locale>/ and its content in src/content/<locale>/.
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es", "zh-hant", "zh-hans", "pa"],
  },
  integrations: [
    homeStudio({
      // Also registers the brand fonts (Geist, Geist Mono and Instrument Serif).
      // colorMode default: system | light | dark. toggle: light/dark button in the header.
      colorMode: { default: "system", toggle: true },
      // seo: { index: false } keeps the site out of search engines: no sitemap,
      // robots.txt disallows every crawler, noindex on every page.
    }),
  ],
});

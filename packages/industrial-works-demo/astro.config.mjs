// @ts-check
import { industrialWorks } from "@sycamore-lab/astro-industrial-works/integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-brightwaterprecision.com",
  // Each locale other than English has its pages in src/pages/<locale>/ and its content in src/content/<locale>/.
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es", "zh-hant", "zh-hans", "pa"],
  },
  integrations: [
    industrialWorks({
      // Also registers the brand fonts (Barlow and Barlow Condensed).
      // colorMode default: system | light | dark. toggle: light/dark button in the header.
      colorMode: { default: "system", toggle: true },
      // seo: { index: false } keeps the site out of search results: noindex on every page.
    }),
  ],
});

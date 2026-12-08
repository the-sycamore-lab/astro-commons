// @ts-check
import { handymanFleet } from "@sycamore-lab/astro-handyman-fleet/integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-northgate.com",
  // Each non-default locale has its pages in src/pages/<locale>/ and its content in src/content/<locale>/.
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es", "zh-hant", "zh-hans", "pa"],
  },
  integrations: [
    handymanFleet({
      // Also registers the brand fonts (Barlow and Barlow Condensed).
      // colorMode default: system | light | dark. toggle: light/dark button in the header.
      colorMode: { default: "system", toggle: true },
      // seo: { index: false } keeps the site out of search engines: no sitemap,
      // robots.txt disallows every crawler, noindex on every page.
    }),
  ],
});

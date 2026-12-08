// @ts-check
import { handymanSolo } from "@sycamore-lab/astro-handyman-solo/integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-danareyesplumbing.com",
  // Each locale other than English has its pages in src/pages/<locale>/ and its content in src/content/<locale>/.
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es", "zh-hant", "zh-hans", "pa"],
  },
  integrations: [
    handymanSolo({
      // Also registers the brand fonts (Bricolage Grotesque, and Caveat for the signature).
      // colorMode default: system | light | dark. toggle: light/dark button in the header.
      colorMode: { default: "system", toggle: true },
      // seo: { index: false } keeps the site out of search engines: no sitemap,
      // robots.txt disallows every crawler, noindex on every page.
    }),
  ],
});

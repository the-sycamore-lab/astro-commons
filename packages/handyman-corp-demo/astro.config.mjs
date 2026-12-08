// @ts-check
import { handymanCorp } from "@sycamore-lab/astro-handyman-corp/integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-plumbing.com",
  // Each non-default locale has its pages in src/pages/<locale>/ and its content
  // in src/content/<locale>/ (es, zh-hant, zh-hans, pa).
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es", "zh-hant", "zh-hans", "pa"],
  },
  integrations: [
    handymanCorp({
      // Also registers the brand font (Archivo).
      // colorMode default: system | light | dark. toggle: light/dark button in the header.
      colorMode: { default: "system", toggle: true },
      // seo: { index: false } keeps the site out of search engines: no sitemap,
      // robots.txt disallows every crawler, noindex on every page.
    }),
  ],
});

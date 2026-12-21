// @ts-check
import { industrialClassic } from "@sycamore-lab/astro-industrial-classic/integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-kwaifung.com",
  // Traditional Chinese is the default, at /. Each other locale has its pages
  // in src/pages/<locale>/ and its content in src/content/<locale>/.
  i18n: {
    defaultLocale: "zh-hant",
    locales: ["zh-hant", "en", "es", "zh-hans", "pa"],
  },
  integrations: [
    industrialClassic({
      // colorMode default: system | light | dark. toggle: light/dark button in the header.
      colorMode: { default: "system", toggle: true },
      // seo: { index: false } keeps the site out of search results: noindex on every page.
    }),
  ],
});

// @ts-check
import { handyman } from "@sycamore/handyman/integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-plumbing.com",
  // Pages in src/pages/[...locale]/ are built for both; Spanish content is in src/content/es/.
  i18n: { defaultLocale: "en", locales: ["en", "es"] },
  integrations: [
    handyman({
      // Also registers the brand font (Archivo). Pass `font` to change it.
      // colorMode default: system | light | dark. toggle: light/dark button in the header.
      colorMode: { default: "system", toggle: true },
    }),
  ],
});

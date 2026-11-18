// @ts-check
import { handymanCorp } from "@sycamore-lab/astro-handyman-corp/integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-plumbing.com",
  // Spanish pages are in src/pages/es/, Spanish content in src/content/es/.
  i18n: { defaultLocale: "en", locales: ["en", "es"] },
  integrations: [
    handymanCorp({
      // Also registers the brand font (Archivo).
      // colorMode default: system | light | dark. toggle: light/dark button in the header.
      colorMode: { default: "system", toggle: true },
    }),
  ],
});

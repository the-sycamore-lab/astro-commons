// @ts-check
import { handymanJourneyman } from "@sycamore-lab/astro-handyman-journeyman/integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-plumbing.com",
  integrations: [
    handymanJourneyman({
      // Also registers the brand font (Archivo).
      // colorMode default: system | light | dark. toggle: light/dark button in the header.
      colorMode: { default: "system", toggle: true },
    }),
  ],
});

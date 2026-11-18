// @ts-check
import { handymanHeritage } from "@sycamore-lab/astro-handyman-heritage/integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-plumbing.com",
  integrations: [
    handymanHeritage({
      // Also registers the brand font (Archivo).
      // colorMode default: system | light | dark. toggle: light/dark button in the header.
      colorMode: { default: "system", toggle: true },
    }),
  ],
});

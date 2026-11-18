// @ts-check
import { handymanHeritage } from "@sycamore-lab/astro-handyman-heritage/integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-brandt-plumbing.com",
  integrations: [
    handymanHeritage({
      // Also registers the brand fonts (Zilla Slab and Source Sans 3).
      // colorMode default: system | light | dark. toggle: light/dark button in the header.
      colorMode: { default: "system", toggle: true },
    }),
  ],
});

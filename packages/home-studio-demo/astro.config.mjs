// @ts-check
import { homeStudio } from "@sycamore-lab/astro-home-studio/integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-haldenstudio.com",
  integrations: [
    homeStudio({
      // Also registers the brand fonts (Geist, Geist Mono and Instrument Serif).
      // colorMode default: system | light | dark. toggle: light/dark button in the header.
      colorMode: { default: "system", toggle: true },
    }),
  ],
});

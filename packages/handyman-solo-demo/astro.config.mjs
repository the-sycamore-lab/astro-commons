// @ts-check
import { handymanSolo } from "@sycamore-lab/astro-handyman-solo/integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-danareyesplumbing.com",
  integrations: [
    handymanSolo({
      // Also registers the brand fonts (Bricolage Grotesque, and Caveat for the signature).
      // colorMode default: system | light | dark. toggle: light/dark button in the header.
      colorMode: { default: "system", toggle: true },
    }),
  ],
});

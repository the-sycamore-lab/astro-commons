// @ts-check
import { handymanFleet } from "@sycamore-lab/astro-handyman-fleet/integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-northgate.com",
  integrations: [
    handymanFleet({
      // Also registers the brand fonts (Barlow and Barlow Condensed).
      // colorMode default: system | light | dark. toggle: light/dark button in the header.
      colorMode: { default: "system", toggle: true },
    }),
  ],
});

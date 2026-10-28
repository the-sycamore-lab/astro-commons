// @ts-check
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

import { devTools } from "./src/components/dev/integration";

// https://astro.build/config
export default defineConfig({
  site: "https://example-plumbing.com",

  fonts: [
    {
      // One family, two voices: condensed widths for headlines (van-door lettering),
      // normal width for body copy. Swap per client in src/config/site.ts + here.
      provider: fontProviders.google(),
      name: "Archivo",
      cssVariable: "--font-archivo",
      weights: ["100 900"],
      styles: ["normal", "italic"],
      options: { experimental: { variableAxis: { wdth: [["62", "125"]] } } },
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [sitemap(), devTools()],
});

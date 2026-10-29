// @ts-check
import { handyman } from "@sycamore/handyman/integration";
import { defineConfig, fontProviders } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-plumbing.com",

  fonts: [
    {
      // One family, two voices: condensed widths for headlines (van-door lettering),
      // normal width for body copy. The library's styles read `--font-brand`.
      provider: fontProviders.google(),
      name: "Archivo",
      cssVariable: "--font-brand",
      weights: ["100 900"],
      styles: ["normal", "italic"],
      options: { experimental: { variableAxis: { wdth: [["62", "125"]] } } },
    },
  ],

  integrations: [handyman()],
});

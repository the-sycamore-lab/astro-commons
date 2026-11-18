import sycamore from "@sycamore-lab/eslint-config";
import astro from "@sycamore-lab/eslint-config-astro";
import astroTailwind from "@sycamore-lab/eslint-config-astro-tailwind";
import { defineConfig } from "eslint/config";

export default defineConfig([
  sycamore,
  astro,
  astroTailwind,
  {
    name: "handyman-corp/tailwind",
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,astro}"],
    settings: {
      tailwindcss: { cssConfigPath: "./src/styles/index.css" },
    },
    rules: {
      "tailwindcss/no-custom-classname": [
        "warn",
        {
          // Hooks for component <style> blocks and the prose-trade base
          // styles, which the plugin can't see.
          whitelist: [
            "hero-livery",
            "livery-number",
            "livery-stripes",
            "mobile-nav",
            "mode-icon-moon",
            "mode-icon-sun",
            "photo-slot",
            "prose-trade",
            "quote-form",
            "theme-toggle",
          ],
        },
      ],
    },
  },
  {
    // A locale pack is one function holding a table of wording, so it's
    // as long as the table.
    name: "handyman-corp/locale-packs",
    files: [
      "src/content/packs/en.ts",
      "src/content/packs/es.ts",
      "src/content/packs/pa.ts",
      "src/content/packs/zh-hans.ts",
      "src/content/packs/zh-hant.ts",
    ],
    rules: {
      "max-lines-per-function": "off",
    },
  },
]);

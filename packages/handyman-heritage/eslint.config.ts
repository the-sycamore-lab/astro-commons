import sycamore from "@sycamore-lab/eslint-config";
import astro from "@sycamore-lab/eslint-config-astro";
import astroTailwind from "@sycamore-lab/eslint-config-astro-tailwind";
import { defineConfig } from "eslint/config";

export default defineConfig([
  sycamore,
  astro,
  astroTailwind,
  {
    name: "handyman-heritage/tailwind",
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
            "certificate",
            "hero-seal",
            "ledger-page",
            "ledger-sheet",
            "mobile-nav",
            "mode-icon-moon",
            "mode-icon-sun",
            "photo-hatch",
            "photo-slot",
            "post-meta",
            "prose-trade",
            "quote-form",
            "story",
            "theme-toggle",
            "timeline-line",
            "work-meta",
          ],
        },
      ],
    },
  },
  {
    // A locale pack is one function holding a table of wording, so it's
    // as long as the table.
    name: "handyman-heritage/locale-packs",
    files: ["src/content/packs/{en,es,zh-hant,zh-hans,pa}.ts"],
    rules: {
      "max-lines-per-function": "off",
    },
  },
]);

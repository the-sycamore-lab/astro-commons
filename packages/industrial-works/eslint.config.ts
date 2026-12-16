import sycamore from "@sycamore-lab/eslint-config";
import astro from "@sycamore-lab/eslint-config-astro";
import astroTailwind from "@sycamore-lab/eslint-config-astro-tailwind";
import { defineConfig } from "eslint/config";

export default defineConfig([
  sycamore,
  astro,
  astroTailwind,
  {
    name: "industrial-works/tailwind",
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,astro}"],
    settings: {
      tailwindcss: { cssConfigPath: "./src/styles/index.css" },
    },
    rules: {
      "tailwindcss/no-custom-classname": [
        "warn",
        {
          // Hooks for component <style> blocks and the prose base styles,
          // which the plugin can't see.
          whitelist: [
            "customer-logo",
            "detail-counter",
            "dimension-arrow",
            "dimension-line",
            "enquiry-form",
            "leader-note",
            "logo-mask",
            "mobile-nav",
            "mode-icon-moon",
            "mode-icon-sun",
            "photo-slot",
            "process-steps",
            "product-gallery",
            "prose-drawing",
            "scale-bar",
            "theme-toggle",
            "two-views",
          ],
        },
      ],
    },
  },
  {
    // A locale pack is one function holding a table of wording, so it's
    // as long as the table.
    name: "industrial-works/locale-packs",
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

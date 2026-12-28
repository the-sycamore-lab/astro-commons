import sycamore from "@sycamore-lab/eslint-config";
import astro from "@sycamore-lab/eslint-config-astro";
import astroTailwind from "@sycamore-lab/eslint-config-astro-tailwind";
import { defineConfig } from "eslint/config";

export default defineConfig([
  sycamore,
  astro,
  astroTailwind,
  {
    name: "handyman-family/tailwind",
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,astro}"],
    settings: {
      tailwindcss: { cssConfigPath: "./src/styles/index.css" },
    },
    rules: {
      "tailwindcss/no-custom-classname": [
        "warn",
        {
          // Hooks for component <style> blocks and the prose-family base
          // styles, which the plugin can't see.
          whitelist: [
            "album-page",
            "album-snapshot",
            "album-story",
            "community-mark",
            "cta-blob",
            "cta-card",
            "family-portrait",
            "hero-blob",
            "hero-snapshot",
            "hero-tape",
            "language-switcher",
            "letter-sheet",
            "letter-snapshot",
            "logo-mark",
            "mobile-nav",
            "mode-icon-moon",
            "mode-icon-sun",
            "photo-slot",
            "post-card",
            "post-note",
            "post-page",
            "post-snapshot",
            "prose-family",
            "quote-form",
            "review-note",
            "service-pebble",
            "story-body",
            "story-timeline",
            "theme-toggle",
            "work-card",
            "work-note",
            "work-page",
            "work-snapshot",
            "work-tape",
          ],
        },
      ],
    },
  },
  {
    // A locale pack is one function holding a table of wording, so it's
    // as long as the table.
    name: "handyman-family/locale-packs",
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

import { astroConfig } from "@sycamore/eslint-config";

const config = astroConfig({
  tsconfigRootDir: import.meta.dirname,
  tailwind: {
    cssConfigPath: "./src/styles/index.css",
    // Hooks for component <style> blocks and the prose-trade base styles,
    // which the plugin can't see.
    customClassnames: [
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
});

export default [
  ...config,
  {
    // A locale pack is one function holding a table of wording, so it's
    // as long as the table and branches once per optional company fact.
    name: "handyman/locale-packs",
    files: ["src/content/packs/en.ts", "src/content/packs/es.ts"],
    rules: {
      complexity: "off",
      "max-lines-per-function": "off",
    },
  },
];

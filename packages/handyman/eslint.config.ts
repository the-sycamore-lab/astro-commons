import { astroConfig } from "@sycamore/eslint-config";

export default astroConfig({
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

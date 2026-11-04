import { defineConfig, globalIgnores } from "eslint/config";
import sycamore from "eslint-config-sycamore";
import { configs as astroConfigs } from "eslint-plugin-astro";
import tailwind from "eslint-plugin-tailwindcss";
import globals from "globals";

export default defineConfig(
  globalIgnores([
    "**/dist/",
    "**/.astro/",
    "**/.lighthouse/",
    "**/node_modules/",
    ".claude/",
    // The demo is a separate project with its own lint config.
    "demo/",
  ]),
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
  },
  sycamore,
  astroConfigs.recommended,
  {
    ...tailwind.configs.recommended,
    name: "project/tailwind",
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,astro}"],
    settings: {
      tailwindcss:
        /** @type {import("eslint-plugin-tailwindcss").PluginSettings} */
        ({
          cssConfigPath: "./src/styles.css",
          attributes: ["class", "class:list", "@apply"],
        }),
    },
    rules: {
      ...tailwind.configs.recommended.rules,
      // prettier-plugin-tailwindcss already sorts classes.
      "tailwindcss/classnames-order": "off",
      // Hooks for component <style> blocks and the prose-trade base styles,
      // which the plugin can't see.
      "tailwindcss/no-custom-classname": [
        "warn",
        {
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
    name: "project/typed-linting",
    languageOptions: {
      parserOptions: {
        // tsconfig.json already includes every file, so the config files
        // don't need sycamore's allowDefaultProject fallback.
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
        extraFileExtensions: [".astro"],
      },
    },
  },
  {
    name: "project/astro-files",
    files: ["**/*.astro"],
    languageOptions: {
      // astro-eslint-parser doesn't support projectService yet.
      parserOptions: { projectService: false, project: true },
    },
  },
  {
    name: "project/astro-conventions",
    rules: {
      // Astro wires pages, layouts, components and assets together through
      // relative imports into src/ folders, and publishes APIs like
      // "astro/config" as subpath exports.
      "import-x/no-internal-modules": "off",
      // Virtual modules such as astro:content (and the integrations'
      // virtual:sycamore-i18n/config) only exist inside Astro's build.
      "import-x/no-unresolved": ["error", { ignore: ["^astro:", "^virtual:"] }],
    },
  },
  {
    name: "project/config-files",
    files: ["**/*.config.{js,mjs,cjs,ts,mts,cts}"],
    rules: {
      // Tool config files must default-export.
      "import-x/no-default-export": "off",
    },
  },
);

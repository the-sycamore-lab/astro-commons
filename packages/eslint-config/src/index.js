import { defineConfig, globalIgnores } from "eslint/config";
import sycamore from "eslint-config-sycamore";
import { configs as astroConfigs } from "eslint-plugin-astro";
import tailwind from "eslint-plugin-tailwindcss";
import globals from "globals";

/**
 * The ESLint config for a package or client project built with Astro.
 *
 * @param {object} options
 * @param {string} options.tsconfigRootDir The project's directory, `import.meta.dirname` in its eslint.config.js.
 * @param {object} [options.tailwind] For projects with Tailwind classes.
 * @param {string} options.tailwind.cssConfigPath The stylesheet that imports Tailwind, relative to the project.
 * @param {string[]} [options.tailwind.customClassnames] Classes the plugin can't see.
 * @returns {import("eslint").Linter.Config[]} The flat config to default-export.
 */
export function astroConfig({ tsconfigRootDir, tailwind: tailwindOptions }) {
  return defineConfig(
    globalIgnores([
      "**/dist/",
      "**/.astro/",
      "**/.lighthouse/",
      "**/node_modules/",
    ]),
    {
      languageOptions: {
        globals: { ...globals.browser, ...globals.node },
      },
    },
    sycamore,
    astroConfigs.recommended,
    tailwindOptions ? tailwindConfig(tailwindOptions) : [],
    {
      name: "project/typed-linting",
      languageOptions: {
        parserOptions: {
          // tsconfig.json already includes every file, so the config files
          // don't need sycamore's allowDefaultProject fallback.
          projectService: true,
          tsconfigRootDir,
          extraFileExtensions: [".astro"],
        },
      },
    },
    astroFiles,
    astroConventions,
    configFiles,
  );
}

const astroFiles = {
  name: "project/astro-files",
  files: ["**/*.astro"],
  languageOptions: {
    // astro-eslint-parser doesn't support projectService yet.
    parserOptions: { projectService: false, project: true },
  },
};

const astroConventions = {
  name: "project/astro-conventions",
  rules: {
    // Astro wires pages, layouts, components and assets together through
    // relative imports into src/ folders, and publishes APIs like
    // "astro/config" as subpath exports.
    "import-x/no-internal-modules": "off",
    // Virtual modules such as astro:content (and the integrations'
    // virtual:sycamore-color-mode/config) only exist inside Astro's build.
    "import-x/no-unresolved": ["error", { ignore: ["^astro:", "^virtual:"] }],
  },
};

const configFiles = {
  name: "project/config-files",
  files: ["**/*.config.{js,mjs,cjs,ts,mts,cts}"],
  rules: {
    // Tool config files must default-export.
    "import-x/no-default-export": "off",
  },
};

/**
 * @param {object} options
 * @param {string} options.cssConfigPath
 * @param {string[]} [options.customClassnames]
 * @returns {import("eslint").Linter.Config} The Tailwind block of the config.
 */
function tailwindConfig({ cssConfigPath, customClassnames = [] }) {
  return {
    ...tailwind.configs.recommended,
    name: "project/tailwind",
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,astro}"],
    settings: {
      tailwindcss:
        /** @type {import("eslint-plugin-tailwindcss").PluginSettings} */
        ({
          cssConfigPath,
          attributes: ["class", "class:list", "@apply"],
        }),
    },
    rules: {
      ...tailwind.configs.recommended.rules,
      // prettier-plugin-tailwindcss already sorts classes.
      "tailwindcss/classnames-order": "off",
      "tailwindcss/no-custom-classname": [
        "warn",
        { whitelist: customClassnames },
      ],
    },
  };
}

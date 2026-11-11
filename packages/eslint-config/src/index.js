import path from "node:path";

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
    astroConventions(tsconfigRootDir),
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

// The files a folder or package publishes its API through: a folder's
// index, and the entries a package exports per environment.
const barrelNames = ["index", "integration", "content", "server", "client"];

// Files that can't be re-exported through a barrel.
const assetExtensions = ["css", "svg", "png", "jpg", "jpeg", "webp", "avif"];

/**
 * @param {string} tsconfigRootDir
 * @returns {import("eslint").Linter.Config} The import rules Astro projects need changed.
 */
function astroConventions(tsconfigRootDir) {
  return {
    name: "project/astro-conventions",
    rules: {
      // A module's internals stay private: reach into a folder or a workspace
      // package only through one of its barrels, as in "../components" or
      // "@sycamore/i18n/server".
      "import-x/no-internal-modules": [
        "error",
        {
          allow: [
            `**/{${barrelNames.join(",")}}`,
            `**/*.{${assetExtensions.join(",")}}`,
            // Installed packages guard their own internals with the
            // "exports" field, and publish APIs like "astro/config" as
            // subpath exports.
            ...installedPackagePatterns(tsconfigRootDir),
          ],
        },
      ],
      // Virtual modules such as astro:content (and the integrations'
      // virtual:sycamore-color-mode/config) only exist inside Astro's build.
      "import-x/no-unresolved": ["error", { ignore: ["^astro:", "^virtual:"] }],
    },
  };
}

/**
 * Globs for the files inside every node_modules folder the project can
 * resolve packages from. Each one spells out the path to its folder, since a
 * leading `**` doesn't cross dot folders, as in a checkout under `.claude`.
 *
 * @param {string} projectDir
 * @returns {string[]} The globs, nearest folder first.
 */
function installedPackagePatterns(projectDir) {
  const patterns = [];
  let dir = path.resolve(projectDir);
  for (;;) {
    const nodeModules = path
      .join(dir, "node_modules")
      .replaceAll(path.sep, "/")
      .replaceAll(/[*?[\]{}()!+@]/g, String.raw`\$&`);
    // pnpm keeps the real files under node_modules/.pnpm.
    patterns.push(`${nodeModules}/**`, `${nodeModules}/.pnpm/**`);
    const parent = path.dirname(dir);
    if (parent === dir) return patterns;
    dir = parent;
  }
}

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

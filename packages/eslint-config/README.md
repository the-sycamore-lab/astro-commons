# @sycamore/eslint-config

An [ESLint](https://eslint.org) flat config for packages and projects built with [Astro](https://astro.build).

## Install

```sh
npm install --save-dev @sycamore/eslint-config eslint
```

Requires ESLint 10.

## Usage

```ts
// eslint.config.ts
import { astroConfig } from "@sycamore/eslint-config";

export default astroConfig({
  tsconfigRootDir: import.meta.dirname,
});
```

For a project with [Tailwind CSS](https://tailwindcss.com) classes, name the stylesheet that imports Tailwind:

```ts
export default astroConfig({
  tsconfigRootDir: import.meta.dirname,
  tailwind: { cssConfigPath: "./src/styles/global.css" },
});
```

`astroConfig()` returns an array of configs, so you can spread it and add your own after it.

## Options

| Option                      | What it is                                                              |
| --------------------------- | ----------------------------------------------------------------------- |
| `tsconfigRootDir`           | The project's directory. Required                                       |
| `tailwind.cssConfigPath`    | The stylesheet that imports Tailwind, relative to the project           |
| `tailwind.customClassnames` | Classes of your own that the Tailwind plugin would otherwise warn about |

## What it includes

- The [`eslint-config-sycamore`](https://github.com/the-sycamore-lab/eslint-config-sycamore) rules for TypeScript, with type-aware linting from the project's `tsconfig.json`
- [`eslint-plugin-astro`](https://github.com/ota-meshi/eslint-plugin-astro)'s recommended rules for `.astro` files
- [`eslint-plugin-tailwindcss`](https://github.com/francoismassart/eslint-plugin-tailwindcss)'s recommended rules, when `tailwind` is set. Class order is left to `prettier-plugin-tailwindcss`
- Browser and Node.js globals
- Ignores for `dist/`, `.astro/`, `.lighthouse/` and `node_modules/`

It also checks two conventions:

- **Barrels.** A file in another folder is only imported through that folder's `index`, `integration`, `content`, `server` or `client` file: `"../components"`, not `"../components/hero.astro"`. Stylesheets, images and installed packages are exempt.
- **Default exports.** Only config files (`*.config.ts`, `*.config.mjs`, …) may have one.

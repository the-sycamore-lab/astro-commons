---
name: astro-conventions
description: Use when creating, editing or reviewing anything in an Astro project of this repository - .astro components and layouts (frontmatter, template, <script>, <style>), package entries and barrels, integrations, content collections and schemas, wording and i18n, Markdown/MDX pages - or when adding a package, section, variant, prop or wording key.
---

# Astro conventions

How Astro code is written in this monorepo (`packages/*`): the template library `@sycamore/handyman`, the
template-agnostic packages it builds on, and client projects such as `handyman-demo`.

The README describes what exists and how a site is put together. This skill is how to write code that fits.

## Before writing

1. An `.astro` file's frontmatter and `<script>` blocks are TypeScript. Invoke every available skill that defines
   TypeScript conventions (e.g. `typescript:typescript-conventions`), even though their descriptions name only
   `.ts` / `.tsx`, and apply their rules to that code. Astro's overrides are in [components.md](components.md).
2. Read the reference for what you are touching:

| Touching                                                                    | Read                                       |
| --------------------------------------------------------------------------- | ------------------------------------------ |
| Any `.astro` file                                                           | [components.md](components.md)             |
| A package's entries, barrels, `package.json`, an integration, a new package | [packages.md](packages.md)                 |
| Collections, schemas, queries, wording (`ui`, `copy`), locales, links       | [content-and-i18n.md](content-and-i18n.md) |
| A client project: pages, layouts, `variants.ts`, `global.css`               | [client-projects.md](client-projects.md)   |

3. For Astro's own APIs, ask the `astro-docs` MCP server instead of relying on memory; the repo is on Astro 7.

## The rules that are broken most easily

- **Templates only reference values.** Ternaries, fallbacks, string building and data shaping go in the
  frontmatter, under a name that says what the value means.
- **No visible text in a library component.** Interface wording comes from `getUi(locale)`, trade wording from
  `getCopy(locale)`, placeholders are filled with `pupa`. A new string is a new key in every language pack.
- **Import through barrels.** Reach into another folder or package only through its `index`, `integration`,
  `content`, `server` or `client` file. ESLint enforces it (`import-x/no-internal-modules`).
- **Each package entry runs in one place.** `/integration`, `/content`, `/server` and `/client` can each import
  only what exists where they run. The type-check doesn't catch an export in the wrong entry.
- **Theme colors only.** daisyUI semantic colors (`bg-base-200`, `text-primary`), never a hex value or a Tailwind
  palette color in a component.
- **Missing data leaves the element out.** An optional field that is unset removes whatever shows it, label and
  wrapper included; a section with nothing to show renders nothing.
- **Links and ids are localized.** `getRelativeLocaleUrl(locale, "/contact")` for hrefs,
  `destructureLocalizedId(entry.id).id` for an id in a URL.

## Naming

| Thing                   | Convention                                                                             |
| ----------------------- | -------------------------------------------------------------------------------------- |
| Files and folders       | kebab-case; the file name is the component or primary export (`call-button.astro`)     |
| Components              | PascalCase, ending in their type: `…Section`, `…Header`, `…Footer`, `…Button`, `…Form` |
| Slot variants           | `<Slot kind><Style>Section`: `HeroFormSection`, `ReviewsGridSection`                   |
| Page layouts (client)   | `<page>-layout.astro`, wrapping `layout.astro`                                         |
| Schemas and their types | `serviceSchema` → `ServiceData`; singletons `companySchema` → `Company`                |
| Queries                 | `getX` for one value, `listX` for a sorted, filterable list                            |
| Integrations            | `handyman()`, `variantSwitcher()`; `xConfig()` when it only hands options to runtime   |
| Integration options     | `ColorModeOptions`, an exported `interface` with a doc comment per field               |
| Virtual modules         | `virtual:sycamore-<package>/config`                                                    |
| Packages                | folder `packages/<name>`, published as `@sycamore/<name>`                              |

## Finishing

Run from the repository root, never from a package, for every project you changed (`npm ci` first if Nx reports
its modules missing, as in a fresh worktree):

```sh
npx nx fix <project>     # eslint --fix and prettier --write
npx nx check <project>   # astro check, eslint, prettier --check, cspell
```

`<project>` is the folder name (`handyman`, `i18n`, `handyman-demo`). `check` covers types, import order, barrel
rules, Tailwind class names and spelling, so fix what it reports instead of formatting by hand.

- cspell flags an unknown word: add real words to `words` in the root `cspell.json` (a demo-only name or Spanish
  word goes in `packages/handyman-demo/cspell.json`), keeping the list sorted.
- ESLint flags a class as unknown: it is a hook for a `<style>` block; add it to `customClassnames` in that
  package's `eslint.config.ts`.
- The README lists every package, entry, export, slot variant and single-style section. Update the table or list
  your change touches.

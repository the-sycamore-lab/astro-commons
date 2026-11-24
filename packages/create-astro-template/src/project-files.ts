import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { formatJson } from "./format-json.ts";
import type { CreateOptions } from "./options.ts";

/** Monorepo-only files in a demo: Nx targets and the Lighthouse audit. */
export const monorepoOnlyFiles: ReadonlySet<string> = new Set([
  ".astro",
  ".env",
  ".lighthouse",
  "dist",
  "lighthouserc.json",
  "node_modules",
  "package-lock.json",
  "project.json",
  "scripts",
]);

/** Writes the files that make a copied demo a standalone project, in place of the monorepo's. */
export async function writeStandaloneFiles(
  target: string,
  repoDir: string,
  options: CreateOptions,
): Promise<void> {
  await writePackageJson(target, repoDir, options);
  await writeCspellConfig(target, repoDir, options);
  await writeFile(path.join(target, ".gitignore"), gitignore);
  await writeFile(path.join(target, "README.md"), formatReadme(options));
}

/** Pins the library to the version the repository holds, and adds the scripts Nx ran. */
async function writePackageJson(
  target: string,
  repoDir: string,
  options: CreateOptions,
): Promise<void> {
  const file = path.join(target, "package.json");
  const pkg = await readJson(file);
  const rootPkg = await readJson(path.join(repoDir, "package.json"));
  const { theme } = options;
  const devDependencies: Record<string, string> = {
    ...(pkg.devDependencies as Record<string, string>),
    "@cspell/dict-es-es": String(
      (rootPkg.devDependencies as Record<string, string>)["@cspell/dict-es-es"],
    ),
  };
  delete devDependencies["@lhci/cli"];
  devDependencies["npm-run-all2"] = runAllVersion;
  const standalone = {
    name: options.packageName,
    private: true,
    type: "module",
    engines: pkg.engines,
    scripts,
    dependencies: {
      ...(pkg.dependencies as Record<string, string>),
      [theme.library]: `^${theme.libraryVersion}`,
    },
    devDependencies: sortKeys(devDependencies),
  };
  await writeFile(file, formatJson(standalone));
}

/** Provides `run-p`. Version 9 needs a newer Node than the demos' `engines`. */
const runAllVersion = "^8.0.4";

/** Named after the demo's Nx targets; `check` and `fix` run their parts in parallel, as the targets do. */
const scripts = {
  setup: "astro sync",
  run: "astro dev --host",
  build: "astro build",
  preview: "astro preview --host",
  check: "npm run setup && run-p --print-label check:*",
  "check:astro": "astro check",
  "check:lint": "eslint .",
  "check:format": "prettier --check .",
  "check:spelling": "cspell --no-progress --unique .",
  fix: "run-p --print-label fix:*",
  "fix:lint": "eslint . --fix",
  "fix:format": "prettier --write .",
};

/** Copies in the settings of the repository's root cspell.json, which the demo imports by a relative path, and adds the company name. */
async function writeCspellConfig(
  target: string,
  repoDir: string,
  options: CreateOptions,
): Promise<void> {
  const file = path.join(target, "cspell.json");
  const demo = await readJson(file);
  const root = await readJson(path.join(repoDir, "cspell.json"));
  const words = new Set([
    ...(root.words as string[]),
    ...(demo.words as string[]),
    ...(options.name.match(/\p{L}{2,}/gu) ?? []),
  ]);
  const standalone = {
    $schema: root.$schema,
    version: root.version,
    import: root.import,
    language: root.language,
    useGitignore: true,
    ignoreRegExpList: root.ignoreRegExpList,
    ignorePaths: ["package-lock.json"],
    words: [...words].toSorted((a, b) =>
      a.localeCompare(b, "en", { sensitivity: "base" }),
    ),
  };
  await writeFile(file, formatJson(standalone));
}

const gitignore = `dist/
.astro/
node_modules/
.env
.env.production
.DS_Store
`;

function formatReadme({ name, theme }: CreateOptions): string {
  return `# ${name}

A site built on [\`${theme.library}\`](https://www.npmjs.com/package/${theme.library}), created with \`npm init @sycamore-lab/astro-template\` from the \`${theme.name}\` demo.

## Commands

- \`npm run setup\`: generates Astro's types, which \`check\` runs first
- \`npm run run\`: dev server at http://localhost:4321, with the variant switcher
- \`npm run build\`: production build to \`dist/\`
- \`npm run preview\`: serves the build locally
- \`npm run check\`: type-check, lint, format-check and spell-check, in parallel
- \`npm run fix\`: autofix lint and formatting, in parallel

## What to fill in

The project starts as a copy of the demo with the company name set. Everything else is still the demo's: contact details, site, wording and photos.

- \`astro.config.mjs\`: \`site\`, and the languages in \`i18n\`. A language you drop also drops its folders in \`src/content/\` and \`src/pages/\`.
- \`src/content/company.yaml\`: what is true about the business in every language: name, contact details, address. Optional fields can be deleted; whatever shows them is then left out.
- \`src/content/<locale>/company.yaml\`: the rest, in each language: tagline, hours, credentials. It is laid over the file above key by key.
- \`src/content/<locale>/\`: the other collections (services, areas, reviews, FAQs, team…), and \`text.yaml\` for wording.
- \`src/pages/\`: one Markdown or MDX file per page and language.
- \`src/layouts/\`: the library sections each page stacks.
- \`src/config/variants.ts\`: which variant each swappable section uses.
- \`src/styles/global.css\`: the color theme, one of the files in the library's \`src/styles/themes/\`.
- \`.env\`: \`WEB3_FORMS_KEY\`, see \`.env.example\`.
- \`public/\`: favicon and client photos.

Field docs are in the library's \`src/content/schemas.ts\`.
`;
}

async function readJson(file: string): Promise<Record<string, unknown>> {
  return JSON.parse(await readFile(file, "utf8")) as Record<string, unknown>;
}

function sortKeys(record: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(record).toSorted(([a], [b]) => a.localeCompare(b)),
  );
}

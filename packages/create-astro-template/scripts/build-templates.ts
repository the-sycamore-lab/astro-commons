// Copies every demo in packages/*-demo/ into templates/<theme>/ as a standalone project, and writes
// templates/manifest.json. Run by the package's `build` target, before it is published.
import { execFileSync } from "node:child_process";
import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { parse } from "yaml";

import type { TemplateManifest, ThemeTemplate } from "../src/manifest.ts";
import { gitignoreFileName, manifestFileName } from "../src/manifest.ts";

const packageDir = fileURLToPath(new URL("..", import.meta.url));
const packagesDir = path.dirname(packageDir);
const rootDir = path.dirname(packagesDir);
const templatesDir = path.join(packageDir, "templates");

/** Monorepo-only files: Nx targets and the Lighthouse audit. */
const excluded = new Set([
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

async function main(): Promise<void> {
  await rm(templatesDir, { recursive: true, force: true });
  const demos = (await readdir(packagesDir))
    .filter((name) => name.endsWith("-demo"))
    .toSorted();
  const themes: ThemeTemplate[] = [];
  for (const demo of demos) {
    themes.push(await buildTemplate(demo));
  }
  // The package's .gitignore lists templates/, which Prettier would otherwise skip.
  execFileSync(
    "npx",
    ["prettier", "--write", "--log-level=warn", "--ignore-path=", "."],
    { cwd: templatesDir, stdio: "inherit" },
  );
  const manifest: TemplateManifest = { themes };
  await writeFile(
    path.join(templatesDir, manifestFileName),
    `${JSON.stringify(manifest, null, 2)}\n`,
  );
  process.stdout.write(
    `Built ${themes.length} templates: ${themes.map((theme) => theme.name).join(", ")}\n`,
  );
}

async function buildTemplate(demo: string): Promise<ThemeTemplate> {
  const demoDir = path.join(packagesDir, demo);
  const target = path.join(templatesDir, demo.replace(/-demo$/u, ""));
  await mkdir(target, { recursive: true });
  await cp(demoDir, target, {
    recursive: true,
    filter: (source) => !excluded.has(path.basename(source)),
  });
  const theme = await describeTheme(demo, demoDir);
  await writePackageJson(target);
  await writeCspellConfig(target);
  await writeFile(path.join(target, gitignoreFileName), gitignore);
  await writeFile(path.join(target, "README.md"), formatReadme(theme));
  return theme;
}

async function describeTheme(
  demo: string,
  demoDir: string,
): Promise<ThemeTemplate> {
  const name = demo.replace(/-demo$/u, "");
  const library = await readJson(path.join(packagesDir, name, "package.json"));
  const config = await readFile(path.join(demoDir, "astro.config.mjs"), "utf8");
  const css = await readFile(
    path.join(demoDir, "src/styles/global.css"),
    "utf8",
  );
  const { defaultLocale, locales } = readLocales(config);
  const company = parse(
    await readFile(
      path.join(demoDir, "src/content", defaultLocale, "company.yaml"),
      "utf8",
    ),
  ) as { name: string };
  return {
    name,
    description: String(library.description),
    library: String(library.name),
    colorThemes: await listColorThemes(name, css),
    defaultLocale,
    locales,
    demo: {
      packageName: demo,
      companyName: company.name,
      site: match(config, /\bsite:\s*"([^"]+)"/u, "site"),
    },
  };
}

function readLocales(config: string): {
  defaultLocale: string;
  locales: string[];
} {
  const defaultLocale = match(
    config,
    /\bdefaultLocale:\s*"([^"]+)"/u,
    "defaultLocale",
  );
  const list = match(config, /\blocales:\s*\[([^\]]*)\]/u, "locales");
  const locales = [...list.matchAll(/"([^"]+)"/gu)].map(([, locale]) =>
    String(locale),
  );
  return {
    defaultLocale,
    locales: [
      defaultLocale,
      ...locales.filter((locale) => locale !== defaultLocale),
    ],
  };
}

/** The demo's own color theme first, as the library's default. */
async function listColorThemes(name: string, css: string): Promise<string[]> {
  const files = await readdir(
    path.join(packagesDir, name, "src/styles/themes"),
  );
  const all = files
    .filter((file) => file.endsWith(".css"))
    .map((file) => file.replace(/\.css$/u, ""))
    .toSorted();
  const current = match(css, /\/styles\/themes\/([^"]+)\.css"/u, "theme");
  return [current, ...all.filter((theme) => theme !== current)];
}

/** Pins the workspace's own packages to the versions this release publishes, and adds the scripts Nx ran. */
async function writePackageJson(target: string): Promise<void> {
  const file = path.join(target, "package.json");
  const pkg = await readJson(file);
  const rootPkg = await readJson(path.join(rootDir, "package.json"));
  const rootDevDependencies = rootPkg.devDependencies as Record<string, string>;
  const devDependencies: Record<string, string> = {
    ...(pkg.devDependencies as Record<string, string>),
    "@cspell/dict-es-es": String(rootDevDependencies["@cspell/dict-es-es"]),
  };
  delete devDependencies["@lhci/cli"];
  const ordered = {
    name: pkg.name,
    private: true,
    type: "module",
    engines: pkg.engines,
    scripts,
    dependencies: await pinWorkspaceVersions(
      pkg.dependencies as Record<string, string>,
    ),
    devDependencies: sortKeys(devDependencies),
  };
  await writeFile(file, `${JSON.stringify(ordered, null, 2)}\n`);
}

const scripts = {
  dev: "astro dev --host",
  build: "astro build",
  preview: "astro preview --host",
  check:
    "astro check && eslint . && prettier --check . && cspell --no-progress --unique .",
  fix: "eslint . --fix && prettier --write .",
};

async function pinWorkspaceVersions(
  dependencies: Record<string, string>,
): Promise<Record<string, string>> {
  const versions = await readWorkspaceVersions();
  return Object.fromEntries(
    Object.entries(dependencies).map(([name, range]) => [
      name,
      versions.has(name) ? `^${versions.get(name)}` : range,
    ]),
  );
}

async function readWorkspaceVersions(): Promise<Map<string, string>> {
  const folders = await readdir(packagesDir);
  const manifests = await Promise.all(
    folders.map((folder) =>
      readJson(path.join(packagesDir, folder, "package.json")),
    ),
  );
  return new Map(
    manifests.map((pkg) => [String(pkg.name), String(pkg.version)]),
  );
}

/** Copies in the settings of the monorepo's root cspell.json, which the demo imports by a relative path. */
async function writeCspellConfig(target: string): Promise<void> {
  const file = path.join(target, "cspell.json");
  const demo = await readJson(file);
  const root = await readJson(path.join(rootDir, "cspell.json"));
  const words = new Set([
    ...(root.words as string[]),
    ...(demo.words as string[]),
  ]);
  const merged = {
    $schema: root.$schema,
    version: root.version,
    import: root.import,
    language: root.language,
    useGitignore: true,
    ignoreRegExpList: root.ignoreRegExpList,
    ignorePaths: demo.ignorePaths,
    words: [...words].toSorted((a, b) =>
      a.localeCompare(b, "en", { sensitivity: "base" }),
    ),
  };
  await writeFile(file, `${JSON.stringify(merged, null, 2)}\n`);
}

function formatReadme(theme: ThemeTemplate): string {
  return `# ${theme.demo.companyName}

A client site built on [\`${theme.library}\`](https://www.npmjs.com/package/${theme.library}), created with \`npm init @sycamore-lab/astro-template\`.

## Commands

| Command           | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| \`npm run dev\`     | Dev server at http://localhost:4321, with the variant switcher |
| \`npm run build\`   | Production build to \`dist/\`                                     |
| \`npm run preview\` | Serves the build locally                                        |
| \`npm run check\`   | Type-check, lint, format-check and spell-check                  |
| \`npm run fix\`     | Autofix lint and formatting                                     |

## What to fill in

The project starts as a copy of the theme's demo, with the company name, contact details, site and languages set. Everything else is still the demo's wording.

- \`src/content/<locale>/company.yaml\`: what is true about the business. Optional fields can be deleted; whatever shows them is then left out.
- \`src/content/<locale>/\`: the other collections (services, areas, reviews, FAQs, team…), and \`text.yaml\` for wording.
- \`src/pages/\`: one Markdown or MDX file per page and language.
- \`src/layouts/\`: the library sections each page stacks.
- \`src/config/variants.ts\`: which variant each swappable section uses.
- \`src/styles/global.css\`: the color theme (${theme.colorThemes.join(", ")}).
- \`.env\`: \`WEB3_FORMS_KEY\`, see \`.env.example\`.
- \`public/\`: favicon and client photos.

Field docs are in the library's \`src/content/schemas.ts\`.
`;
}

const gitignore = `dist/
.astro/
node_modules/
.env
.env.production
.DS_Store
`;

async function readJson(file: string): Promise<Record<string, unknown>> {
  return JSON.parse(await readFile(file, "utf8")) as Record<string, unknown>;
}

function sortKeys(record: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(record).toSorted(([a], [b]) => a.localeCompare(b)),
  );
}

function match(text: string, pattern: RegExp, what: string): string {
  const value = pattern.exec(text)?.[1];
  if (value === undefined) {
    throw new Error(`Could not find ${what} in the demo.`);
  }
  return value;
}

// Last, so the module-level constants above are initialized before it runs.
await main();

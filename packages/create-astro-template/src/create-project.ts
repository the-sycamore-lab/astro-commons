import { cp, readdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import { gitignoreFileName } from "./manifest.ts";
import type { CreateOptions } from "./options.ts";
import {
  replaceAllStrings,
  setAstroLocales,
  setAstroSite,
  setColorTheme,
  setCompanyDetails,
} from "./transforms.ts";
import { UsageError } from "./usage-error.ts";

/** Copies the theme's template into `options.directory` and fills in the client's details. */
export async function createProject(
  options: CreateOptions,
  templatesDir: string,
): Promise<void> {
  const target = path.resolve(options.directory);
  await ensureEmpty(target);
  await cp(path.join(templatesDir, options.theme.name), target, {
    recursive: true,
  });
  await rename(
    path.join(target, gitignoreFileName),
    path.join(target, ".gitignore"),
  );
  await removeUnusedLocales(target, options);
  await replaceDemoValues(target, options);
  await editFile(target, "astro.config.mjs", (config) =>
    editAstroConfig(config, options),
  );
  await editFile(target, "src/styles/global.css", (css) =>
    setColorTheme(css, options.theme.library, options.colorTheme),
  );
  await editCompanyFiles(target, options);
  await editFile(target, "cspell.json", (cspell) =>
    addSpellingWords(cspell, options.company.name),
  );
}

async function ensureEmpty(target: string): Promise<void> {
  const entries = await readdir(target).catch(() => []);
  if (entries.length > 0) {
    throw new UsageError(`${target} already exists and is not empty.`);
  }
}

async function removeUnusedLocales(
  target: string,
  options: CreateOptions,
): Promise<void> {
  const unused = options.theme.locales.filter(
    (locale) => !options.locales.includes(locale),
  );
  const folders = unused.flatMap((locale) => [
    path.join(target, "src/content", locale),
    path.join(target, "src/pages", locale),
  ]);
  await Promise.all(
    folders.map((folder) => rm(folder, { recursive: true, force: true })),
  );
}

async function replaceDemoValues(
  target: string,
  options: CreateOptions,
): Promise<void> {
  const { demo } = options.theme;
  const replacements = new Map([
    [demo.companyName, options.company.name],
    [demo.packageName, options.packageName],
  ]);
  if (options.company.site !== undefined) {
    replacements.set(demo.site, options.company.site);
  }
  const files = await listTextFiles(target);
  await Promise.all(
    files.map((file) =>
      editFile(target, file, (text) => replaceAllStrings(text, replacements)),
    ),
  );
}

function editAstroConfig(config: string, options: CreateOptions): string {
  const { site } = options.company;
  const withLocales = setAstroLocales(config, options.locales);
  return site === undefined ? withLocales : setAstroSite(withLocales, site);
}

async function editCompanyFiles(
  target: string,
  options: CreateOptions,
): Promise<void> {
  await Promise.all(
    options.locales.map((locale) =>
      editFile(target, `src/content/${locale}/company.yaml`, (yaml) =>
        setCompanyDetails(yaml, options.company),
      ),
    ),
  );
}

/** So `cspell` passes on the company name in a fresh project. */
function addSpellingWords(cspell: string, companyName: string): string {
  const words = companyName.match(/\p{L}{2,}/gu) ?? [];
  const entries = words.map((word) => `    ${JSON.stringify(word)},\n`);
  return cspell.replace(/("words": \[\n)/u, `$1${entries.join("")}`);
}

async function listTextFiles(target: string): Promise<string[]> {
  const entries = await readdir(target, {
    recursive: true,
    withFileTypes: true,
  });
  return entries
    .filter((entry) => entry.isFile() && isTextFile(entry.name))
    .map((entry) =>
      path.relative(target, path.join(entry.parentPath, entry.name)),
    );
}

function isTextFile(fileName: string): boolean {
  return textExtensions.has(path.extname(fileName)) || fileName.startsWith(".");
}

const textExtensions = new Set([
  ".astro",
  ".css",
  ".js",
  ".json",
  ".md",
  ".mdx",
  ".mjs",
  ".svg",
  ".ts",
  ".txt",
  ".yaml",
  ".yml",
]);

async function editFile(
  target: string,
  file: string,
  edit: (text: string) => string,
): Promise<void> {
  const filePath = path.join(target, file);
  const text = await readFile(filePath, "utf8");
  const edited = edit(text);
  if (edited !== text) {
    await writeFile(filePath, edited);
  }
}

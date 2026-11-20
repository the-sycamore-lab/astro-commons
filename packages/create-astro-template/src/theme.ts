import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

import { parse } from "yaml";

/** Reads a theme from a checkout of the repository: its demo, its library's package.json and its color theme files. */
export async function describeTheme(
  repoDir: string,
  name: string,
): Promise<ThemeTemplate> {
  const demoDir = path.join(repoDir, "packages", `${name}-demo`);
  const library = JSON.parse(
    await readFile(
      path.join(repoDir, "packages", name, "package.json"),
      "utf8",
    ),
  ) as { name: string; version: string };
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
    library: library.name,
    libraryVersion: library.version,
    colorThemes: await listColorThemes(repoDir, name, css),
    defaultLocale,
    locales,
    demo: {
      packageName: `${name}-demo`,
      companyName: company.name,
      site: match(config, /\bsite:\s*"([^"]+)"/u, "site"),
    },
  };
}

export type ThemeTemplate = {
  /** The theme's folder in the repository, such as `handyman-solo`. */
  readonly name: string;
  /** The template library the project depends on, such as `@sycamore-lab/astro-handyman-solo`. */
  readonly library: string;
  readonly libraryVersion: string;
  /** Default first. */
  readonly colorThemes: readonly string[];
  readonly defaultLocale: string;
  /** Default first. */
  readonly locales: readonly string[];
  /** The demo's values, which the client's replace wherever they appear. */
  readonly demo: {
    readonly packageName: string;
    readonly companyName: string;
    readonly site: string;
  };
};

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
async function listColorThemes(
  repoDir: string,
  name: string,
  css: string,
): Promise<string[]> {
  const files = await readdir(
    path.join(repoDir, "packages", name, "src/styles/themes"),
  );
  const all = files
    .filter((file) => file.endsWith(".css"))
    .map((file) => file.replace(/\.css$/u, ""))
    .toSorted();
  const current = match(css, /\/styles\/themes\/([^"]+)\.css"/u, "theme");
  return [current, ...all.filter((theme) => theme !== current)];
}

function match(text: string, pattern: RegExp, what: string): string {
  const value = pattern.exec(text)?.[1];
  if (value === undefined) {
    throw new Error(`Could not find ${what} in the demo.`);
  }
  return value;
}

import { readFile } from "node:fs/promises";
import path from "node:path";

import { parse } from "yaml";

import { readCommittedFile } from "./repository.ts";

/** Reads a theme from a clone of the repository: its demo, checked out, and its library's package.json. */
export async function describeTheme(
  repoDir: string,
  name: string,
): Promise<ThemeTemplate> {
  const demoPackageName = `${name}-demo`;
  const demoDir = path.join(repoDir, "packages", demoPackageName);
  const library = JSON.parse(
    await readCommittedFile(repoDir, `packages/${name}/package.json`),
  ) as { name: string; version: string };
  const config = await readFile(path.join(demoDir, "astro.config.mjs"), "utf8");
  const defaultLocale =
    /\bdefaultLocale:\s*"([^"]+)"/u.exec(config)?.[1] ?? "en";
  const locales = readLocales(config) ?? [defaultLocale];
  const names = await readDemoNames(
    path.join(demoDir, "src/content"),
    defaultLocale,
    locales,
  );
  return {
    name,
    library: library.name,
    libraryVersion: library.version,
    demo: {
      packageName: demoPackageName,
      ...names,
      defaultLocale,
      locales,
    },
  };
}

/**
 * The demo's names as the default language writes them, and the other names its other languages and the
 * shared company.yaml use. A language's own company.yaml is laid over the shared one key by key, at every depth.
 */
async function readDemoNames(
  contentDir: string,
  defaultLocale: string,
  locales: readonly string[],
): Promise<DemoNames> {
  const shared = await readCompany(path.join(contentDir, "company.yaml"));
  const [local = {}, ...others] = await Promise.all(
    [
      defaultLocale,
      ...locales.filter((locale) => locale !== defaultLocale),
    ].map((locale) =>
      readCompany(path.join(contentDir, locale, "company.yaml")),
    ),
  );
  const companyName = local.name ?? shared.name ?? "";
  const shortName = local.logo?.text ?? shared.logo?.text;
  const known: readonly (string | undefined)[] = [companyName, shortName];
  const otherNames = [
    ...new Set(
      [shared, ...others].flatMap((company) => [
        company.name,
        company.logo?.text,
      ]),
    ),
  ].filter(
    (other): other is string => other !== undefined && !known.includes(other),
  );
  const ownerName = local.owner?.name ?? shared.owner?.name;
  return { companyName, shortName, otherNames, ownerName };
}

type DemoNames = Pick<
  ThemeTemplate["demo"],
  "companyName" | "shortName" | "otherNames" | "ownerName"
>;

/** The `locales` array of the demo's astro.config.mjs, or `undefined` when it has one language and no `i18n`. */
export function readLocales(config: string): string[] | undefined {
  const list = localesPattern.exec(config)?.[1];
  return list === undefined
    ? undefined
    : [...list.matchAll(/"([^"]+)"/gu)].flatMap(([, locale]) => locale ?? []);
}

export const localesPattern = /\blocales:\s*\[([^\]]*)\]/u;

/** One of the demo's company.yaml files: the one every locale shares, or a locale's own, laid over it. */
async function readCompany(file: string): Promise<DemoCompany> {
  const text = await readFile(file, "utf8").catch(() => "");
  return (parse(text) as DemoCompany | null) ?? {};
}

type DemoCompany = {
  readonly name?: string;
  readonly logo?: { readonly text?: string };
  readonly owner?: { readonly name?: string };
};

export type ThemeTemplate = {
  /** The theme's folder in the repository, such as `handyman-solo`. */
  readonly name: string;
  /** The template library the project depends on, such as `@sycamore-lab/astro-handyman-solo`. */
  readonly library: string;
  readonly libraryVersion: string;
  /** The demo's values, which the client's replace wherever they appear. */
  readonly demo: {
    readonly packageName: string;
    readonly companyName: string;
    /** The name on the logo (`logo.text`), such as "Fairwater" for Fairwater Plumbing. */
    readonly shortName: string | undefined;
    /**
     * The company's and the logo's names in the demo's other languages, when they differ from the default's:
     * "Kwai Fung Label Printing" beside 葵豐標籤印刷.
     */
    readonly otherNames: readonly string[];
    readonly ownerName: string | undefined;
    readonly defaultLocale: string;
    /** Every language the demo is written in, the default one included. */
    readonly locales: readonly string[];
  };
};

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
  const contentDir = path.join(demoDir, "src/content");
  const company = {
    ...(await readCompany(path.join(contentDir, "company.yaml"))),
    ...(await readCompany(
      path.join(contentDir, defaultLocale, "company.yaml"),
    )),
  };
  return {
    name,
    library: library.name,
    libraryVersion: library.version,
    demo: { packageName: demoPackageName, companyName: company.name ?? "" },
  };
}

/** One of the demo's company.yaml files: the one every locale shares, or a locale's own, laid over it. */
async function readCompany(file: string): Promise<{ name?: string }> {
  const text = await readFile(file, "utf8").catch(() => "");
  return (parse(text) as { name?: string } | null) ?? {};
}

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
  };
};

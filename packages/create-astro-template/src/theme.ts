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
    demo: { packageName: demoPackageName, companyName: company.name },
  };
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

import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { createProject } from "./create-project.ts";
import type { CreateOptions } from "./options.ts";
import { parseCommandLine, resolveOptions, resolveTheme } from "./options.ts";
import { listThemes } from "./repository.ts";
import { describeTheme } from "./theme.ts";

/** This checkout stands in for the clone: it has every package checked out. */
export const repoDir = fileURLToPath(new URL("../../..", import.meta.url));
export const themes = await listThemes(repoDir);

/** The options for a project in `parent`/acme-site, as the command line with `flags` gives them. */
export async function prepareProject(
  parent: string,
  theme: string,
  name = "Acme Plumbing",
  flags: readonly string[] = [],
): Promise<CreateOptions> {
  const commandLine = parseCommandLine([
    path.join(parent, "acme-site"),
    "--name",
    name,
    "--theme",
    theme,
    ...flags,
  ]);
  if (!commandLine) {
    throw new Error("Expected a command line");
  }
  const resolved = resolveTheme(commandLine, themes);
  return resolveOptions(commandLine, await describeTheme(repoDir, resolved));
}

/** The language of a theme's demo pages outside a language folder, which every project keeps. */
export async function readDefaultLocale(theme: string): Promise<string> {
  return (await describeTheme(repoDir, theme)).demo.defaultLocale;
}

export async function createTestProject(
  parent: string,
  theme: string,
  name?: string,
  flags?: readonly string[],
): Promise<CreatedProject> {
  const options = await prepareProject(parent, theme, name, flags);
  await createProject(options, repoDir);
  return {
    options,
    read: (file) => readFile(path.join(options.directory, file), "utf8"),
    exists: (file) => existsSync(path.join(options.directory, file)),
    readAll: async (folder) => {
      const directory = path.join(options.directory, folder);
      if (!existsSync(directory)) return "";
      const files = await listFiles(directory);
      const texts = await Promise.all(
        files.map((file) => readFile(file, "utf8")),
      );
      return texts.join("\n");
    },
    listLocaleFolders: async (folder) => {
      const entries = await readdir(path.join(options.directory, folder), {
        withFileTypes: true,
      });
      return entries
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
        .filter((entry) => options.theme.demo.locales.includes(entry))
        .toSorted();
    },
  };
}

export type CreatedProject = {
  readonly options: CreateOptions;
  readonly read: (file: string) => Promise<string>;
  readonly exists: (file: string) => boolean;
  /** Every file under `folder`, joined; "" when there is no such folder. */
  readonly readAll: (folder: string) => Promise<string>;
  /** The folders of `folder` named after one of the demo's languages, sorted. */
  readonly listLocaleFolders: (folder: string) => Promise<string[]>;
};

async function listFiles(folder: string): Promise<string[]> {
  const entries = await readdir(folder, {
    recursive: true,
    withFileTypes: true,
  });
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => path.join(entry.parentPath, entry.name));
}

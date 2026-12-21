import { cp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import { emptyMadeUpContent, keepLocales } from "./demo-content.ts";
import type { CreateOptions } from "./options.ts";
import { monorepoOnlyFiles, writeStandaloneFiles } from "./project-files.ts";
import type { YamlEdits } from "./transforms.ts";
import {
  replaceAllStrings,
  replaceInMarkdown,
  replaceInYaml,
} from "./transforms.ts";
import { UsageError } from "./usage-error.ts";

/**
 * Copies the theme's demo from a clone of the repository into `options.directory`, as a standalone project
 * under the client's name. On failure, removes what it wrote, so the command can be run again.
 */
export async function createProject(
  options: CreateOptions,
  repoDir: string,
): Promise<void> {
  const target = path.resolve(options.directory);
  const existed = await ensureEmpty(target);
  try {
    await copyDemo(target, repoDir, options);
  } catch (error) {
    await removeWritten(target, existed);
    throw error;
  }
}

async function copyDemo(
  target: string,
  repoDir: string,
  options: CreateOptions,
): Promise<void> {
  await cp(
    path.join(repoDir, "packages", options.theme.demo.packageName),
    target,
    {
      recursive: true,
      filter: (source) => !monorepoOnlyFiles.has(path.basename(source)),
    },
  );
  await keepLocales(target, options);
  if (options.blank) {
    await emptyMadeUpContent(target);
  }
  await replaceDemoValues(target, options);
  await writeStandaloneFiles(target, repoDir, options);
}

/** Fails unless `target` is missing or an empty directory. Returns whether it exists. */
export async function ensureEmpty(target: string): Promise<boolean> {
  const entries = await readdir(target).catch((error: unknown) => {
    if (isErrorCode(error, "ENOENT")) {
      return undefined;
    }
    throw new UsageError(
      `Cannot create the project in ${target}: ${String(error)}`,
    );
  });
  if (entries !== undefined && entries.length > 0) {
    throw new UsageError(`${target} already exists and is not empty.`);
  }
  return entries !== undefined;
}

/** Empties a directory that was empty before, such as the current one, rather than removing it. */
async function removeWritten(target: string, existed: boolean): Promise<void> {
  if (!existed) {
    await rm(target, { recursive: true, force: true });
    return;
  }
  const entries = await readdir(target);
  await Promise.all(
    entries.map((entry) =>
      rm(path.join(target, entry), { recursive: true, force: true }),
    ),
  );
}

/**
 * Puts the client's name and package name wherever the demo's appear, on the logo included. The demo's legal
 * name is removed, since it would otherwise turn into a made-up entity ("Acme LLC"). All other facts, contact
 * details included, are still the demo's.
 */
async function replaceDemoValues(
  target: string,
  options: CreateOptions,
): Promise<void> {
  const { demo } = options.theme;
  const replacements = new Map([
    [demo.companyName, options.name],
    [demo.packageName, options.packageName],
  ]);
  // A logo that reads as the owner's name ("Dana Reyes") is a person in the wording, not the company.
  if (demo.shortName !== undefined && demo.shortName !== demo.ownerName) {
    replacements.set(demo.shortName, options.name);
  }
  for (const otherName of demo.otherNames) {
    if (otherName !== demo.ownerName) replacements.set(otherName, options.name);
  }
  const files = await listTextFiles(target);
  await Promise.all(
    files.map((file) =>
      editFile(target, file, (text) => {
        if (isYaml(file)) {
          return editYaml(file, text, replacements, options);
        }
        const replaced = isMarkdown(file)
          ? replaceInMarkdown(text, replacements)
          : replaceAllStrings(text, replacements);
        return replaced.replaceAll(legalNamePattern, "company.name");
      }),
    ),
  );
}

/** A page that reads the legal name, which is removed, would print "undefined". */
const legalNamePattern = /(?<![\w.])company\.legalName\b/gu;

/** Only re-serializes a YAML file that needs a change, so the others keep their exact formatting. */
function editYaml(
  file: string,
  text: string,
  replacements: ReadonlyMap<string, string>,
  options: CreateOptions,
): string {
  const isCompany = path.basename(file) === "company.yaml";
  const needsEdit =
    (isCompany && /^(?:legalName|logo):/mu.test(text)) ||
    [...replacements.keys()].some((key) => text.includes(key));
  if (!needsEdit) {
    return text;
  }
  return replaceInYaml(
    text,
    replacements,
    isCompany ? companyEdits(options) : {},
  );
}

/** For the company.yaml every language shares and each language's own, whichever holds the key. */
function companyEdits(options: CreateOptions): YamlEdits {
  return {
    set: new Map([
      ["logo.text", options.name],
      ["logo.mark", toInitials(options.name)],
    ]),
    // The second line of the demo's logo ("Plumbing & Drain") finishes the demo's name.
    remove: ["legalName", "logo.subtext"],
  };
}

/** The monogram beside the name on the logo: "AP" for Acme Plumbing. */
function toInitials(name: string): string {
  const words = name.match(/[\p{L}\p{N}]+/gu) ?? [];
  return words
    .slice(0, 3)
    .map((word) => [...word][0]?.toUpperCase() ?? "")
    .join("");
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

function isMarkdown(fileName: string): boolean {
  return [".md", ".mdx"].includes(path.extname(fileName));
}

function isYaml(fileName: string): boolean {
  return [".yaml", ".yml"].includes(path.extname(fileName));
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

function isErrorCode(error: unknown, code: string): boolean {
  return error instanceof Error && "code" in error && error.code === code;
}

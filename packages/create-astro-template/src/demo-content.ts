import { readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import type { CreateOptions } from "./options.ts";
import { localesPattern } from "./theme.ts";
import { emptyYamlKeys, removeMarkdownBody } from "./transforms.ts";

/** Removes the content and pages of the demo's languages that are not in `options.locales`, and their entry in astro.config.mjs. */
export async function keepLocales(
  target: string,
  options: CreateOptions,
): Promise<void> {
  const { demo } = options.theme;
  const dropped = demo.locales.filter(
    (locale) => !options.locales.includes(locale),
  );
  if (dropped.length === 0) {
    return;
  }
  await Promise.all(
    dropped.flatMap((locale) =>
      ["content", "pages"].map((folder) =>
        rm(path.join(target, "src", folder, locale), {
          recursive: true,
          force: true,
        }),
      ),
    ),
  );
  const configFile = path.join(target, "astro.config.mjs");
  const config = await readFile(configFile, "utf8");
  const kept = options.locales.map((locale) => JSON.stringify(locale));
  await writeFile(
    configFile,
    config.replace(localesPattern, `locales: [${kept.join(", ")}]`),
  );
}

/**
 * Empties what a demo makes up about its company and a client has to earn or write: reviews, the team,
 * specials, past works, blog posts and the about page's story, and the industrial demos' customers, distributors, plants,
 * capabilities and company facts: figures, certificates, equipment, testing,
 * history, sales contacts, downloads, photos and commitments. What every site needs stays as an
 * example to write over: contact details, services and wording, and the
 * ratings, which the demos' reviews pages read.
 */
export async function emptyMadeUpContent(target: string): Promise<void> {
  const contentDir = path.join(target, "src", "content");
  const content = await listFiles(contentDir);
  const pages = await listFiles(path.join(target, "src", "pages"));
  await Promise.all([
    ...content.map(async (file) => {
      const [, collection] = path.relative(contentDir, file).split(path.sep);
      if (madeUpFolders.has(collection ?? "")) {
        await rm(file);
      } else if (madeUpLists.has(collection ?? "")) {
        await editFile(file, emptyYamlList);
      } else if (path.basename(file) === "company.yaml") {
        await editFile(file, (yaml) => emptyYamlKeys(yaml, madeUpCompanyKeys));
      }
    }),
    ...pages
      .filter((file) => aboutPages.has(path.basename(file)))
      .map((file) => editFile(file, removeMarkdownBody)),
  ]);
}

const aboutPages: ReadonlySet<string> = new Set(["about.md", "about.mdx"]);

/** The collections held as a folder of Markdown files per language. */
const madeUpFolders: ReadonlySet<string> = new Set(["blog", "works"]);

/** The collections held as one YAML list per language. */
const madeUpLists: ReadonlySet<string> = new Set([
  "capabilities.yaml",
  "customers.yaml",
  "distributors.yaml",
  "locations.yaml",
  "reviews.yaml",
  "specials.yaml",
  "team.yaml",
  "testimonials.yaml",
]);

/** The lists in company.yaml, at the content's root or per language, that the industrial demos make up. */
const madeUpCompanyKeys: readonly string[] = [
  "certificates",
  "commitment",
  "downloads",
  "equipment",
  "inspection",
  "photos",
  "salesContacts",
  "stats",
  "timeline",
];

/** Keeps the comments at the top, which name the collection's schema. */
function emptyYamlList(yaml: string): string {
  const lines = yaml.split("\n");
  const firstEntry = lines.findIndex(
    (line) => line.trim() !== "" && !line.startsWith("#"),
  );
  const header = lines.slice(0, Math.max(firstEntry, 0)).join("\n").trimEnd();
  return `${header}${header ? "\n\n" : ""}[]\n`;
}

async function listFiles(folder: string): Promise<string[]> {
  const entries = await readdir(folder, {
    recursive: true,
    withFileTypes: true,
  });
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => path.join(entry.parentPath, entry.name));
}

async function editFile(
  file: string,
  edit: (text: string) => string,
): Promise<void> {
  await writeFile(file, edit(await readFile(file, "utf8")));
}

import { readdir, readFile, writeFile } from "node:fs/promises";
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
  const spelling = await readSpelling(target, repoDir, options);
  await writePackageJson(target, spelling, options);
  await writeFile(path.join(target, ".gitignore"), gitignore);
  await writeFile(path.join(target, "README.md"), formatReadme(options));
  // Last, as it keeps only the words the project's other files use.
  await writeCspellConfig(target, spelling, options);
}

/** Pins the library to the version the repository holds, and adds the scripts Nx ran. */
async function writePackageJson(
  target: string,
  spelling: Spelling,
  options: CreateOptions,
): Promise<void> {
  const file = path.join(target, "package.json");
  const pkg = await readJson(file);
  const { theme } = options;
  const demoOnly = new Set(["@lhci/cli", ...spelling.droppedDictionaries]);
  const devDependencies = Object.fromEntries([
    ...Object.entries(pkg.devDependencies as Record<string, string>).filter(
      ([dependency]) => !demoOnly.has(dependency),
    ),
    ...Object.entries(spelling.dictionaries),
  ]);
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

/**
 * The repository's root cspell.json, which the demo imports by a relative path, with the demo's own words,
 * cut down to the languages the project keeps.
 */
async function readSpelling(
  target: string,
  repoDir: string,
  options: CreateOptions,
): Promise<Spelling> {
  const rootPkg = await readJson(path.join(repoDir, "package.json"));
  const root = await readJson(path.join(repoDir, "cspell.json"));
  const demo = await readJson(path.join(target, "cspell.json"));
  const versions = rootPkg.devDependencies as Record<string, string>;
  const kept = localeSpellings.filter(({ locale }) =>
    options.locales.includes(locale),
  );
  const dropped = localeSpellings.filter(
    (spelling) => !kept.includes(spelling),
  );
  const isDropped = (setting: string): boolean =>
    dropped.some(({ marker }) => setting.includes(marker));
  return {
    config: {
      $schema: root.$schema,
      version: root.version,
      import: omitEmpty(
        (root.import as string[]).filter((entry) => !isDropped(entry)),
      ),
      language: (root.language as string)
        .split(",")
        .filter(
          (language) => !dropped.some(({ locale }) => locale === language),
        )
        .join(","),
      useGitignore: true,
      ignoreRegExpList: omitEmpty(
        (root.ignoreRegExpList as string[]).filter(
          (entry) => !isDropped(entry),
        ),
      ),
      ignorePaths: ["package-lock.json"],
    },
    words: [...(root.words as string[]), ...(demo.words as string[])],
    dictionaries: Object.fromEntries(
      kept.flatMap(({ dictionary }) =>
        dictionary === undefined
          ? []
          : [[dictionary, String(versions[dictionary])]],
      ),
    ),
    droppedDictionaries: dropped.flatMap(({ dictionary }) => dictionary ?? []),
  };
}

/** What the root cspell.json sets up for one language, found there by `marker`. */
const localeSpellings: readonly LocaleSpelling[] = [
  { locale: "es", marker: "dict-es-es", dictionary: "@cspell/dict-es-es" },
  // Gurmukhi script, which no dictionary covers, is skipped by a regular expression on its Unicode block.
  { locale: "pa", marker: String.raw`\u0A00`, dictionary: undefined },
];

type LocaleSpelling = {
  readonly locale: string;
  readonly marker: string;
  readonly dictionary: string | undefined;
};

type Spelling = {
  /** cspell.json without its words. */
  readonly config: Record<string, unknown>;
  /** Every word the repository and the demo allow. */
  readonly words: readonly string[];
  /** Dictionary packages the config imports, with their versions. */
  readonly dictionaries: Record<string, string>;
  /** Those of the languages the project drops, which a demo may depend on itself. */
  readonly droppedDictionaries: readonly string[];
};

/**
 * Keeps the allowed words the project still uses: dropping languages or made-up content leaves most of the
 * demo's unused. The company's name is added.
 */
async function writeCspellConfig(
  target: string,
  spelling: Spelling,
  options: CreateOptions,
): Promise<void> {
  const file = path.join(target, "cspell.json");
  const text = await readProjectText(target, file);
  const words = new Set([
    ...spelling.words.filter((word) => text.includes(word.toLowerCase())),
    ...(options.name.match(/\p{L}{2,}/gu) ?? []),
  ]);
  const standalone = {
    ...spelling.config,
    words: [...words].toSorted((a, b) =>
      a.localeCompare(b, "en", { sensitivity: "base" }),
    ),
  };
  await writeFile(file, formatJson(standalone));
}

/** Every file of the project but `except`, in lower case. Binary files match no word. */
async function readProjectText(
  target: string,
  except: string,
): Promise<string> {
  const entries = await readdir(target, {
    recursive: true,
    withFileTypes: true,
  });
  const texts = await Promise.all(
    entries
      .filter((entry) => entry.isFile())
      .map((entry) => path.join(entry.parentPath, entry.name))
      .filter((file) => file !== except)
      .map((file) => readFile(file, "utf8")),
  );
  return texts.join("\n").toLowerCase();
}

function omitEmpty<T>(items: readonly T[]): readonly T[] | undefined {
  return items.length > 0 ? items : undefined;
}

const gitignore = `dist/
.astro/
node_modules/
.env
.env.production
.DS_Store
`;

function formatReadme({ name, theme, locales, blank }: CreateOptions): string {
  const languages = locales.map((locale) => `\`${locale}\``).join(", ");
  const start = blank
    ? "The project starts as a copy of the demo with the company name set, and with what the demo makes up about its company emptied: reviews, team, specials, past works, blog posts and the story on the about page. Their pages still build, but most of their sections keep a heading over an empty list: fill each one in, or take its sections out of the layouts in `src/layouts/` until you do. Everything else is still the demo's: contact details, site, services, wording and photos."
    : "The project starts as a copy of the demo with the company name set. Everything else is still the demo's: contact details, site, reviews, team, wording and photos.";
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

${start}

- \`astro.config.mjs\`: \`site\`, and the languages in \`i18n\` (${languages}; \`${theme.demo.defaultLocale}\` is the default). See [Removing a language](#removing-a-language).
- \`src/content/company.yaml\`: what is true about the business in every language: name, logo, contact details, address, ratings. Optional fields can be deleted; whatever shows them is then left out.
- \`src/content/<locale>/company.yaml\`: the rest, in each language: tagline, hours, credentials. It is laid over the file above key by key.
- \`src/content/<locale>/\`: the other collections (services, reviews, FAQs…), and \`text.yaml\` for wording.
- \`src/pages/\`: one Markdown or MDX file per page and language. Those of the default language are outside a language folder.
- \`src/layouts/\`: the library sections each page stacks.
- \`src/config/variants.ts\`: which variant each swappable section uses.
- \`src/styles/global.css\`: the color theme, one of the files in the library's \`src/styles/themes/\`.
- \`.env\`: \`WEB3_FORMS_KEY\`, see \`.env.example\`.
- \`public/\`: favicon, logo and client photos.
- \`cspell.json\`: the words the spell-check allows. Delete the demo's as you replace its wording, and add the client's.

${formatFieldDocs(theme.library)}
${removalGuide}`;
}

function formatFieldDocs(library: string): string {
  return `## Field docs

Each field of a content file is documented beside its schema, in two packages under \`node_modules/\`:

- \`${library}\`, in \`src/content/schemas.ts\`: the company's own fields and every other collection (services, reviews…), and in \`src/content/text-schema.ts\`: the wording keys of \`text.yaml\`.
- \`@sycamore-lab/astro-business-schemas\`, in \`src/\`: the fields most businesses share. \`contact.ts\` and \`address.ts\` for \`contact\` and its \`address\`, \`rating.ts\` for \`ratings\`, \`credentials.ts\` for \`credentials\`, \`hours.ts\` for \`hours\`, \`social.ts\` for \`social\`, \`work.ts\` for the files in \`works/\`, and \`post.ts\` for the blog posts in \`blog/\`.
`;
}

const removalGuide = `## Removing a page

1. Delete the page's file in \`src/pages/\` and in every \`src/pages/<locale>/\`. Every language needs the same pages, so delete it from all of them.
2. Delete its layout in \`src/layouts/\`, unless another page uses it.
3. Remove what links to it. The library's header and footer always link to the standard pages, and some sections end in a "see all" link to one, so a deleted page leaves links that lead to the 404 page. Search the built site for them: \`npm run build\`, then \`grep -rl 'href="/<page>' dist\`. Take the sections that link to it out of the layouts in \`src/layouts/\`. A header or footer has no setting for its links: the theme has to be changed, or the page kept.

The works page and the blog are the exception: the navigation links to each only while \`src/content/<locale>/works/\` or \`src/content/<locale>/blog/\` holds a file.

## Removing a language

1. Take it out of \`i18n.locales\` in \`astro.config.mjs\`.
2. Delete \`src/content/<locale>/\` and \`src/pages/<locale>/\`.

The default language cannot be removed this way: its pages are the ones outside a language folder.
`;

async function readJson(file: string): Promise<Record<string, unknown>> {
  return JSON.parse(await readFile(file, "utf8")) as Record<string, unknown>;
}

function sortKeys(record: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(record).toSorted(([a], [b]) => a.localeCompare(b)),
  );
}

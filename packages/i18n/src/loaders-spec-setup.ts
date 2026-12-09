import type { Loader, LoaderContext } from "astro/loaders";
import { EventEmitter } from "events";
import { mkdir, mkdtemp, rm, writeFile } from "fs/promises";
import { tmpdir } from "os";
import { dirname, join } from "path";
import { pathToFileURL } from "url";
import { afterEach, beforeEach, expect, vi } from "vitest";

let root: string;

/** Gives each test of the file an empty project to `write()` files in and `load()` a loader on. */
export function useProject(): void {
  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), "i18n-loaders-"));
  });

  afterEach(async () => {
    await rm(root, { recursive: true });
  });
}

/** The absolute path of a file of the project, as the dev server's watcher reports it. */
export function resolve(path: string): string {
  return join(root, path);
}

export async function remove(path: string): Promise<void> {
  await rm(resolve(path));
}

export type Entry = {
  id: string;
  data: unknown;
  body?: string;
  digest?: string;
};
export type Entries = Map<string, Entry>;

export interface LoadOptions {
  /** The store, to load into it more than once. */
  entries?: Entries;
  /** Collects the data handed to the schema. */
  parsed?: unknown[];
  /** Collects the files `glob()` reads. */
  read?: string[];
  warnings?: string[];
  expectedErrors?: number;
  /** The dev server's watcher, which a build doesn't have. */
  watcher?: Watcher;
}

export async function write(path: string, contents: string): Promise<void> {
  const filePath = resolve(path);
  await mkdir(dirname(filePath), { recursive: true });
  await writeFile(filePath, contents);
}

/** Runs a loader as Astro would on a project in `root` with the locales en and es, and returns each merged entry's data by id. */
export async function load(
  loader: Loader,
  {
    entries = new Map(),
    parsed = [],
    read = [],
    warnings = [],
    expectedErrors = 0,
    watcher,
  }: LoadOptions = {},
): Promise<Record<string, unknown>> {
  const logger = {
    debug: vi.fn(),
    info: vi.fn(),
    warn: (message: string) => warnings.push(message),
    error: vi.fn(),
  };
  await loader.load({
    collection: "collection",
    config: {
      root: pathToFileURL(`${root}/`),
      srcDir: pathToFileURL(`${root}/src/`),
      i18n: { defaultLocale: "en", locales: ["en", "es"] },
      // Astro only warns by default, which would let a duplicate id pass.
      prerenderConflictBehavior: "error",
    },
    logger,
    watcher,
    entryTypes: new Map([[".md", markdown(read)]]),
    generateDigest: (value: unknown) => JSON.stringify(value),
    parseData: ({ data }: { data: unknown }) => {
      parsed.push(data);
      return Promise.resolve(data);
    },
    store: createStore(entries),
  } as unknown as LoaderContext);
  expect(logger.error).toHaveBeenCalledTimes(expectedErrors);
  return Object.fromEntries(
    [...entries]
      .filter(([id]) => !id.startsWith("@"))
      .sort()
      .map(([id, entry]) => [id, entry.data]),
  );
}

/** A store over `entries` that, as Astro's, keeps an entry whose digest hasn't changed. */
function createStore(entries: Entries): object {
  return {
    get: (id: string) => entries.get(id),
    has: (id: string) => entries.has(id),
    set: (entry: Entry) => {
      const isUnchanged =
        entry.digest !== undefined &&
        entries.get(entry.id)?.digest === entry.digest;
      if (!isUnchanged) entries.set(entry.id, entry);
      return !isUnchanged;
    },
    delete: (id: string) => entries.delete(id),
    keys: () => [...entries.keys()],
    values: () => [...entries.values()],
    entries: () => [...entries],
    clear: () => {
      entries.clear();
    },
  };
}

/** Stands for the dev server's file watcher: a test emits the events of the files it writes. */
export class Watcher extends EventEmitter {
  add = vi.fn();
}

/** Enough of Astro's Markdown entry type for `glob()`: frontmatter of `key: value` lines, and no rendering. */
function markdown(read: string[]): object {
  return {
    getEntryInfo: ({ contents }: { contents: string }) => {
      read.push(contents);
      const [, frontmatter = "", body = ""] =
        /^---\n(.*?)\n---\n?(.*)$/su.exec(contents) ?? [];
      const data = Object.fromEntries(
        frontmatter.split("\n").map((line) => line.split(": ")),
      ) as Record<string, string>;
      return Promise.resolve({ data, body });
    },
  };
}

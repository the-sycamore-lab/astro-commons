import type { Loader, LoaderContext } from "astro/loaders";
import { mkdir, mkdtemp, rm, writeFile } from "fs/promises";
import { tmpdir } from "os";
import { dirname, join } from "path";
import { pathToFileURL } from "url";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { localizedFile, localizedGlob } from "./loaders";

vi.mock("virtual:sycamore-i18n/config", () => ({ contentDir: "content" }));

let root: string;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), "i18n-loaders-"));
});

afterEach(async () => {
  await rm(root, { recursive: true });
});

describe("localizedFile", () => {
  it("loads each locale's entries under <locale>/<id>", async () => {
    await write("content/en/team.yaml", "- id: kim\n  role: Plumber\n");
    await write("content/es/team.yaml", "- id: kim\n  role: Fontanera\n");

    expect(await load(localizedFile("team.yaml"))).toEqual({
      "en/kim": { id: "kim", role: "Plumber" },
      "es/kim": { id: "kim", role: "Fontanera" },
    });
  });

  it("merges a shared entry under the locale's entry of the same id", async () => {
    await write(
      "content/team.yaml",
      "- id: kim\n  phone: 555-0100\n  role: Staff\n",
    );
    await write("content/en/team.yaml", "- id: kim\n  role: Plumber\n");
    await write("content/es/team.yaml", "- id: kim\n  role: Fontanera\n");

    expect(await load(localizedFile("team.yaml"))).toEqual({
      "en/kim": { id: "kim", phone: "555-0100", role: "Plumber" },
      "es/kim": { id: "kim", phone: "555-0100", role: "Fontanera" },
    });
  });

  it("gives every locale a shared entry it doesn't have", async () => {
    await write("content/team.yaml", "- id: kim\n  phone: 555-0100\n");
    await write("content/en/team.yaml", "- id: sam\n  role: Apprentice\n");

    expect(await load(localizedFile("team.yaml"))).toEqual({
      "en/kim": { id: "kim", phone: "555-0100" },
      "en/sam": { id: "sam", role: "Apprentice" },
      "es/kim": { id: "kim", phone: "555-0100" },
    });
  });

  it("validates the merged entry, not its parts", async () => {
    await write("content/team.yaml", "- id: kim\n  phone: 555-0100\n");
    await write("content/en/team.yaml", "- id: kim\n  role: Plumber\n");
    await write("content/es/team.yaml", "- id: kim\n  role: Fontanera\n");
    const parsed: unknown[] = [];

    await load(localizedFile("team.yaml"), { parsed });

    expect(parsed).toHaveLength(2);
    expect(parsed).toEqual(
      expect.arrayContaining([
        { id: "kim", phone: "555-0100", role: "Plumber" },
        { id: "kim", phone: "555-0100", role: "Fontanera" },
      ]),
    );
  });

  it("drops a locale's entries that are gone on a reload", async () => {
    await write("content/team.yaml", "- id: kim\n  phone: 555-0100\n");
    await write("content/en/team.yaml", "- id: sam\n  role: Apprentice\n");
    await write("content/es/team.yaml", "[]\n");
    const entries: Entries = new Map();
    await load(localizedFile("team.yaml"), { entries });
    await rm(join(root, "content/team.yaml"));

    expect(await load(localizedFile("team.yaml"), { entries })).toEqual({
      "en/sam": { id: "sam", role: "Apprentice" },
    });
  });

  it("updates a shared entry while a locale's file can't be read", async () => {
    await write("content/team.yaml", "- id: kim\n  phone: 555-0100\n");
    await write("content/en/team.yaml", "- id: sam\n  role: Apprentice\n");
    await write("content/es/team.yaml", "[]\n");
    const entries: Entries = new Map();
    await load(localizedFile("team.yaml"), { entries });
    await write("content/team.yaml", "- id: kim\n  phone: 555-0199\n");
    await write("content/es/team.yaml", "- id: [\n");

    const loaded = await load(localizedFile("team.yaml"), {
      entries,
      expectedErrors: 1,
    });

    expect(loaded["es/kim"]).toEqual({ id: "kim", phone: "555-0199" });
  });
});

describe("localizedGlob", () => {
  const services = (): Loader =>
    localizedGlob({ base: "services", pattern: "**/*.md" });

  it("merges shared frontmatter under the locale's, with the locale's body", async () => {
    await write("content/services/drains.md", "---\nprice: $90\n---\nShared");
    await write("content/en/services/drains.md", "---\ntitle: Drains\n---\nEN");
    const entries: Entries = new Map();

    expect(await load(services(), { entries })).toEqual({
      "en/drains": { price: "$90", title: "Drains" },
      "es/drains": { price: "$90" },
    });
    expect(entries.get("en/drains")?.body).toBe("EN");
    expect(entries.get("es/drains")?.body).toBe("Shared");
  });

  it("reloads an unchanged locale file when the shared file changes", async () => {
    await write("content/services/drains.md", "---\nprice: $90\n---\n");
    await write("content/en/services/drains.md", "---\ntitle: Drains\n---\n");
    const entries: Entries = new Map();
    await load(services(), { entries });
    await write("content/services/drains.md", "---\nprice: $95\n---\n");

    expect(await load(services(), { entries })).toEqual({
      "en/drains": { price: "$95", title: "Drains" },
      "es/drains": { price: "$95" },
    });
  });

  it("takes a locale's new file over the shared entry it had, without a duplicate id", async () => {
    await write("content/services/drains.md", "---\nprice: $90\n---\n");
    const entries: Entries = new Map();
    await load(services(), { entries });
    await write("content/en/services/drains.md", "---\ntitle: Drains\n---\n");

    expect(await load(services(), { entries })).toEqual({
      "en/drains": { price: "$90", title: "Drains" },
      "es/drains": { price: "$90" },
    });
  });

  it("keeps the locales' files out of the shared entries without a `base`", async () => {
    await write("content/drains.md", "---\nslug: drains\nprice: $90\n---\n");
    await write(
      "content/en/drains.md",
      "---\nslug: drains\ntitle: Drains\n---\n",
    );
    await write("content/en/leaks.md", "---\ntitle: Leaks\n---\n");
    const read: string[] = [];

    expect(await load(localizedGlob({ pattern: "**/*.md" }), { read })).toEqual(
      {
        "en/drains": { slug: "drains", price: "$90", title: "Drains" },
        "en/leaks": { title: "Leaks" },
        "es/drains": { slug: "drains", price: "$90" },
      },
    );
    expect(read).toHaveLength(3);
  });

  it("stays quiet about a locale that leaves a collection to the shared entries", async () => {
    await write("content/services/drains.md", "---\nprice: $90\n---\n");
    await write("content/en/services/readme.txt", "");
    const warnings: string[] = [];

    await load(services(), { warnings });

    expect(warnings).toEqual([]);
  });
});

type Entry = { id: string; data: unknown; body?: string; digest?: string };
type Entries = Map<string, Entry>;

interface LoadOptions {
  /** The store, to load into it more than once. */
  entries?: Entries;
  /** Collects the data handed to the schema. */
  parsed?: unknown[];
  /** Collects the files `glob()` reads. */
  read?: string[];
  warnings?: string[];
  expectedErrors?: number;
}

async function write(path: string, contents: string): Promise<void> {
  const filePath = join(root, path);
  await mkdir(dirname(filePath), { recursive: true });
  await writeFile(filePath, contents);
}

/** Runs a loader as Astro would on a project in `root` with the locales en and es, and returns each merged entry's data by id. */
async function load(
  loader: Loader,
  {
    entries = new Map(),
    parsed = [],
    read = [],
    warnings = [],
    expectedErrors = 0,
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
    entryTypes: new Map([[".md", markdown(read)]]),
    generateDigest: (value: unknown) => JSON.stringify(value),
    parseData: ({ data }: { data: unknown }) => {
      parsed.push(data);
      return Promise.resolve(data);
    },
    store: {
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
    },
  } as unknown as LoaderContext);
  expect(logger.error).toHaveBeenCalledTimes(expectedErrors);
  return Object.fromEntries(
    [...entries]
      .filter(([id]) => !id.startsWith("@"))
      .sort()
      .map(([id, entry]) => [id, entry.data]),
  );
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

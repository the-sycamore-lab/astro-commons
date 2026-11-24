import type { LoaderContext } from "astro/loaders";
import { mkdir, mkdtemp, rm, writeFile } from "fs/promises";
import { tmpdir } from "os";
import { dirname, join } from "path";
import { pathToFileURL } from "url";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { localizedFile } from "./loaders";

vi.mock("virtual:sycamore-i18n/config", () => ({ contentDir: "content" }));

describe("localizedFile", () => {
  let root: string;

  beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), "i18n-loaders-"));
  });

  afterEach(async () => {
    await rm(root, { recursive: true });
  });

  it("loads each locale's entries under <locale>/<id>", async () => {
    await write("content/en/team.yaml", "- id: kim\n  role: Plumber\n");
    await write("content/es/team.yaml", "- id: kim\n  role: Fontanera\n");

    expect(await load("team.yaml")).toEqual({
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

    expect(await load("team.yaml")).toEqual({
      "en/kim": { id: "kim", phone: "555-0100", role: "Plumber" },
      "es/kim": { id: "kim", phone: "555-0100", role: "Fontanera" },
    });
  });

  it("gives every locale a shared entry it doesn't have", async () => {
    await write("content/team.yaml", "- id: kim\n  phone: 555-0100\n");
    await write("content/en/team.yaml", "- id: sam\n  role: Apprentice\n");

    expect(await load("team.yaml")).toEqual({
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

    await load("team.yaml", (data) => parsed.push(data));

    expect(parsed).toEqual([
      { id: "kim", phone: "555-0100", role: "Plumber" },
      { id: "kim", phone: "555-0100", role: "Fontanera" },
    ]);
  });

  it("drops a locale's entries that are gone on a reload", async () => {
    await write("content/team.yaml", "- id: kim\n  phone: 555-0100\n");
    await write("content/en/team.yaml", "- id: sam\n  role: Apprentice\n");
    await write("content/es/team.yaml", "[]\n");
    const entries = new Map<string, unknown>();
    await load("team.yaml", undefined, entries);
    await rm(join(root, "content/team.yaml"));

    expect(await load("team.yaml", undefined, entries)).toEqual({
      "en/sam": { id: "sam", role: "Apprentice" },
    });
  });

  async function write(path: string, contents: string): Promise<void> {
    const filePath = join(root, path);
    await mkdir(dirname(filePath), { recursive: true });
    await writeFile(filePath, contents);
  }

  async function load(
    fileName: string,
    onParse: (data: unknown) => void = () => undefined,
    entries = new Map<string, unknown>(),
  ): Promise<Record<string, unknown>> {
    const data = (): [string, { data: unknown }][] =>
      [...entries] as [string, { data: unknown }][];
    const logger = { debug: vi.fn(), warn: vi.fn(), error: vi.fn() };
    await localizedFile(fileName).load({
      config: {
        root: pathToFileURL(`${root}/`),
        i18n: { defaultLocale: "en", locales: ["en", "es"] },
      },
      logger,
      generateDigest: (value: unknown) => JSON.stringify(value),
      parseData: ({ data: parsedData }: { data: unknown }) => {
        onParse(parsedData);
        return Promise.resolve(parsedData);
      },
      store: {
        get: (id: string) => entries.get(id),
        has: (id: string) => entries.has(id),
        set: (entry: { id: string }) => Boolean(entries.set(entry.id, entry)),
        delete: (id: string) => entries.delete(id),
        keys: () => [...entries.keys()],
        values: () => [...entries.values()],
        entries: data,
        clear: () => {
          entries.clear();
        },
      },
    } as unknown as LoaderContext);
    expect(logger.error).not.toHaveBeenCalled();
    return Object.fromEntries(data().map(([id, entry]) => [id, entry.data]));
  }
});

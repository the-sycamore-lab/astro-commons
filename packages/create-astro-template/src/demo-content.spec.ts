import { execFile } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";

import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { parse } from "yaml";

import type { CreatedProject } from "./test-project.mock.ts";
import {
  createTestProject,
  readDefaultLocale,
  repoDir,
  themes,
} from "./test-project.mock.ts";

/** The repository's own cspell, as a created project has no node_modules. Rejects when a word is unknown. */
const cspellBin = path.join(repoDir, "node_modules/.bin/cspell");
const runCspell = promisify(execFile).bind(undefined, cspellBin);

describe("createProject with --locales and --blank", () => {
  let parent = "";
  beforeEach(async () => {
    parent = await mkdtemp(path.join(tmpdir(), "create-astro-template-"));
  });
  afterEach(async () => {
    await rm(parent, { recursive: true, force: true });
  });

  const create = (
    theme: string,
    name?: string,
    flags?: readonly string[],
  ): Promise<CreatedProject> => createTestProject(parent, theme, name, flags);

  it.each(themes)(
    "keeps only the languages asked for in a %s project",
    async (theme) => {
      // The default language, which every project keeps, and Spanish.
      const kept = [await readDefaultLocale(theme), "es"];
      const project = await create(theme, undefined, [
        "--locales",
        kept.join(","),
      ]);
      expect(project.options.locales).toEqual(kept);
      expect(await project.read("astro.config.mjs")).toContain(
        `locales: ${JSON.stringify(kept).replaceAll(",", ", ")}`,
      );
      expect(await project.listLocaleFolders("src/content")).toEqual(
        kept.toSorted(),
      );
      expect(await project.listLocaleFolders("src/pages")).toEqual(
        expect.arrayContaining(["es"]),
      );
      expect(await project.listLocaleFolders("src/pages")).not.toEqual(
        expect.arrayContaining(["pa"]),
      );
      expect(project.exists("src/pages/index.md")).toBe(true);
    },
  );

  it("keeps the Spanish dictionary only with Spanish", async () => {
    const withSpanish = await create("handyman-corp");
    expect(await withSpanish.read("cspell.json")).toContain("dict-es-es");
    expect(await withSpanish.read("package.json")).toContain("dict-es-es");
    await rm(withSpanish.options.directory, { recursive: true });
    const englishOnly = await create("handyman-corp", undefined, [
      "--locales",
      "en",
    ]);
    const cspell = JSON.parse(await englishOnly.read("cspell.json")) as {
      import?: string[];
      language: string;
      ignoreRegExpList?: string[];
    };
    expect(cspell.import).toBeUndefined();
    expect(cspell.language).toBe("en");
    expect(cspell.ignoreRegExpList).toBeUndefined();
    expect(await englishOnly.read("package.json")).not.toContain("dict-es-es");
  });

  it("allows only the words the project uses", async () => {
    const project = await create("handyman-solo", undefined, [
      "--locales",
      "en",
    ]);
    const { words } = JSON.parse(await project.read("cspell.json")) as {
      words: string[];
    };
    expect(words).toEqual(expect.arrayContaining(["Acme", "tankless"]));
    // A Spanish word of the demo's, and one only the repository's own files use.
    expect(words).not.toContain("plomería");
    expect(words).not.toContain("unstub");
  });

  it.each(themes)(
    "passes the spell-check as an English-only, blank %s project",
    async (theme) => {
      // With the default language, when it isn't English.
      const locales = new Set([await readDefaultLocale(theme), "en"]);
      const project = await create(theme, undefined, [
        "--locales",
        [...locales].join(","),
        "--blank",
      ]);
      await expect(
        runCspell(["--no-progress", "--unique", "."], {
          cwd: project.options.directory,
        }),
      ).resolves.toBeDefined();
    },
    60_000,
  );

  it.each(themes)(
    "empties the made-up content of a blank %s project",
    async (theme) => {
      const project = await create(theme, undefined, ["--blank"]);
      for (const locale of project.options.locales) {
        const folder = `src/content/${locale}`;
        for (const list of ["reviews", "testimonials", "team", "specials"]) {
          if (project.exists(`${folder}/${list}.yaml`)) {
            expect(await project.read(`${folder}/${list}.yaml`)).toMatch(
              /^(?:#.*\n)*\n?\[\]\n$/u,
            );
          }
        }
        expect(await project.readAll(`${folder}/works`)).toBe("");
        expect(await project.readAll(`${folder}/blog`)).toBe("");
        const kept = project.exists(`${folder}/services`)
          ? "services"
          : "products";
        expect(await project.readAll(`${folder}/${kept}`)).not.toBe("");
      }
      const about = project.exists("src/pages/about.mdx")
        ? await project.read("src/pages/about.mdx")
        : await project.read("src/pages/about.md");
      expect(about).toMatch(/(?:^---|\/>|^><\/AboutLayout>)\n$/mu);
      expect(await project.read("README.md")).toContain("emptied");
    },
  );

  it.each(themes)(
    "empties the lists and company facts a blank %s project makes up",
    async (theme) => {
      const project = await create(theme, undefined, ["--blank"]);
      const emptyList = /^(?:#.*\n)*\n?\[\]\n$/u;
      const companyFiles = [
        "src/content/company.yaml",
        ...project.options.locales.map(
          (locale) => `src/content/${locale}/company.yaml`,
        ),
      ].filter((file) => project.exists(file));
      expect(companyFiles.length).toBeGreaterThan(0);
      for (const file of companyFiles) {
        const company = parse(await project.read(file)) as Record<
          string,
          unknown
        >;
        for (const key of madeUpCompanyKeys) {
          const value = company[key];
          expect(Array.isArray(value) ? value : []).toEqual([]);
        }
      }
      for (const locale of project.options.locales) {
        for (const list of madeUpIndustrialLists) {
          const file = `src/content/${locale}/${list}.yaml`;
          if (project.exists(file)) {
            expect(await project.read(file)).toMatch(emptyList);
          }
        }
      }
    },
  );

  it.each(themes.filter((theme) => theme.startsWith("industrial-")))(
    "has the lists and company facts to empty in %s",
    async (theme) => {
      const project = await create(theme);
      expect(await project.read("src/content/en/customers.yaml")).toContain(
        "- id:",
      );
      const company = parse(
        await project.read("src/content/en/company.yaml"),
      ) as Record<string, unknown>;
      expect(company["stats"]).toEqual(expect.any(Array));
    },
  );

  it("leaves the demo's content in place without --blank", async () => {
    const project = await create("handyman-corp");
    expect(await project.read("src/content/en/reviews.yaml")).toContain(
      "- id: r1",
    );
    expect(await project.read("README.md")).not.toContain("emptied");
  });

  it("explains in the README how to remove a page and where the field docs are", async () => {
    const project = await create("handyman-corp");
    const readme = await project.read("README.md");
    expect(readme).toContain("## Removing a page");
    expect(readme).toContain("@sycamore-lab/astro-business-schemas");
  });
});

const madeUpIndustrialLists = [
  "customers",
  "distributors",
  "locations",
  "capabilities",
] as const;

const madeUpCompanyKeys = [
  "stats",
  "certificates",
  "inspection",
  "timeline",
  "salesContacts",
  "equipment",
  "downloads",
  "photos",
  "commitment",
] as const;

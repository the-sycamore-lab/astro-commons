import { existsSync } from "node:fs";
import { cp, mkdir, mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createProject } from "./create-project.ts";
import type { CreateOptions } from "./options.ts";
import { parseCommandLine, resolveOptions, resolveTheme } from "./options.ts";
import { listThemes } from "./repository.ts";
import { describeTheme } from "./theme.ts";

// This checkout stands in for the clone: it has every package checked out.
const repoDir = fileURLToPath(new URL("../../..", import.meta.url));
const themes = await listThemes(repoDir);

describe("createProject", () => {
  let parent = "";
  beforeEach(async () => {
    parent = await mkdtemp(path.join(tmpdir(), "create-astro-template-"));
  });
  afterEach(async () => {
    await rm(parent, { recursive: true, force: true });
  });

  async function prepare(
    theme: string,
    name = "Acme Plumbing",
  ): Promise<CreateOptions> {
    const commandLine = parseCommandLine([
      path.join(parent, "acme-site"),
      "--name",
      name,
      "--theme",
      theme,
    ]);
    if (!commandLine) {
      throw new Error("Expected a command line");
    }
    const resolved = resolveTheme(commandLine, themes);
    return resolveOptions(commandLine, await describeTheme(repoDir, resolved));
  }

  async function create(theme: string, name?: string): Promise<CreatedProject> {
    const options = await prepare(theme, name);
    await createProject(options, repoDir);
    const read = (file: string): Promise<string> =>
      readFile(path.join(options.directory, file), "utf8");
    return {
      options,
      read,
      exists: (file) => existsSync(path.join(options.directory, file)),
      readAll: async (folder) => {
        const entries = await readdir(path.join(options.directory, folder), {
          recursive: true,
          withFileTypes: true,
        });
        const files = entries
          .filter((entry) => entry.isFile())
          .map((entry) => path.join(entry.parentPath, entry.name));
        const texts = await Promise.all(
          files.map((file) => readFile(file, "utf8")),
        );
        return texts.join("\n");
      },
    };
  }

  it("finds every theme", () => {
    expect(themes).toEqual(
      expect.arrayContaining(["handyman-corp", "handyman-solo", "home-studio"]),
    );
    expect(themes).not.toContain("i18n");
  });

  it.each(themes)(
    "creates a standalone %s project under the client's name",
    async (theme) => {
      const project = await create(theme);
      const { demo } = project.options.theme;
      const company = await project.read("src/content/en/company.yaml");
      expect(company).toMatch(/^name: Acme Plumbing$/mu);
      expect(company).not.toMatch(/^legalName:/mu);
      expect(await project.readAll("src")).not.toContain(demo.companyName);
      const pkg = JSON.parse(await project.read("package.json")) as {
        name: string;
        dependencies: Record<string, string>;
        devDependencies: Record<string, string>;
        scripts: Record<string, string>;
      };
      expect(pkg.name).toBe("acme-site");
      const demoProject = JSON.parse(
        await readFile(
          path.join(repoDir, "packages", demo.packageName, "project.json"),
          "utf8",
        ),
      ) as { targets: Record<string, unknown> };
      const scriptNames = Object.keys(pkg.scripts).filter(
        (script) => !script.includes(":"),
      );
      expect(scriptNames.toSorted()).toEqual(
        Object.keys(demoProject.targets)
          .filter((target) => target !== "lighthouse")
          .toSorted(),
      );
      expect(pkg.scripts.check).toContain("run-p");
      expect(pkg.scripts.fix).toContain("run-p");
      expect(pkg.devDependencies).toHaveProperty("npm-run-all2");
      expect(pkg.dependencies[project.options.theme.library]).toBe(
        `^${project.options.theme.libraryVersion}`,
      );
      expect(await project.read("eslint.config.ts")).not.toContain(
        demo.packageName,
      );
      expect(await project.read("cspell.json")).toContain('"Acme"');
      expect(project.exists(".gitignore")).toBe(true);
      expect(project.exists("project.json")).toBe(false);
      expect(project.exists("lighthouserc.json")).toBe(false);
    },
  );

  it("keeps YAML and frontmatter valid for a name with YAML syntax in it", async () => {
    const project = await create("handyman-corp", "Acme: Pipes #1");
    expect(await project.read("src/content/en/company.yaml")).toContain(
      'name: "Acme: Pipes #1"',
    );
    expect(await project.read("src/pages/works.md")).toMatch(
      /^description: "[^"\n]*Acme: Pipes #1[^"\n]*"$/mu,
    );
  });

  it("refuses a directory that is not empty", async () => {
    await create("handyman-solo");
    await expect(create("handyman-solo")).rejects.toThrow(/not empty/u);
  });

  /** A repository with the demo but no root package.json, so creating a project fails after the copy. */
  async function brokenRepo(): Promise<string> {
    const broken = path.join(parent, "broken-repo");
    await cp(
      path.join(repoDir, "packages/handyman-solo-demo"),
      path.join(broken, "packages/handyman-solo-demo"),
      { recursive: true },
    );
    return broken;
  }

  it("removes what it wrote when it fails", async () => {
    const options = await prepare("handyman-solo");
    await expect(createProject(options, await brokenRepo())).rejects.toThrow(
      /package\.json/u,
    );
    expect(existsSync(options.directory)).toBe(false);
  });

  it("empties, but keeps, a directory that was empty before", async () => {
    const options = await prepare("handyman-solo");
    await mkdir(options.directory);
    await expect(createProject(options, await brokenRepo())).rejects.toThrow(
      /package\.json/u,
    );
    expect(await readdir(options.directory)).toEqual([]);
  });
});

type CreatedProject = {
  readonly options: CreateOptions;
  readonly read: (file: string) => Promise<string>;
  readonly exists: (file: string) => boolean;
  /** Every file under `folder`, joined. */
  readonly readAll: (folder: string) => Promise<string>;
};

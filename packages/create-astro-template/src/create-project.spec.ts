import { existsSync } from "node:fs";
import { cp, mkdir, mkdtemp, readdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createProject } from "./create-project.ts";
import type { CreateOptions } from "./options.ts";
import type { CreatedProject } from "./test-project.mock.ts";
import {
  createTestProject,
  prepareProject,
  repoDir,
  themes,
} from "./test-project.mock.ts";

describe("createProject", () => {
  let parent = "";
  beforeEach(async () => {
    parent = await mkdtemp(path.join(tmpdir(), "create-astro-template-"));
  });
  afterEach(async () => {
    await rm(parent, { recursive: true, force: true });
  });

  const prepare = (
    theme: string,
    name?: string,
    flags?: readonly string[],
  ): Promise<CreateOptions> => prepareProject(parent, theme, name, flags);
  const create = (
    theme: string,
    name?: string,
    flags?: readonly string[],
  ): Promise<CreatedProject> => createTestProject(parent, theme, name, flags);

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
      const company = await project.read("src/content/company.yaml");
      expect(company).toMatch(/^name: Acme Plumbing$/mu);
      expect(company).not.toMatch(/^legalName:/mu);
      expect(company).toMatch(/^ {2}text: Acme Plumbing$/mu);
      const source = await project.readAll("src");
      expect(source).not.toContain(demo.companyName);
      expect(source).not.toContain("company.legalName");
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
    expect(await project.read("src/content/company.yaml")).toContain(
      'name: "Acme: Pipes #1"',
    );
    expect(await project.read("src/pages/works.md")).toMatch(
      /^description: "[^"\n]*Acme: Pipes #1[^"\n]*"$/mu,
    );
  });

  it("puts the client's name on the logo and wherever the demo's short name appears", async () => {
    const project = await create("handyman-corp");
    expect(project.options.theme.demo.shortName).toBe("Fairwater");
    expect(await project.read("src/content/company.yaml")).toContain(
      "logo:\n  text: Acme Plumbing\n  mark: AP\n",
    );
    expect(await project.readAll("src/content/en")).not.toMatch(
      /Fairwater(?!plumbing)/u,
    );
  });

  it("keeps a logo that is the owner's name as a person in the wording", async () => {
    const project = await create("handyman-solo");
    const company = await project.read("src/content/company.yaml");
    expect(company).toContain("logo:\n  text: Acme Plumbing\n  mark: AP\n");
    expect(company).toContain("owner:\n  name: Dana Reyes\n");
  });

  it("drops the second line of the demo's logo", async () => {
    const project = await create("handyman-fleet");
    expect(await project.readAll("src/content")).not.toContain("subtext");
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

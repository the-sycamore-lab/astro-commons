import { existsSync } from "node:fs";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { createProject } from "./create-project.ts";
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

  async function create(
    theme: string,
    extra: readonly string[] = [],
  ): Promise<CreatedProject> {
    const directory = path.join(parent, "acme-site");
    const commandLine = parseCommandLine([
      directory,
      "--theme",
      theme,
      "--name",
      "Acme Plumbing",
      ...extra,
    ]);
    if (!commandLine) {
      throw new Error("Expected a command line");
    }
    const name = resolveTheme(commandLine, themes);
    const options = resolveOptions(
      commandLine,
      await describeTheme(repoDir, name),
    );
    await createProject(options, repoDir);
    return {
      read: (file: string) => readFile(path.join(directory, file), "utf8"),
      exists: (file: string) => existsSync(path.join(directory, file)),
    };
  }

  it("finds every theme", () => {
    expect(themes).toEqual(
      expect.arrayContaining(["handyman-corp", "handyman-solo", "home-studio"]),
    );
    expect(themes).not.toContain("i18n");
  });

  it.each(themes)(
    "creates a %s project with the client's details",
    async (theme) => {
      const project = await create(theme, [
        "--site",
        "https://acme.example",
        "--phone",
        "(512) 555-0199",
        "--email",
        "hi@acme.example",
        "--locales",
        "en,es",
      ]);
      const company = await project.read("src/content/en/company.yaml");
      expect(company).toMatch(/^name: Acme Plumbing$/mu);
      expect(company).toContain("phoneHref: tel:+15125550199");
      expect(company).toContain("email: hi@acme.example");
      expect(await project.read("src/content/es/company.yaml")).toMatch(
        /^name: Acme Plumbing$/mu,
      );
      const config = await project.read("astro.config.mjs");
      expect(config).toContain('site: "https://acme.example"');
      expect(config).toContain('locales: ["en", "es"]');
      expect(project.exists("src/pages/pa")).toBe(false);
      expect(project.exists("src/content/zh-hant")).toBe(false);
      expect(project.exists(".gitignore")).toBe(true);
      expect(project.exists("project.json")).toBe(false);
      const pkg = JSON.parse(await project.read("package.json")) as {
        name: string;
      };
      expect(pkg.name).toBe("acme-site");
      expect(await project.read("cspell.json")).toContain('"Acme"');
      expect(project.exists("lighthouserc.json")).toBe(false);
    },
  );

  it("removes i18n for English alone and swaps the color theme", async () => {
    const project = await create("handyman-corp", [
      "--locales",
      "en",
      "--color-theme",
      "copper",
    ]);
    expect(await project.read("astro.config.mjs")).not.toContain("i18n");
    expect(project.exists("src/pages/es")).toBe(false);
    expect(await project.read("src/styles/global.css")).toContain(
      "/styles/themes/copper.css",
    );
  });

  it("refuses a directory that is not empty", async () => {
    await create("handyman-solo");
    await expect(create("handyman-solo")).rejects.toThrow(/not empty/u);
  });
});

type CreatedProject = {
  readonly read: (file: string) => Promise<string>;
  readonly exists: (file: string) => boolean;
};

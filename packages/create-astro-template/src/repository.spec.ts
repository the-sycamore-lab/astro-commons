import { existsSync } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { checkoutTheme, cloneRepository, listThemes } from "./repository.ts";
import { describeTheme } from "./theme.ts";

// A file:// URL, so the clone is shallow and sparse as it is from GitHub. It clones this checkout's last commit.
const repoUrl = new URL("../../..", import.meta.url).href;

describe("cloneRepository", () => {
  let parent = "";
  let clone = "";
  beforeAll(async () => {
    parent = await mkdtemp(path.join(tmpdir(), "create-astro-template-"));
    clone = path.join(parent, "repo");
    await cloneRepository(repoUrl, undefined, clone);
  });
  afterAll(async () => {
    await rm(parent, { recursive: true, force: true });
  });

  it("checks out only the root files", async () => {
    expect(existsSync(path.join(clone, "cspell.json"))).toBe(true);
    expect(existsSync(path.join(clone, "packages"))).toBe(false);
    expect(await listThemes(clone)).toContain("handyman-solo");
  });

  it("checks out the theme's demo, and nothing else", async () => {
    await checkoutTheme(clone, "handyman-solo");
    const theme = await describeTheme(clone, "handyman-solo");
    expect(theme.library).toBe("@sycamore-lab/astro-handyman-solo");
    expect(theme.libraryVersion).toMatch(/^\d+\.\d+\.\d+/u);
    expect(theme.demo.companyName).not.toBe("");
    expect(existsSync(path.join(clone, "packages/handyman-solo-demo"))).toBe(
      true,
    );
    expect(existsSync(path.join(clone, "packages/handyman-solo"))).toBe(false);
    expect(existsSync(path.join(clone, "packages/handyman-corp-demo"))).toBe(
      false,
    );
  });

  it("rejects a repository it cannot clone", async () => {
    await expect(
      cloneRepository(
        `${repoUrl}missing`,
        undefined,
        path.join(parent, "missing"),
      ),
    ).rejects.toThrow();
  });
});

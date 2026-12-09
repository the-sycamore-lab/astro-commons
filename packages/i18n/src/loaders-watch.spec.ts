import { describe, expect, it, vi } from "vitest";

import { localizedFile, localizedGlob } from "./loaders";
import type { Entries } from "./loaders-spec-setup";
import {
  load,
  remove,
  resolve,
  useProject,
  Watcher,
  write,
} from "./loaders-spec-setup";

vi.mock("virtual:sycamore-i18n/config", () => ({ contentDir: "content" }));

useProject();

describe("in the dev server", () => {
  it("reloads a locale's file that changes", async () => {
    await write("content/en/team.yaml", "- id: kim\n  role: Plumber\n");
    await write("content/es/team.yaml", "- id: kim\n  role: Fontanera\n");
    const entries: Entries = new Map();
    const watcher = new Watcher();
    await load(localizedFile("team.yaml"), { entries, watcher });
    await write("content/en/team.yaml", "- id: kim\n  role: Owner\n");

    watcher.emit("change", resolve("content/en/team.yaml"));

    await vi.waitFor(() => {
      expect(entries.get("en/kim")?.data).toEqual({ id: "kim", role: "Owner" });
    });
  });

  it("reloads every locale when a shared file changes", async () => {
    await write("content/services/drains.md", "---\nprice: $90\n---\n");
    await write("content/en/services/drains.md", "---\ntitle: Drains\n---\n");
    const entries: Entries = new Map();
    const watcher = new Watcher();
    await load(localizedGlob({ base: "services", pattern: "**/*.md" }), {
      entries,
      watcher,
    });
    await write("content/services/drains.md", "---\nprice: $95\n---\n");

    watcher.emit("change", resolve("content/services/drains.md"));

    await vi.waitFor(() => {
      expect(entries.get("en/drains")?.data).toEqual({
        price: "$95",
        title: "Drains",
      });
      expect(entries.get("es/drains")?.data).toEqual({ price: "$95" });
    });
  });

  it("loads a file that is added and drops one that is removed", async () => {
    await write("content/en/services/drains.md", "---\ntitle: Drains\n---\n");
    const entries: Entries = new Map();
    const watcher = new Watcher();
    const services = localizedGlob({ base: "services", pattern: "**/*.md" });
    await load(services, { entries, watcher });
    await write("content/en/services/leaks.md", "---\ntitle: Leaks\n---\n");
    await remove("content/en/services/drains.md");

    watcher.emit("add", resolve("content/en/services/leaks.md"));
    watcher.emit("unlink", resolve("content/en/services/drains.md"));

    await vi.waitFor(() => {
      expect(entries.has("en/leaks")).toBe(true);
      expect(entries.has("en/drains")).toBe(false);
    });
  });

  it("leaves the entries alone when another collection's file changes", async () => {
    await write("content/en/team.yaml", "- id: kim\n  role: Plumber\n");
    await write("content/es/team.yaml", "[]\n");
    const parsed: unknown[] = [];
    const watcher = new Watcher();
    await load(localizedFile("team.yaml"), { parsed, watcher });
    await write("content/en/team.yaml", "- id: kim\n  role: Owner\n");

    watcher.emit("change", resolve("content/en/faqs.yaml"));
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(parsed).toEqual([{ id: "kim", role: "Plumber" }]);
  });
});

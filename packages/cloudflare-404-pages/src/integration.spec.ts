import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

import type { AstroIntegrationLogger } from "astro";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { cloudflare404Pages } from "./integration";

describe(cloudflare404Pages, () => {
  let dir: URL;

  beforeEach(async () => {
    const folder = await mkdtemp(join(tmpdir(), "cloudflare-404-pages-"));
    dir = pathToFileURL(`${folder}/`);
  });

  afterEach(async () => {
    await rm(dir, { recursive: true });
  });

  it("moves nested 404 page to 404.html", async () => {
    await write("es/404/index.html", "No encontrada");

    await build(["/es/404", ["es/404/index.html"]]);

    expect(await read("es/404.html")).toBe("No encontrada");
    expect(existsSync(new URL("es/404", dir))).toBe(false);
  });

  it("moves every file of dynamic 404 route", async () => {
    await write("es/404/index.html", "No encontrada");
    await write("en/404/index.html", "Not found");

    await build(["/[locale]/404", ["es/404/index.html", "en/404/index.html"]]);

    expect(await read("es/404.html")).toBe("No encontrada");
    expect(await read("en/404.html")).toBe("Not found");
  });

  it("leaves other pages where they are", async () => {
    await write("404.html", "Not found");
    await write("es/index.html", "Inicio");

    await build(["/404", ["404.html"]], ["/es", ["es/index.html"]]);

    expect(await read("404.html")).toBe("Not found");
    expect(await read("es/index.html")).toBe("Inicio");
  });

  it("keeps folder that holds another page", async () => {
    await write("es/404/index.html", "No encontrada");
    await write("es/404/help/index.html", "Ayuda");

    await build(
      ["/es/404", ["es/404/index.html"]],
      ["/es/404/help", ["es/404/help/index.html"]],
    );

    expect(await read("es/404.html")).toBe("No encontrada");
    expect(await read("es/404/help/index.html")).toBe("Ayuda");
  });

  it("skips page that was never written", async () => {
    await expect(
      build(["/es/404", ["es/404/index.html"]]),
    ).resolves.toBeUndefined();
  });

  async function build(...routes: [string, string[]][]): Promise<void> {
    const assets = new Map(
      routes.map(([pattern, files]) => [
        pattern,
        files.map((file) => new URL(file, dir)),
      ]),
    );
    const logger = { info: vi.fn() } as unknown as AstroIntegrationLogger;
    await cloudflare404Pages().hooks["astro:build:done"]?.({
      assets,
      dir,
      logger,
      pages: [],
    });
  }

  async function write(file: string, html: string): Promise<void> {
    const url = new URL(file, dir);
    await mkdir(new URL("./", url), { recursive: true });
    await writeFile(url, html);
  }

  function read(file: string): Promise<string> {
    return readFile(new URL(file, dir), "utf8");
  }
});

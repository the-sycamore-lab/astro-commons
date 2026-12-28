/**
 * Moves every nested 404 page of a build from `404/index.html` to `404.html`.
 * For a URL with no file, Cloudflare serves the nearest `404.html` up the
 * folders, so `es/404.html` answers under `/es/`. Astro writes only the root
 * `/404` page that way, and the file a page is written to can't be changed
 * before the build has written it.
 */
import { existsSync } from "node:fs";
import { readdir, rename, rmdir } from "node:fs/promises";

import type { AstroIntegration } from "astro";

import { getNotFoundFile } from "./not-found-file";

export function cloudflare404Pages(): AstroIntegration {
  return {
    name: "@sycamore-lab/astro-cloudflare-404-pages",
    hooks: {
      "astro:build:done": async ({ assets, logger }) => {
        const moves = [...assets.values()].flat().flatMap((file) => {
          const notFoundFile = getNotFoundFile(file);
          // A file in public/ wins over a page, which is then never written.
          return notFoundFile && existsSync(file)
            ? [{ from: file, to: notFoundFile }]
            : [];
        });
        await Promise.all(
          moves.map(async ({ from, to }) => {
            await rename(from, to);
            await removeIfEmpty(new URL("./", from));
          }),
        );
        if (moves.length > 0)
          logger.info(`Moved ${moves.length} nested 404 page(s) to 404.html.`);
      },
    },
  };
}

/** A page under the 404 page (`/es/404/help`) keeps the folder. */
async function removeIfEmpty(folder: URL): Promise<void> {
  const files = await readdir(folder);
  if (files.length === 0) await rmdir(folder);
}

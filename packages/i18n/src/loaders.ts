/**
 * Loaders that read a collection from src/content/<locale>/ in every locale and
 * store entries as "<locale>/<id>" (see ./entry-id.ts). A locale only has the
 * entries in its own files: nothing falls back to another locale.
 */
import { existsSync } from "node:fs";

import type { Loader, LoaderContext } from "astro/loaders";
import { file, glob } from "astro/loaders";

import { attachLocale } from "./entry-id";

const contentDir = "src/content";

/** One Markdown file per entry in `directory`, id from the file name. */
export function localizedMarkdown(directory: string): Loader {
  return glob({
    base: contentDir,
    pattern: `*/${directory}/**/*.md`,
    generateId: ({ entry }) =>
      entry.replace(`/${directory}/`, "/").replace(/\.md$/, ""),
  });
}

/** One YAML file per locale describing one thing, as a single entry with this `id`. */
export function localizedSingleton(fileName: string, id: string): Loader {
  return glob({
    base: contentDir,
    pattern: `*/${fileName}`,
    generateId: ({ entry }) => attachLocale(id, entry.split("/")[0]),
  });
}

/** One YAML list per locale: Astro's `file()`, run once per locale. */
export function localizedList(fileName: string): Loader {
  return {
    // Astro recognizes `file()` by name to write an editor schema for a list.
    name: "file-loader",
    load: async (context) => {
      for (const locale of context.config.i18n?.locales ?? []) {
        const folder = typeof locale === "string" ? locale : locale.path;
        const path = `${contentDir}/${folder}/${fileName}`;
        if (!existsSync(new URL(path, context.config.root))) continue;
        await file(path).load({
          ...context,
          store: localeStore(context.store, folder),
        });
      }
    },
  };
}

/** A view of the store holding one locale's entries, so `file()` can't clear the others. */
function localeStore(
  store: LoaderContext["store"],
  locale: string,
): LoaderContext["store"] {
  const prefix = attachLocale("", locale);
  return {
    ...store,
    set: (entry) => store.set({ ...entry, id: attachLocale(entry.id, locale) }),
    clear: () => {
      for (const id of store.keys()) {
        if (id.startsWith(prefix)) store.delete(id);
      }
    },
  };
}

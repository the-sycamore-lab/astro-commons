/**
 * For collections in src/content/<locale>/, stored as "<locale>/<id>" (see
 * ./entry-id.ts). A locale only has the entries in its own files: nothing falls
 * back to another locale. Most collections call Astro's `glob()` with
 * `localeGlob`; a list needs `localizedList`, as `glob()` makes one entry per file.
 */
import { existsSync } from "node:fs";

import type { Loader, LoaderContext } from "astro/loaders";
import { file } from "astro/loaders";

import { attachLocale } from "./entry-id";

export const contentDir = "src/content";

/** A glob for one locale-less path in every locale's folder: "company.yaml" → "**\/company.yaml". */
export function localeGlob(pattern: string): string {
  return `**/${pattern}`;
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

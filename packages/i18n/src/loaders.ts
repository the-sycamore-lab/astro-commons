import type { Loader, LoaderContext } from "astro/loaders";
import { file, glob } from "astro/loaders";

import { attachLocale, detachLocale } from "./entry-id";

export function localizedGlob({
  base = "",
  ...options
}: Parameters<typeof glob>[0]): Loader {
  return localizedLoader("localized-glob-loader", (folder) =>
    glob({ ...options, base: `${folder}/${String(base)}` }),
  );
}

export function localizedFile(
  fileName: string,
  options?: Parameters<typeof file>[1],
): Loader {
  // Astro recognizes `file()` by this name to write an editor schema for a list.
  return localizedLoader("file-loader", (folder) =>
    file(`${folder}/${fileName}`, options),
  );
}

function localizedLoader(
  name: string,
  createLoader: (folder: string) => Loader,
): Loader {
  return {
    name,
    load: async (context) => {
      for (const locale of localesOf(context)) {
        await createLoader(`${contentDir}/${locale}`).load({
          ...context,
          store: localeStore(context.store, locale),
        });
      }
    },
  };
}

const contentDir = "src/content";

function localesOf({ config }: LoaderContext): string[] {
  return (config.i18n?.locales ?? []).map((locale) =>
    typeof locale === "string" ? locale : locale.path,
  );
}

/** The real store, as one locale's `glob()` or `file()` should see it: only its own entries, without the locale in their ids. */
function localeStore(
  store: LoaderContext["store"],
  locale: string,
): LoaderContext["store"] {
  const ownEntries = (): ReturnType<LoaderContext["store"]["entries"]> =>
    store.entries().filter(([id]) => id.startsWith(attachLocale(locale, "")));
  return {
    ...store,
    get: (id) => store.get(attachLocale(locale, id)),
    has: (id) => store.has(attachLocale(locale, id)),
    set: (entry) => store.set({ ...entry, id: attachLocale(locale, entry.id) }),
    delete: (id) => store.delete(attachLocale(locale, id)),
    keys: () => ownEntries().map(([id]) => detachLocale(id)),
    values: () => ownEntries().map(([, entry]) => entry),
    entries: () => ownEntries().map(([id, entry]) => [detachLocale(id), entry]),
    clear: () => ownEntries().forEach(([id]) => store.delete(id)),
  };
}

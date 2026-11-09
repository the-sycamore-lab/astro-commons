import type { Loader, LoaderContext } from "astro/loaders";
import { file, glob } from "astro/loaders";
import { join } from "path";

import { destructureLocalizedId, getLocalizedId } from "./entry-id";

export function localizedGlob({
  base = "",
  ...options
}: Parameters<typeof glob>[0]): Loader {
  return localizedLoader("localized-glob-loader", (localeDir) =>
    glob({ ...options, base: join(localeDir, String(base)) }),
  );
}

export function localizedFile(
  fileName: string,
  options?: Parameters<typeof file>[1],
): Loader {
  // Astro recognizes `file()` by this name to write an editor schema for a list.
  return localizedLoader("file-loader", (localeDir) =>
    file(join(localeDir, fileName), options),
  );
}

function localizedLoader(
  name: string,
  createLoader: (folder: string) => Loader,
): Loader {
  return {
    name,
    load: async (context) => {
      // Imported here, not at the top, so astro.config.mjs can load this file
      // through ./integration.ts: only Astro's content sync resolves the module.
      const { contentDir } = await import("virtual:sycamore-i18n/config");
      await Promise.all(
        getLocalePaths(context).map((locale) =>
          createLoader(join(contentDir, locale)).load({
            ...context,
            store: localeStore(context.store, locale),
          }),
        ),
      );
    },
  };
}

function getLocalePaths({ config }: LoaderContext): string[] {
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
    store
      .entries()
      .filter(([id]) => destructureLocalizedId(id).locale === locale);
  return {
    ...store,
    get: (id) => store.get(getLocalizedId(locale, id)),
    has: (id) => store.has(getLocalizedId(locale, id)),
    set: (entry) =>
      store.set({ ...entry, id: getLocalizedId(locale, entry.id) }),
    delete: (id) => store.delete(getLocalizedId(locale, id)),
    keys: () => ownEntries().map(([id]) => destructureLocalizedId(id).id),
    values: () => ownEntries().map(([, entry]) => entry),
    entries: () =>
      ownEntries().map(([id, entry]) => [destructureLocalizedId(id).id, entry]),
    clear: () => ownEntries().forEach(([id]) => store.delete(id)),
  };
}

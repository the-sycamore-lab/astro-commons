import type { Loader, LoaderContext } from "astro/loaders";
import { file, glob } from "astro/loaders";
import { existsSync } from "fs";
import { join, relative } from "path";
import { fileURLToPath } from "url";
import { contentDir } from "virtual:sycamore-i18n/config";

import { destructureLocalizedId, getLocalizedId } from "./entry-id";
import { mergeContent } from "./merge-content";

export function localizedGlob({
  base = "",
  ...options
}: Parameters<typeof glob>[0]): Loader {
  return localizedLoader({
    name: "localized-glob-loader",
    createLoader: (folder) =>
      glob({ ...options, base: join(folder, String(base)) }),
    getPath: (folder) => join(folder, String(base)),
  });
}

export function localizedFile(
  fileName: string,
  options?: Parameters<typeof file>[1],
): Loader {
  return localizedLoader({
    // Astro recognizes `file()` by this name to write an editor schema for a list.
    name: "file-loader",
    createLoader: (folder) => file(join(folder, fileName), options),
    getPath: (folder) => join(folder, fileName),
  });
}

/**
 * Loads `contentDir` itself for the entries every locale shares, then each locale's folder over them.
 * A locale's entry is the shared entry of the same id with the locale's data merged on top.
 */
function localizedLoader(source: LocalizedSource): Loader {
  return {
    name: source.name,
    load: async (context) => {
      const load = async (): Promise<void> => {
        const shared = await loadSharedEntries(source, context);
        await Promise.all(
          getLocalePaths(context).map((locale) =>
            loadLocale(source, locale, shared, context),
          ),
        );
      };
      await load();
      watchContentDir(context, load);
    },
  };
}

interface LocalizedSource {
  name: string;
  createLoader: (folder: string) => Loader;
  /** What the loader reads in a folder, which may not exist. */
  getPath: (folder: string) => string;
}

type Store = LoaderContext["store"];
type StoreEntry = Parameters<Store["set"]>[0];
type SharedEntries = Map<string, StoreEntry>;

/** The entries at the root of `contentDir`, by id, with their data as written: only a merged entry has to fit the schema. */
async function loadSharedEntries(
  { createLoader, getPath }: LocalizedSource,
  context: LoaderContext,
): Promise<SharedEntries> {
  const entries: SharedEntries = new Map();
  if (!existsIn(context, getPath(contentDir))) return entries;
  await createLoader(contentDir).load({
    ...context,
    watcher: undefined,
    logger: withoutWarnings(context),
    parseData: ({ data }) => Promise.resolve(data),
    store: {
      ...context.store,
      get: () => undefined,
      has: () => false,
      set: (entry) => {
        entries.set(entry.id, entry);
        return true;
      },
      delete: () => undefined,
      keys: () => [],
      values: () => [],
      entries: () => [],
      clear: () => entries.clear(),
    },
  });
  const locales = getLocalePaths(context);
  for (const [id, { filePath }] of entries) {
    // A pattern such as "**/*.md" also matches the locales' own files.
    if (filePath && locales.includes(getContentFolder(filePath))) {
      entries.delete(id);
    }
  }
  return entries;
}

async function loadLocale(
  source: LocalizedSource,
  locale: string,
  shared: SharedEntries,
  context: LoaderContext,
): Promise<void> {
  const store = localeStore(context.store, locale);
  await loadLocaleFiles(source, locale, shared, { ...context, store });
  for (const [id, entry] of shared) {
    if (store.has(id)) continue;
    const data = await context.parseData({
      id,
      data: entry.data,
      filePath:
        entry.filePath &&
        fileURLToPath(new URL(entry.filePath, context.config.root)),
    });
    store.set({ ...entry, data });
  }
}

/** Loads a locale's own files into `context.store`, each entry merged over the shared entry of the same id. */
async function loadLocaleFiles(
  { createLoader, getPath }: LocalizedSource,
  locale: string,
  shared: SharedEntries,
  context: LoaderContext,
): Promise<void> {
  const folder = join(contentDir, locale);
  const isShared = shared.size > 0;
  const exists = existsIn(context, getPath(folder));
  // Neither loader removes the entries of a file or folder that is gone.
  if (!exists) context.store.clear();
  // Without shared entries, the loader still runs to report what is missing.
  if (!exists && isShared) return;
  const sharedDigest = context.generateDigest({
    entries: [...shared.values()].map(({ data }) => data),
  });
  await createLoader(folder).load({
    ...context,
    watcher: undefined,
    // A locale may leave a whole collection to the shared entries.
    logger: isShared ? withoutWarnings(context) : context.logger,
    parseData: (props) =>
      context.parseData({
        ...props,
        data: mergeContent(shared.get(props.id)?.data, props.data),
      }),
    // An entry is skipped when its file's digest hasn't changed, which would miss a change to the shared data.
    generateDigest: (data) =>
      isShared
        ? context.generateDigest(sharedDigest + context.generateDigest(data))
        : context.generateDigest(data),
  });
}

/**
 * Reloads the collection when a content file changes. The loaders' own watchers can't be used: they
 * would reload a locale's file without the shared data, and never a locale after a shared file.
 */
function watchContentDir(
  { watcher, config, logger }: LoaderContext,
  reload: () => Promise<void>,
): void {
  if (!watcher) return;
  const folder = fileURLToPath(new URL(contentDir, config.root));
  let reloading = Promise.resolve();
  const onChange = (path: string): void => {
    if (relative(folder, path).startsWith("..")) return;
    reloading = reloading.then(reload).catch((error: unknown) => {
      logger.error(`Failed to reload content: ${String(error)}`);
    });
  };
  watcher.add(folder);
  watcher.on("change", onChange);
  watcher.on("add", onChange);
  watcher.on("unlink", onChange);
}

function existsIn({ config }: LoaderContext, path: string): boolean {
  return existsSync(new URL(path, config.root));
}

/** The folder of `contentDir` a file is in, or the file's name at its root. `filePath` is relative to the project root. */
function getContentFolder(filePath: string): string {
  return relative(contentDir, filePath).split(/[\\/]/)[0];
}

function withoutWarnings({ logger }: LoaderContext): LoaderContext["logger"] {
  const quiet = Object.create(logger) as LoaderContext["logger"];
  quiet.warn = (message) => {
    logger.debug(message);
  };
  return quiet;
}

function getLocalePaths({ config }: LoaderContext): string[] {
  return (config.i18n?.locales ?? []).map((locale) =>
    typeof locale === "string" ? locale : locale.path,
  );
}

/** The real store, as one locale's `glob()` or `file()` should see it: only its own entries, without the locale in their ids. */
function localeStore(store: Store, locale: string): Store {
  const ownEntries = (): ReturnType<Store["entries"]> =>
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

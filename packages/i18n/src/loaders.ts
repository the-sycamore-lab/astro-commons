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
  pattern,
  ...options
}: Parameters<typeof glob>[0]): Loader {
  const getPath = (folder: string): string => join(folder, String(base));
  return localizedLoader({
    name: "localized-glob-loader",
    createLoader: (folder, locales) =>
      glob({
        ...options,
        base: getPath(folder),
        pattern: [
          pattern,
          // Without a `base`, a pattern such as "**/*.md" matches the locales' files from the shared folder too.
          locales
            .map((locale) =>
              relative(getPath(folder), join(contentDir, locale)),
            )
            .filter((localeFolder) => !localeFolder.startsWith(".."))
            .map((localeFolder) => `!${localeFolder.replaceAll("\\", "/")}/**`),
        ].flat(),
      }),
    getPath,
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
  /** `locales` are the locale folders' names, which a loader of the shared folder must not read. */
  createLoader: (folder: string, locales: string[]) => Loader;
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
  await createLoader(contentDir, getLocalePaths(context)).load({
    ...context,
    watcher: undefined,
    logger: withoutNoFilesWarning(context),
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
  return entries;
}

async function loadLocale(
  source: LocalizedSource,
  locale: string,
  shared: SharedEntries,
  context: LoaderContext,
): Promise<void> {
  const store = localeStore(context.store, locale);
  const folder = join(contentDir, locale);
  for (const [id, { filePath }] of store.entries()) {
    // The last load's copy of a shared entry would pass for a second file with the id of the locale's own.
    if (filePath && relative(folder, filePath).startsWith("..")) {
      store.delete(id);
    }
  }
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
  await createLoader(folder, getLocalePaths(context)).load({
    ...context,
    watcher: undefined,
    // A locale may leave a whole collection to the shared entries.
    logger: isShared ? withoutNoFilesWarning(context) : context.logger,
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

/** `glob()` warns when its pattern matches nothing, which is expected of a folder that leaves a collection to the others. */
function withoutNoFilesWarning({
  logger,
}: LoaderContext): LoaderContext["logger"] {
  const quiet = Object.create(logger) as LoaderContext["logger"];
  quiet.warn = (message) => {
    if (message.startsWith("No files found")) logger.debug(message);
    else logger.warn(message);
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

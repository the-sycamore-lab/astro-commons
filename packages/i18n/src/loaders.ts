import type { Loader, LoaderContext } from "astro/loaders";
import { file, glob } from "astro/loaders";
import { existsSync } from "fs";
import { isAbsolute, join, relative } from "path";
import { fileURLToPath } from "url";
import { contentDir } from "virtual:sycamore-i18n/config";

import { destructureLocalizedId, getLocalizedId } from "./entry-id";
import { mergeContent } from "./merge-content";
import { writePartialSchema } from "./partial-schema";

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
 * Loads `contentDir` itself for the entries every locale shares and each locale's folder, as written,
 * under source ids. A locale's entry is then the shared entry of the same id with the locale's data
 * merged on top, which is what has to fit the schema.
 */
function localizedLoader(source: LocalizedSource): Loader {
  return {
    name: source.name,
    load: async (context) => {
      await loadLocales(source, context);
      watchSources(source, context);
    },
  };
}

async function loadLocales(
  source: LocalizedSource,
  context: LoaderContext,
): Promise<void> {
  const locales = getLocalePaths(context);
  await loadSource(source, contentDir, sharedSource, context);
  await Promise.all(
    locales.map((locale) =>
      loadSource(source, localeDir(locale), sourcePrefix + locale, context),
    ),
  );
  await Promise.all(locales.map((locale) => mergeLocale(locale, context)));
  await writePartialSchema(context);
}

/**
 * In the dev server, loads everything again when a file of the shared folder or of a locale's is
 * written, added or removed: the loaders' own watchers are off, and a shared file is part of every
 * locale's entries. Unchanged entries keep their digest, so only what changed reaches the pages.
 */
function watchSources(source: LocalizedSource, context: LoaderContext): void {
  const { watcher, logger } = context;
  if (!watcher) return;
  const sources = [contentDir, ...getLocalePaths(context).map(localeDir)].map(
    (folder) =>
      fileURLToPath(new URL(source.getPath(folder), context.config.root)),
  );
  // Vite watches the project root, which a content folder may be outside of.
  watcher.add(sources);
  // One load at a time, as two would write the same entries.
  let loading = Promise.resolve();
  const reload = (changedPath: string): void => {
    if (!sources.some((path) => isInside(path, changedPath))) return;
    loading = loading
      .then(() => loadLocales(source, context))
      .catch((error: unknown) => {
        logger.error(
          `Could not reload ${changedPath}: ${error instanceof Error ? error.message : String(error)}`,
        );
      });
  };
  watcher.on("add", reload);
  watcher.on("change", reload);
  watcher.on("unlink", reload);
}

function localeDir(locale: string): string {
  return join(contentDir, locale);
}

/** Whether `path` is the file or folder `parent`, or in that folder. */
function isInside(parent: string, path: string): boolean {
  const fromParent = relative(parent, path);
  return !fromParent.startsWith("..") && !isAbsolute(fromParent);
}

interface LocalizedSource {
  name: string;
  /** `locales` are the locale folders' names, which a loader of the shared folder must not read. */
  createLoader: (folder: string, locales: string[]) => Loader;
  /** What the loader reads in a folder, which may not exist. */
  getPath: (folder: string) => string;
}

type Store = LoaderContext["store"];

/** No locale's path starts with it, so the files' entries stay apart from the merged ones under `<locale>/<id>`. */
const sourcePrefix = "@";
const sharedSource = `${sourcePrefix}shared`;

/** Loads a folder's files as they are into the entries `<sourceKey>/<id>`. */
async function loadSource(
  { createLoader, getPath }: LocalizedSource,
  folder: string,
  sourceKey: string,
  context: LoaderContext,
): Promise<void> {
  const store = localeStore(context.store, sourceKey);
  // Any folder may leave a collection to the others, as long as one of them has it.
  const isOptional =
    sourceKey === sharedSource ||
    localeStore(context.store, sharedSource).keys().length > 0;
  const exists = existsIn(context, getPath(folder));
  // Neither loader removes the entries of a file or folder that is gone.
  if (!exists) store.clear();
  // A folder that isn't optional is still loaded, to report what is missing.
  if (!exists && isOptional) return;
  await createLoader(folder, getLocalePaths(context)).load({
    ...context,
    store,
    // A loader's own watcher would reload a file into its source entry, and leave the merged entries as they were.
    watcher: undefined,
    logger: isOptional ? withoutNoFilesWarning(context) : context.logger,
    parseData: ({ data }) => Promise.resolve(data),
  });
}

/** Writes a locale's entries `<locale>/<id>` from the shared entries and its own. */
async function mergeLocale(
  locale: string,
  context: LoaderContext,
): Promise<void> {
  const shared = localeStore(context.store, sharedSource);
  const own = localeStore(context.store, sourcePrefix + locale);
  const merged = localeStore(context.store, locale);
  const ids = new Set([...shared.keys(), ...own.keys()]);
  merged
    .keys()
    .filter((id) => !ids.has(id))
    .forEach((id) => merged.delete(id));
  await Promise.all(
    [...ids].map((id) =>
      mergeEntry(id, shared.get(id), own.get(id), {
        ...context,
        store: merged,
      }),
    ),
  );
}

async function mergeEntry(
  id: string,
  shared: StoreEntry | undefined,
  own: StoreEntry | undefined,
  { store, generateDigest, parseData, config }: LoaderContext,
): Promise<void> {
  const entry = own ?? shared;
  if (!entry) return;
  // `file()` gives its entries no digest.
  const digest = generateDigest({
    shared: shared?.digest ?? shared?.data,
    own: own?.digest ?? own?.data,
  });
  if (store.get(id)?.digest === digest) return;
  const data = await parseData({
    id,
    data: mergeContent(shared?.data, own?.data ?? {}),
    filePath:
      entry.filePath && fileURLToPath(new URL(entry.filePath, config.root)),
  });
  store.set({ ...entry, id, data, digest });
}

type StoreEntry = NonNullable<ReturnType<Store["get"]>>;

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

/** The real store, narrowed to the entries of one locale or source: only its own entries, without the locale or source in their ids. */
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

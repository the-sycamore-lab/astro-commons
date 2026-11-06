/**
 * Loaders that read src/content/<locale>/ in every locale of the `i18n` config
 * into one entry per id, whose data maps each locale to that locale's data. An
 * entry only has the locales whose files contain it: nothing falls back.
 *
 * Relative images in Markdown don't resolve: Astro finds them through an entry's
 * one `filePath`, and these entries come from one file per locale.
 */
import { existsSync } from "node:fs";

import type { Loader, LoaderContext } from "astro/loaders";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

import { localeContentKey } from "./locale-content";

/** Astro's `glob()` in each locale's folder. `base` is relative to that folder. */
export function localizedGlob({
  base = "",
  ...options
}: LocalizedGlobOptions): Loader {
  return localizedLoader("localized-glob-loader", (folder) =>
    glob({ ...options, base: `${folder}/${base}` }),
  );
}

/** Astro's `file()` in each locale's folder. A locale without the file is skipped. */
export function localizedFile(
  fileName: string,
  options?: Parameters<typeof file>[1],
): Loader {
  return localizedLoader("localized-file-loader", (folder, { config }) => {
    const path = `${folder}/${fileName}`;
    return existsSync(new URL(path, config.root))
      ? file(path, options)
      : undefined;
  });
}

/** The schema of a localized entry's data: locale => `schema`. */
export function localizeSchema<TSchema extends z.ZodType>(
  schema: TSchema,
): z.ZodRecord<z.ZodString, TSchema> {
  return z.record(z.string(), schema);
}

type LocalizedGlobOptions = Omit<Parameters<typeof glob>[0], "base"> & {
  base?: string;
};

type LoaderEntry = Parameters<LoaderContext["store"]["set"]>[0];

type LocaleEntries = Map<string, Map<string, LoaderEntry>>;

interface Publisher {
  markChanged: (id: string) => void;
  settled: () => Promise<void>;
}

const contentDir = "src/content";

function localizedLoader(
  name: string,
  createLoader: (folder: string, context: LoaderContext) => Loader | undefined,
): Loader {
  return {
    name,
    load: async (context) => {
      const localeEntries: LocaleEntries = new Map();
      const publisher = createPublisher(context, localeEntries);
      // Nothing here is restored from the store, so a removed file can't linger.
      context.store.clear();
      for (const locale of localesOf(context)) {
        const entries = new Map<string, LoaderEntry>();
        localeEntries.set(locale, entries);
        await createLoader(`${contentDir}/${locale}`, context)?.load({
          ...context,
          store: localeStore(context.store, entries, publisher.markChanged),
          // Validated when published: each file only holds one locale of the schema.
          parseData: <TData>({ data }: { data: TData }) =>
            Promise.resolve(data),
        });
      }
      await publisher.settled();
    },
  };
}

function createPublisher(
  context: LoaderContext,
  localeEntries: LocaleEntries,
): Publisher {
  const changedIds = new Set<string>();
  let publishing = Promise.resolve();
  const publishChanges = async (): Promise<void> => {
    const ids = [...changedIds];
    changedIds.clear();
    for (const id of ids) await publish(context, localeEntries, id);
  };
  return {
    markChanged: (id) => {
      changedIds.add(id);
      // Chained because publishing awaits validation, and a file's reload must
      // not have an older version of an entry finish last.
      publishing = publishing.then(publishChanges);
    },
    settled: () => publishing,
  };
}

async function publish(
  context: LoaderContext,
  localeEntries: LocaleEntries,
  id: string,
): Promise<void> {
  const present = [...localeEntries].flatMap(([locale, entries]) => {
    const entry = entries.get(id);
    return entry ? [{ locale, entry }] : [];
  });
  if (present.length === 0) {
    context.store.delete(id);
    return;
  }
  const data = Object.fromEntries(
    present.map(({ locale, entry }) => [locale, entry.data]),
  );
  const content = Object.fromEntries(
    present
      .filter(({ entry }) => entry.rendered)
      .map(({ locale, entry: { rendered, filePath } }) => [
        locale,
        { rendered, filePath },
      ]),
  );
  context.store.set({
    id,
    data: await context.parseData({ id, data }),
    rendered:
      Object.keys(content).length > 0
        ? { html: "", metadata: { [localeContentKey]: content } }
        : undefined,
  });
}

function localesOf({ config }: LoaderContext): string[] {
  return (config.i18n?.locales ?? []).map((locale) =>
    typeof locale === "string" ? locale : locale.path,
  );
}

/** What one locale's `glob()` or `file()` sees as the store: only its own entries. */
function localeStore(
  store: LoaderContext["store"],
  entries: Map<string, LoaderEntry>,
  markChanged: (id: string) => void,
): LoaderContext["store"] {
  return {
    ...store,
    get: (id) => entries.get(id) as never,
    has: (id) => entries.has(id),
    keys: () => [...entries.keys()],
    values: () => [...entries.values()],
    entries: () => [...entries.entries()],
    set: (entry) => {
      entries.set(entry.id, entry);
      markChanged(entry.id);
      return true;
    },
    delete: (id) => {
      entries.delete(id);
      markChanged(id);
    },
    clear: () => {
      const ids = [...entries.keys()];
      entries.clear();
      ids.forEach(markChanged);
    },
  };
}

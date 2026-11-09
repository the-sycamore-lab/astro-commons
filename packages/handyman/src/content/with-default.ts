/**
 * Astro's content getters, localized, with the library's wording pack for the
 * locale under the `copy` and `ui` collections: a client's copy.yaml and
 * ui.yaml override single keys of it.
 */
import {
  defaultLocale,
  getLocalizedCollection,
  getLocalizedEntry,
  getLocalizedId,
} from "@sycamore/i18n";
import type { CollectionEntry, CollectionKey } from "astro:content";

import type { LocalePack } from "./packs";
import { getPack } from "./packs";

/**
 * `getLocalizedCollection` (the default locale without one) with the
 * library's pack for the locale under each entry's data. A pack collection
 * (`copy`, `ui`) without a file for the locale still yields one entry, holding
 * the pack alone.
 */
export function getCollectionWithDefault<
  C extends PackCollection,
  E extends EntryWithDefault<C>,
>(
  locale: string | undefined,
  collection: C,
  filter?: (entry: EntryWithDefault<C>) => entry is E,
): Promise<E[]>;
export function getCollectionWithDefault<C extends PackCollection>(
  locale: string | undefined,
  collection: C,
  filter?: (entry: EntryWithDefault<C>) => unknown,
): Promise<EntryWithDefault<C>[]>;
export function getCollectionWithDefault<
  C extends CollectionKey,
  E extends CollectionEntry<C>,
>(
  locale: string | undefined,
  collection: C,
  filter?: (entry: CollectionEntry<C>) => entry is E,
): Promise<E[]>;
export function getCollectionWithDefault<C extends CollectionKey>(
  locale: string | undefined,
  collection: C,
  filter?: (entry: CollectionEntry<C>) => unknown,
): Promise<CollectionEntry<C>[]>;
export async function getCollectionWithDefault(
  locale: string | undefined = defaultLocale,
  collection: CollectionKey,
  filter?: (entry: AnyEntry) => unknown,
): Promise<unknown> {
  const entries = (await getLocalizedCollection(
    locale,
    collection,
  )) as AnyEntry[];
  if (!isPackCollection(collection)) {
    return filter ? entries.filter(filter) : entries;
  }
  const withDefaults = (
    entries.length > 0 ? entries : [packEntry(locale, collection, collection)]
  ).map((entry) => withPack(locale, collection, entry));
  return filter ? withDefaults.filter(filter) : withDefaults;
}

/**
 * `getLocalizedEntry` (the default locale without one) with the library's
 * pack for the locale under the entry's data. A pack collection (`copy`, `ui`)
 * always yields an entry, holding the pack alone when the locale has no file.
 */
export function getEntryWithDefault<C extends PackCollection>(
  locale: string | undefined,
  collection: C,
  id: string,
): Promise<EntryWithDefault<C>>;
export function getEntryWithDefault<C extends PackCollection>(
  locale: string | undefined,
  entry: { collection: C; id: string },
): Promise<EntryWithDefault<C>>;
export function getEntryWithDefault<C extends CollectionKey>(
  locale: string | undefined,
  collection: C,
  id: string,
): Promise<CollectionEntry<C> | undefined>;
export function getEntryWithDefault<C extends CollectionKey>(
  locale: string | undefined,
  entry: { collection: C; id: string },
): Promise<CollectionEntry<C> | undefined>;
export async function getEntryWithDefault(
  locale: string | undefined = defaultLocale,
  collectionOrEntry: CollectionKey | { collection: CollectionKey; id: string },
  id?: string,
): Promise<unknown> {
  const [collection, entryId] =
    typeof collectionOrEntry === "string"
      ? [collectionOrEntry, id ?? ""]
      : [collectionOrEntry.collection, collectionOrEntry.id];
  const entry = (await getLocalizedEntry(locale, collection, entryId)) as
    AnyEntry | undefined;
  if (!isPackCollection(collection)) return entry;
  return withPack(
    locale,
    collection,
    entry ?? packEntry(locale, collection, entryId),
  );
}

/** Collections the library's packs give defaults for. */
export type PackCollection = keyof LocalePack & CollectionKey;

/** An entry of a pack collection, with every key the pack defines. */
export type EntryWithDefault<C extends PackCollection> = Omit<
  CollectionEntry<C>,
  "data"
> & { data: LocalePack[C] };

interface AnyEntry {
  id: string;
  collection: string;
  data: object;
}

function isPackCollection(collection: string): collection is PackCollection {
  return collection in getPack(defaultLocale);
}

function withPack(
  locale: string,
  collection: PackCollection,
  entry: AnyEntry,
): AnyEntry {
  return { ...entry, data: { ...getPack(locale)[collection], ...entry.data } };
}

/** Stands in for a pack collection's file when the locale has none. */
function packEntry(
  locale: string,
  collection: PackCollection,
  id: string,
): AnyEntry {
  return { id: getLocalizedId(locale, id), collection, data: {} };
}

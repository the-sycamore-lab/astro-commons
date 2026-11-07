import type { CollectionEntry, CollectionKey } from "astro:content";
import { getCollection } from "astro:content";

import { getByLocale } from "./entry-id";

/** Astro's `getCollection`, with a locale in front. The returned entries' ids keep their locale. */
export function getLocalizedCollection<
  C extends CollectionKey,
  E extends CollectionEntry<C>,
>(
  locale: string,
  collection: C,
  filter?: (entry: CollectionEntry<C>) => entry is E,
): Promise<E[]>;
export function getLocalizedCollection<C extends CollectionKey>(
  locale: string,
  collection: C,
  filter?: (entry: CollectionEntry<C>) => unknown,
): Promise<CollectionEntry<C>[]>;
export function getLocalizedCollection(
  locale: string,
  collection: string,
  filter?: (entry: { id: string }) => unknown,
): Promise<unknown> {
  const isInLocale = getByLocale(locale);
  const load = getCollection as unknown as (
    collection: string,
    filter: (entry: { id: string }) => unknown,
  ) => Promise<unknown>;
  return load(
    collection,
    (entry) => isInLocale(entry) && (!filter || filter(entry)),
  );
}

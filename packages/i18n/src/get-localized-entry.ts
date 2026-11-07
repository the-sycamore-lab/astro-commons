import type { CollectionEntry, CollectionKey } from "astro:content";
import { getEntry } from "astro:content";

import { getLocalizedId } from "./entry-id";

/** Astro's `getEntry`, with a locale in front and an id without one. The returned entry's id keeps its locale. */
export function getLocalizedEntry<C extends CollectionKey>(
  locale: string,
  collection: C,
  id: string,
): Promise<CollectionEntry<C> | undefined>;
export function getLocalizedEntry<C extends CollectionKey>(
  locale: string,
  entry: { collection: C; id: string },
): Promise<CollectionEntry<C> | undefined>;
export function getLocalizedEntry(
  locale: string,
  collectionOrEntry: string | { collection: string; id: string },
  id?: string,
): Promise<unknown> {
  const [collection, entryId] =
    typeof collectionOrEntry === "string"
      ? [collectionOrEntry, id ?? ""]
      : [collectionOrEntry.collection, collectionOrEntry.id];
  const load = getEntry as unknown as (
    collection: string,
    id: string,
  ) => Promise<unknown>;
  return load(collection, getLocalizedId(locale, entryId));
}

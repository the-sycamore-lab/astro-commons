/** Reads collections from ./loaders.ts, whose entry ids are "<locale>/<id>". */
import { getCollection, getEntry } from "astro:content";

import { defaultLocale } from "./paths";

/** A collection's entries in one locale, with the locale removed from their ids. */
export async function getLocalizedCollection<T extends { id: string }>(
  collection: string,
  locale: string = defaultLocale,
): Promise<T[]> {
  const load = getCollection as unknown as (name: string) => Promise<T[]>;
  const prefix = `${locale}/`;
  return (await load(collection))
    .filter((entry) => entry.id.startsWith(prefix))
    .map((entry) => ({ ...entry, id: entry.id.slice(prefix.length) }));
}

/** One entry in one locale, with the locale removed from its id. */
export async function getLocalizedEntry<T extends { id: string }>(
  collection: string,
  id: string,
  locale: string = defaultLocale,
): Promise<T | undefined> {
  const load = getEntry as unknown as (
    name: string,
    id: string,
  ) => Promise<T | undefined>;
  const entry = await load(collection, `${locale}/${id}`);
  return entry && { ...entry, id };
}

/** Reads collections loaded by ./loaders.ts, which prefixes ids with "<locale>/". */
import { defaultLocale, locales, resolveLocale } from "./routing";

/** The id a loader stores `id` under in the given locale. */
export function localeEntryId(id: string, locale?: string): string {
  const resolved = resolveLocale(locale);
  return resolved === defaultLocale ? id : `${resolved}/${id}`;
}

/**
 * Picks the locale's entries out of a collection and strips their id prefix. A
 * collection with no entries for the locale (e.g. one a client loads with
 * Astro's own `file()`) falls back to the default locale's.
 */
export function inLocale<T extends { id: string }>(
  entries: T[],
  locale?: string,
): T[] {
  const otherLocales = locales.filter((other) => other !== defaultLocale);
  const defaultEntries = entries.filter(
    (entry) => !otherLocales.some((other) => entry.id.startsWith(`${other}/`)),
  );
  const resolved = resolveLocale(locale);
  if (resolved === defaultLocale) return defaultEntries;
  const prefix = `${resolved}/`;
  const localized = entries
    .filter((entry) => entry.id.startsWith(prefix))
    .map((entry) => ({ ...entry, id: entry.id.slice(prefix.length) }));
  return localized.length > 0 ? localized : defaultEntries;
}

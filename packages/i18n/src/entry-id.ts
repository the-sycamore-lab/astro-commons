export function attachLocale(locale: string, id: string): string {
  return `${locale}/${id}`;
}

export function detachLocale(id: string): string {
  return id.slice(id.indexOf("/") + 1);
}

/**
 * A `getCollection` filter for one locale's entries, or for one entry when
 * given its id without the locale.
 */
export function getByLocale(
  locale: string,
  idWithoutLocale?: string,
): (entry: { id: string }) => boolean {
  return ({ id }) =>
    idWithoutLocale === undefined
      ? id.startsWith(attachLocale(locale, ""))
      : id === attachLocale(locale, idWithoutLocale);
}

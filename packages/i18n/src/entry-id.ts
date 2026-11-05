/** Collection entry ids as ./loaders.ts stores them: "<locale>/<id>". */

/** "fixtures", "es" → "es/fixtures". */
export function attachLocale(id: string, locale: string): string {
  return `${locale}/${id}`;
}

/** "es/fixtures" → "fixtures". */
export function detachLocale(id: string): string {
  return id.slice(id.indexOf("/") + 1);
}

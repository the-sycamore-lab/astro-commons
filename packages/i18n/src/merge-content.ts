import deepmerge from "deepmerge";

/**
 * Lays a locale's data over the shared data of the same entry. Objects merge key by key; anything else,
 * lists included, is taken whole from the locale.
 */
export function mergeContent<T extends object>(
  shared: object | undefined,
  localized: T,
): T {
  if (!shared) return localized;
  return deepmerge(shared, localized, {
    arrayMerge: (_sharedList, localizedList: unknown[]) => localizedList,
  }) as T;
}

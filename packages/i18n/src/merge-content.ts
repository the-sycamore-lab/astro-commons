/**
 * Lays a locale's data over the shared data of the same entry. Objects merge key by key; anything else,
 * lists included, is taken whole from the locale.
 */
export function mergeContent<T>(shared: unknown, localized: T): T {
  if (localized === undefined) return shared as T;
  if (!isPlainObject(shared) || !isPlainObject(localized)) return localized;
  const merged: Record<string, unknown> = { ...shared };
  for (const [key, value] of Object.entries(localized)) {
    merged[key] = mergeContent(shared[key], value);
  }
  return merged as T;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    Object.getPrototypeOf(value) === Object.prototype
  );
}

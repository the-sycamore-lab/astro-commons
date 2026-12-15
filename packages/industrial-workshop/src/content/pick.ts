/** The entries that are featured, if `featuredOnly`, cut to `limit` when given. */
export function pick<T extends { data: { featured: boolean } }>(
  list: T[],
  featuredOnly: boolean,
  limit: number | undefined,
): T[] {
  const kept = featuredOnly
    ? list.filter((entry) => entry.data.featured)
    : list;
  return limit ? kept.slice(0, limit) : kept;
}

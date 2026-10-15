import type { CollectionEntry } from "astro:content";
import { getCollection } from "astro:content";

/** Shared props for every Reviews* variant so they are drop-in swappable. */
export interface ReviewsProps {
  title?: string;
  limit?: number;
  featuredOnly?: boolean;
}

export async function loadReviews({
  limit,
  featuredOnly = false,
}: ReviewsProps = {}): Promise<CollectionEntry<"reviews">[]> {
  let list = (await getCollection("reviews")).sort(
    (a, b) => +b.data.date - +a.data.date,
  );
  if (featuredOnly) list = list.filter((r) => r.data.featured);
  return limit ? list.slice(0, limit) : list;
}

export const formatDate = (d: Date): string =>
  d.toLocaleDateString("en-US", { month: "long", year: "numeric" });

import type { CollectionEntry } from "astro:content";
import { getCollection } from "astro:content";

export type Service = CollectionEntry<"services">;

/** Shared props for every Services* variant so they are drop-in swappable. */
export interface ServicesProps {
  title?: string;
  intro?: string;
  /** Only show services marked `featured: true` */
  featuredOnly?: boolean;
  limit?: number;
}

export async function loadServices({
  featuredOnly = false,
  limit,
}: ServicesProps = {}): Promise<Service[]> {
  let list = (await getCollection("services")).sort(
    (a, b) => a.data.order - b.data.order,
  );
  if (featuredOnly) list = list.filter((s) => s.data.featured);
  return limit ? list.slice(0, limit) : list;
}

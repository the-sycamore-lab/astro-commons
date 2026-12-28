/**
 * The collections in ./collections.ts with what the library adds to them: company
 * facts, wording packs, sorting. For anything else, use astro:content directly.
 *
 * Every getter takes the page's locale and returns that locale's entries, or
 * the default locale's without one. Entry ids keep their locale: use
 * `destructureLocalizedId` for the id in a URL.
 */
import {
  defaultLocale,
  destructureLocalizedId,
  getLocalizedCollection,
  getLocalizedEntry,
} from "@sycamore-lab/astro-i18n/server";
import type { CollectionEntry } from "astro:content";

import { collectionIds } from "./collection-ids";
import type { LocalePack } from "./packs";
import { getPack } from "./packs";
import { singletonEntryIds } from "./singleton-entry-ids";

/** The locale's text.yaml over the library's pack for that locale. */
export async function getText(
  locale: string = defaultLocale,
): Promise<LocalePack> {
  const pack = await getPack(locale);
  const overrides = (
    await getLocalizedEntry(locale, collectionIds.text, singletonEntryIds.text)
  )?.data;
  return layerText(pack, overrides);
}

export async function getCompanyYearsInBusiness(
  locale: string = defaultLocale,
): Promise<number | undefined> {
  const company = (
    await getLocalizedEntry(
      locale,
      collectionIds.company,
      singletonEntryIds.company,
    )
  )?.data;
  return company?.founded
    ? new Date().getFullYear() - company.founded
    : undefined;
}

export async function getCompanyAddressLines(
  locale: string = defaultLocale,
): Promise<string[]> {
  const company = (
    await getLocalizedEntry(
      locale,
      collectionIds.company,
      singletonEntryIds.company,
    )
  )?.data;
  const address = company.contact.address ?? {};
  return [
    address.street,
    [
      address.city,
      [address.region, address.postalCode].filter(Boolean).join(" "),
    ]
      .filter(Boolean)
      .join(", "),
  ].filter(Boolean) as string[];
}

export async function listServices(
  { featuredOnly = false, limit }: ServicesQuery = {},
  locale: string = defaultLocale,
): Promise<CollectionEntry<typeof collectionIds.services>[]> {
  const list = (
    await getLocalizedCollection(locale, collectionIds.services)
  ).sort((a, b) => a.data.order - b.data.order);
  return pick(list, featuredOnly, limit);
}

export type ServicesQuery = {
  featuredOnly?: boolean;
  limit?: number;
};

export async function listUseCases(
  { featuredOnly = false, limit }: UseCasesQuery = {},
  locale: string = defaultLocale,
): Promise<CollectionEntry<typeof collectionIds.useCases>[]> {
  const list = (
    await getLocalizedCollection(locale, collectionIds.useCases)
  ).sort((a, b) => a.data.order - b.data.order);
  return pick(list, featuredOnly, limit);
}

export type UseCasesQuery = {
  featuredOnly?: boolean;
  limit?: number;
};

export async function listGuides(
  { limit }: GuidesQuery = {},
  locale: string = defaultLocale,
): Promise<CollectionEntry<typeof collectionIds.guides>[]> {
  const list = (
    await getLocalizedCollection(locale, collectionIds.guides)
  ).sort((a, b) => a.data.order - b.data.order);
  return limit ? list.slice(0, limit) : list;
}

export type GuidesQuery = {
  limit?: number;
};

export async function listTestimonials(
  { featuredOnly = false, limit }: TestimonialsQuery = {},
  locale: string = defaultLocale,
): Promise<CollectionEntry<typeof collectionIds.testimonials>[]> {
  const list = await getLocalizedCollection(locale, collectionIds.testimonials);
  return pick(list, featuredOnly, limit);
}

export type TestimonialsQuery = {
  featuredOnly?: boolean;
  limit?: number;
};

/**
 * Past projects, featured first, then newest first; undated projects last.
 * `service` and `area` keep the projects linked to that service or area id
 * (without locale).
 */
export async function listWorks(
  { service, area, limit }: WorksQuery = {},
  locale: string = defaultLocale,
): Promise<CollectionEntry<typeof collectionIds.works>[]> {
  let list = (await getLocalizedCollection(locale, collectionIds.works)).sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0),
  );
  if (service) list = list.filter((work) => work.data.service === service);
  if (area) list = list.filter((work) => work.data.area === area);
  return limit ? list.slice(0, limit) : list;
}

export type WorksQuery = {
  service?: string;
  area?: string;
  limit?: number;
};

/**
 * The first job photo that has a file, in `listWorks` order, for the link
 * preview of a page about those jobs. None until a job has a photo with `src`.
 */
export async function getWorksCoverImage(
  query: WorksQuery = {},
  locale: string = defaultLocale,
): Promise<WorksCoverImage | undefined> {
  for (const work of await listWorks(query, locale)) {
    for (const item of work.data.media) {
      if (item.type === "image" && item.src) {
        return { src: item.src, alt: item.alt };
      }
    }
  }
  return undefined;
}

export type WorksCoverImage = { src: string; alt: string };

/** Blog posts, newest first. `exclude` leaves out one post, by its id without locale. */
export async function listPosts(
  { limit, exclude }: PostsQuery = {},
  locale: string = defaultLocale,
): Promise<CollectionEntry<typeof collectionIds.posts>[]> {
  const list = (await getLocalizedCollection(locale, collectionIds.posts))
    .filter((post) => destructureLocalizedId(post.id).id !== exclude)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  return limit ? list.slice(0, limit) : list;
}

export type PostsQuery = {
  limit?: number;
  exclude?: string;
};

function pick<T extends { data: { featured: boolean } }>(
  list: T[],
  featuredOnly: boolean,
  limit: number | undefined,
): T[] {
  const kept = featuredOnly
    ? list.filter((entry) => entry.data.featured)
    : list;
  return limit ? kept.slice(0, limit) : kept;
}

/**
 * The pack with a site's overrides over it, group by group: overriding one key
 * keeps the rest of its group. A list such as `process.steps` is replaced whole.
 */
function layerText<T>(pack: T, overrides: unknown): T {
  if (!isGroup(pack) || !isGroup(overrides)) {
    return (overrides ?? pack) as T;
  }
  return Object.fromEntries(
    Object.entries(pack).map(([key, wording]) => [
      key,
      layerText(wording, overrides[key]),
    ]),
  ) as T;
}

function isGroup(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

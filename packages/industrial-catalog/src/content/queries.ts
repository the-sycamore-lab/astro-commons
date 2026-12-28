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
import { pick } from "./pick";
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

/**
 * The names of the company's certifications: its `certificates` when it has
 * any, else `credentials.certifications`, so a certificate is typed once.
 */
export async function listCertificationNames(
  locale: string = defaultLocale,
): Promise<string[]> {
  const {
    data: { certificates, credentials },
  } = await getLocalizedEntry(
    locale,
    collectionIds.company,
    singletonEntryIds.company,
  );
  return certificates.length > 0
    ? certificates.map((certificate) => certificate.name)
    : (credentials?.certifications ?? []);
}

/**
 * The distributors grouped by `region`, the regions in the order they first
 * appear, each region's distributors by `order`, then in the file's order.
 * `regions` keeps the first regions, each whole.
 */
export async function listDistributorRegions(
  { regions: regionLimit }: DistributorsQuery = {},
  locale: string = defaultLocale,
): Promise<DistributorRegion[]> {
  const sorted = (
    await getLocalizedCollection(locale, collectionIds.distributors)
  ).toSorted((a, b) => a.data.order - b.data.order);
  const regions = new Map<string, DistributorRegion>();
  for (const entry of sorted) {
    const region = regions.get(entry.data.region) ?? {
      region: entry.data.region,
      distributors: [],
    };
    region.distributors.push(entry);
    regions.set(entry.data.region, region);
  }
  const all = [...regions.values()];
  return regionLimit ? all.slice(0, regionLimit) : all;
}

export type DistributorsQuery = {
  /** Keep the first regions, each with all its distributors. */
  regions?: number;
};

export type DistributorRegion = {
  region: string;
  distributors: CollectionEntry<typeof collectionIds.distributors>[];
};

/** Customers, featured first, then by `order`, then in the file's order. */
export async function listCustomers(
  { featuredOnly = false }: CustomersQuery = {},
  locale: string = defaultLocale,
): Promise<CollectionEntry<typeof collectionIds.customers>[]> {
  const list = (
    await getLocalizedCollection(locale, collectionIds.customers)
  ).toSorted(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      a.data.order - b.data.order,
  );
  return pick(list, featuredOnly, undefined);
}

export type CustomersQuery = {
  featuredOnly?: boolean;
};

/**
 * The company's figures, in the order company.yaml lists them, with a count
 * resolved to its value ("42+"). A count of zero leaves its figure out.
 */
export async function listStats(
  locale: string = defaultLocale,
): Promise<StatView[]> {
  const {
    data: { stats },
  } = await getLocalizedEntry(
    locale,
    collectionIds.company,
    singletonEntryIds.company,
  );
  const counts = await getStatCounts(locale);
  return stats.flatMap((stat) => {
    if ("value" in stat) return [stat];
    const count = counts[stat.count];
    return count > 0
      ? [{ value: `${count}${stat.suffix ?? ""}`, label: stat.label }]
      : [];
  });
}

export type StatView = { value: string; label: string };

export async function listTestimonials(
  { featuredOnly = false, limit }: TestimonialsQuery = {},
  locale: string = defaultLocale,
): Promise<CollectionEntry<typeof collectionIds.testimonials>[]> {
  const list = await getLocalizedCollection(locale, collectionIds.testimonials);
  return pick(list, featuredOnly, limit);
}

/**
 * The FAQs by `order`, then in the file's order. `homeOnly` keeps those marked
 * for the home page.
 */
export async function listFaqs(
  { homeOnly = false }: FaqsQuery = {},
  locale: string = defaultLocale,
): Promise<CollectionEntry<typeof collectionIds.faqs>[]> {
  const list = await getLocalizedCollection(locale, collectionIds.faqs);
  return list
    .filter((faq) => !homeOnly || faq.data.home)
    .toSorted((a, b) => a.data.order - b.data.order);
}

export type FaqsQuery = {
  homeOnly?: boolean;
};

export type TestimonialsQuery = {
  featuredOnly?: boolean;
  limit?: number;
};

/**
 * Case studies, featured first, then newest first; undated case studies last.
 * `product` and `customer` keep the case studies linked to that product or customer id
 * (without locale).
 */
export async function listWorks(
  { product, customer, featuredOnly = false, limit }: WorksQuery = {},
  locale: string = defaultLocale,
): Promise<CollectionEntry<typeof collectionIds.works>[]> {
  let list = (await getLocalizedCollection(locale, collectionIds.works)).sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      (b.data.date?.getTime() ?? 0) - (a.data.date?.getTime() ?? 0),
  );
  if (product) list = list.filter((work) => work.data.product === product);
  if (customer) list = list.filter((work) => work.data.customer === customer);
  return pick(list, featuredOnly, limit);
}

export type WorksQuery = {
  product?: string;
  customer?: string;
  featuredOnly?: boolean;
  limit?: number;
};

/**
 * The first case study photo that has a file, in `listWorks` order, for the link
 * preview of a page about those case studies. None until a case study has a photo with `src`.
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
    .toSorted((a, b) => b.data.date.getTime() - a.data.date.getTime());
  return limit ? list.slice(0, limit) : list;
}

export type PostsQuery = {
  limit?: number;
  exclude?: string;
};

async function getStatCounts(
  locale: string,
): Promise<
  Record<"products" | "customers" | "works" | "distributors", number>
> {
  const [products, customers, works, distributors] = await Promise.all([
    getLocalizedCollection(locale, collectionIds.products),
    getLocalizedCollection(locale, collectionIds.customers),
    getLocalizedCollection(locale, collectionIds.works),
    getLocalizedCollection(locale, collectionIds.distributors),
  ]);
  return {
    products: products.length,
    customers: customers.length,
    works: works.length,
    distributors: distributors.length,
  };
}

/**
 * The pack with a site's overrides over it, group by group: overriding one key
 * keeps the rest of its group.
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

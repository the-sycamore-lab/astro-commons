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
 * The address quote requests go to: enquiry.email in company.yaml, else
 * contact.email. Undefined when the company sets neither.
 */
export async function getQuoteEmail(
  locale: string = defaultLocale,
): Promise<string | undefined> {
  const {
    data: { contact, enquiry },
  } = await getLocalizedEntry(
    locale,
    collectionIds.company,
    singletonEntryIds.company,
  );
  return enquiry.email ?? contact.email;
}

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
  /** Leave out the post with this id. */
  exclude?: string;
};

async function getStatCounts(
  locale: string,
): Promise<Record<"products" | "customers", number>> {
  const [products, customers] = await Promise.all([
    getLocalizedCollection(locale, collectionIds.products),
    getLocalizedCollection(locale, collectionIds.customers),
  ]);
  return {
    products: products.length,
    customers: customers.length,
  };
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

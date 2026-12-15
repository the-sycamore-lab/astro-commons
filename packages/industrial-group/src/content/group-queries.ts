/**
 * What a group with several sites adds to the catalogue: the industries it
 * serves, its plants and offices, its sales contacts and its distributors by
 * region. Entry ids
 * keep their locale; an industry's `products` and a work's `industry` are
 * bare ids.
 */
import {
  defaultLocale,
  destructureLocalizedId,
  getLocalizedCollection,
  getLocalizedEntry,
} from "@sycamore-lab/astro-i18n/server";
import type { CollectionEntry } from "astro:content";

import { collectionIds } from "./collection-ids";
import type { SalesContact } from "./schemas";
import { singletonEntryIds } from "./singleton-entry-ids";

/**
 * The industries by `order`, then by id. An industry naming a product that
 * has no file fails the build.
 */
export async function listIndustries(
  locale: string = defaultLocale,
): Promise<IndustryEntry[]> {
  const [industries, products] = await Promise.all([
    getLocalizedCollection(locale, collectionIds.industries),
    getLocalizedCollection(locale, collectionIds.products),
  ]);
  assertIndustryProducts(
    industries,
    products.map(({ id }) => destructureLocalizedId(id).id),
  );
  return industries.toSorted(
    (a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id),
  );
}

/** The industries whose `products` name this product id (without locale). */
export async function listIndustriesUsing(
  productId: string,
  locale: string = defaultLocale,
): Promise<IndustryEntry[]> {
  return (await listIndustries(locale)).filter((industry) =>
    industry.data.products.includes(productId),
  );
}

/** The path of an industry's page, without base or locale: "/industries/<id>". */
export function getIndustryPath(industry: IndustryEntry): string {
  return `/industries/${destructureLocalizedId(industry.id).id}`;
}

/**
 * Fails the build when an industry's `products` names a product that has no
 * file, naming both.
 */
export function assertIndustryProducts(
  industries: readonly IndustryEntry[],
  productIds: readonly string[],
): void {
  for (const industry of industries) {
    for (const product of industry.data.products) {
      if (!productIds.includes(product)) {
        throw new Error(
          `Industry "${destructureLocalizedId(industry.id).id}" lists unknown product "${product}". Known products: ${productIds.join(", ")}.`,
        );
      }
    }
  }
}

/**
 * Fails the build when a work's `industry` names an industry that has no
 * file, naming both. Without any industry, `industry` is free text and
 * nothing is checked.
 */
export function assertWorkIndustries(
  works: readonly { id: string; data: { industry?: string } }[],
  industryIds: readonly string[],
): void {
  if (industryIds.length === 0) return;
  for (const work of works) {
    const { industry } = work.data;
    if (industry && !industryIds.includes(industry)) {
      throw new Error(
        `Work "${destructureLocalizedId(work.id).id}" has unknown industry "${industry}". Known industries: ${industryIds.join(", ")}.`,
      );
    }
  }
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

/** The plants, offices and warehouses by `order`, then in the file's order. */
export async function listLocations(
  locale: string = defaultLocale,
): Promise<LocationEntry[]> {
  return (
    await getLocalizedCollection(locale, collectionIds.locations)
  ).toSorted((a, b) => a.data.order - b.data.order);
}

/**
 * company.yaml's salesContacts grouped by `region`, in the order the regions
 * first appear.
 */
export async function listSalesRegions(
  locale: string = defaultLocale,
): Promise<SalesRegion[]> {
  const {
    data: { salesContacts },
  } = await getLocalizedEntry(
    locale,
    collectionIds.company,
    singletonEntryIds.company,
  );
  const regions = new Map<string, SalesRegion>();
  for (const contact of salesContacts) {
    const region = regions.get(contact.region) ?? {
      region: contact.region,
      contacts: [],
    };
    region.contacts.push(contact);
    regions.set(contact.region, region);
  }
  return [...regions.values()];
}

export type SalesRegion = {
  region: string;
  contacts: SalesContact[];
};

export type IndustryEntry = CollectionEntry<typeof collectionIds.industries>;
export type LocationEntry = CollectionEntry<typeof collectionIds.locations>;

/**
 * The product catalogue: categories, products and the products related to one.
 * Entry ids keep their locale; business-schemas' helpers take bare ids, so
 * entries pass through `withBareId` first.
 */
import type { ProductDownload } from "@sycamore-lab/astro-business-schemas/content";
import {
  assertProductCategories,
  countProductsByCategory,
  pickRelatedProducts,
} from "@sycamore-lab/astro-business-schemas/server";
import {
  defaultLocale,
  destructureLocalizedId,
  getLocalizedCollection,
  getLocalizedEntry,
} from "@sycamore-lab/astro-i18n/server";
import type { CollectionEntry } from "astro:content";

import { collectionIds } from "./collection-ids";
import { pick } from "./pick";
import { singletonEntryIds } from "./singleton-entry-ids";

/**
 * The product categories that hold at least one product in this locale, by
 * `order`, each with its number of products. An empty category is left out.
 */
export async function listProductCategories(
  locale: string = defaultLocale,
): Promise<ProductCategoryListing[]> {
  const [categories, products] = await Promise.all([
    getLocalizedCollection(locale, collectionIds.productCategories),
    getLocalizedCollection(locale, collectionIds.products),
  ]);
  const counts = countProductsByCategory(products.map(withBareId));
  return categories
    .toSorted((a, b) => a.data.order - b.data.order)
    .map((entry) => ({
      entry,
      count: counts.get(destructureLocalizedId(entry.id).id) ?? 0,
    }))
    .filter(({ count }) => count > 0);
}

export type ProductCategoryListing = {
  entry: CollectionEntry<typeof collectionIds.productCategories>;
  count: number;
};

/**
 * Products, featured first, then in catalogue order (their category's
 * `order`, then their own). `category` keeps the products of
 * that category id (without locale). A product naming a category that has no
 * file fails the build.
 */
export async function listProducts(
  { category, featuredOnly = false, limit }: ProductsQuery = {},
  locale: string = defaultLocale,
): Promise<ProductEntry[]> {
  const [products, categories] = await Promise.all([
    getLocalizedCollection(locale, collectionIds.products),
    getLocalizedCollection(locale, collectionIds.productCategories),
  ]);
  assertProductCategories(
    products.map(withBareId),
    categories.map(({ id }) => destructureLocalizedId(id).id),
  );
  const categoryOrder = new Map(
    categories.map((entry) => [
      destructureLocalizedId(entry.id).id,
      entry.data.order,
    ]),
  );
  const sorted = products.toSorted(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      categoryOrder.get(a.data.category)! -
        categoryOrder.get(b.data.category)! ||
      a.data.order - b.data.order,
  );
  const inCategory = category
    ? sorted.filter((product) => product.data.category === category)
    : sorted;
  return pick(inCategory, featuredOnly, limit);
}

export type ProductsQuery = {
  category?: string;
  featuredOnly?: boolean;
  limit?: number;
};

/** The products to suggest beside `product`, picked from the locale's products. */
export async function listRelatedProducts(
  product: ProductEntry,
  locale: string = defaultLocale,
): Promise<ProductEntry[]> {
  const products = await getLocalizedCollection(locale, collectionIds.products);
  const entriesById = new Map(
    products.map((entry) => [destructureLocalizedId(entry.id).id, entry]),
  );
  return pickRelatedProducts(withBareId(product), products.map(withBareId)).map(
    ({ id }) => entriesById.get(id)!,
  );
}

/**
 * Every download: company.yaml's own `downloads` (catalogues, guides) and,
 * in catalogue order, each product that lists any with its files.
 */
export async function listDownloads(
  locale: string = defaultLocale,
): Promise<DownloadListing> {
  const [
    {
      data: { downloads },
    },
    products,
  ] = await Promise.all([
    getLocalizedEntry(locale, collectionIds.company, singletonEntryIds.company),
    listProducts({}, locale),
  ]);
  return {
    general: downloads,
    products: (await sortInCatalogueOrder(products, locale)).filter(
      (product) => product.data.downloads.length > 0,
    ),
  };
}

export type DownloadListing = {
  /** company.yaml's downloads. */
  general: ProductDownload[];
  /** The products that list a download. */
  products: ProductEntry[];
};

/**
 * Products in catalogue order: their category's `order`, then their own,
 * ignoring `featured`.
 */
export async function sortInCatalogueOrder(
  products: ProductEntry[],
  locale: string = defaultLocale,
): Promise<ProductEntry[]> {
  const categories = (await listProductCategories(locale)).map(
    ({ entry }) => destructureLocalizedId(entry.id).id,
  );
  return products.toSorted(
    (a, b) =>
      categories.indexOf(a.data.category) -
        categories.indexOf(b.data.category) || a.data.order - b.data.order,
  );
}

/** The path of a product's page, without base or locale: "/products/<category>/<id>". */
export function getProductPath(product: ProductEntry): string {
  return `/products/${product.data.category}/${destructureLocalizedId(product.id).id}`;
}

type ProductEntry = CollectionEntry<typeof collectionIds.products>;

/** The entry with its id free of the locale, as business-schemas' helpers expect. */
function withBareId<T extends { id: string }>(entry: T): T {
  return { ...entry, id: destructureLocalizedId(entry.id).id };
}

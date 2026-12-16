import type {
  ProductImage,
  ProductSpec,
} from "@sycamore-lab/astro-business-schemas/content";
import {
  destructureLocalizedId,
  fillWording,
} from "@sycamore-lab/astro-i18n/server";
import type { CollectionEntry } from "astro:content";
import { getRelativeLocaleUrl } from "astro:i18n";

import type { collectionIds } from "../../content/server";
import {
  getProductPath,
  getText,
  listProductCategories,
  listProducts,
  sortInCatalogueOrder,
} from "../../content/server";

/**
 * Products as their datasheet cards show them: the part number (`sku`) when
 * set, the first photo, and the first rows of the spec table.
 */
export async function getDatasheetCards(
  products: ProductEntry[],
  locale: string,
): Promise<DatasheetCardView[]> {
  return products.map((product) => ({
    id: destructureLocalizedId(product.id).id,
    category: product.data.category,
    title: product.data.title,
    summary: product.data.summary,
    href: getRelativeLocaleUrl(locale, getProductPath(product)),
    partNumber: product.data.sku,
    image: product.data.images[0],
    specs: product.data.specs.slice(0, cardSpecRows),
  }));
}

/**
 * The product categories that hold a product, in `order`, each with its
 * number of products (worded, and split around the figure so it can be set
 * large) and the range of its part numbers, lowest to highest.
 */
export async function getCategoryViews(
  locale: string,
): Promise<CategoryView[]> {
  const text = await getText(locale);
  const products = await sortInCatalogueOrder(
    await listProducts({}, locale),
    locale,
  );
  return (await listProductCategories(locale)).map(({ entry, count }) => {
    const id = destructureLocalizedId(entry.id).id;
    const countFigure = count.toLocaleString(locale);
    const countLabel =
      count === 1
        ? text.products.countOne
        : fillWording(text.products.count, { count: countFigure });
    const [countBefore = "", ...countRest] = countLabel.split(countFigure);
    const partNumbers = products
      .filter((product) => product.data.category === id)
      .flatMap((product) => product.data.sku ?? [])
      .toSorted((a, b) => a.localeCompare(b, "en", { numeric: true }));
    return {
      id,
      title: entry.data.title,
      summary: entry.data.summary,
      image: entry.data.image,
      href: getRelativeLocaleUrl(locale, `/products/${id}`),
      count,
      countFigure,
      countLabel,
      countBefore: countBefore.trim(),
      countAfter: countRest.join(countFigure).trim(),
      partNumberRange: getRange(partNumbers),
    };
  });
}

export type DatasheetCardView = {
  id: string;
  /** The id of the product's category. */
  category: string;
  title: string;
  summary: string;
  href: string;
  /** The product's `sku`, shown as its part number. */
  partNumber?: string;
  /** The first photo, for the card. */
  image?: ProductImage;
  /** The first rows of the product's spec table. */
  specs: ProductSpec[];
};

export type CategoryView = {
  id: string;
  title: string;
  summary: string;
  image?: { src?: string; alt: string };
  href: string;
  count: number;
  /** `count` written for the locale. */
  countFigure: string;
  /** "12 products" */
  countLabel: string;
  /** The words of `countLabel` before and after its figure. */
  countBefore: string;
  countAfter: string;
  /** "MFS-1020 – MFS-1180", the lowest and highest part number; undefined without any. */
  partNumberRange?: string;
};

type ProductEntry = CollectionEntry<typeof collectionIds.products>;

const cardSpecRows = 3;

function getRange(values: string[]): string | undefined {
  if (values.length === 0) return undefined;
  const first = values[0];
  const last = values.at(-1)!;
  return first === last ? first : `${first} – ${last}`;
}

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
} from "../../content/server";

/**
 * Products as their catalogue cards show them: the part number (`sku`) when
 * set, the first photo, the first rows of the spec table, and the letter of
 * the catalogue section (category) the product is in.
 */
export async function getCatalogCards(
  products: ProductEntry[],
  locale: string,
): Promise<CatalogCardView[]> {
  const letters = new Map(
    (await getCategoryViews(locale)).map((category) => [
      category.id,
      category.letter,
    ]),
  );
  return products.map((product) => ({
    id: destructureLocalizedId(product.id).id,
    title: product.data.title,
    summary: product.data.summary,
    href: getRelativeLocaleUrl(locale, getProductPath(product)),
    partNumber: product.data.sku,
    image: product.data.images[0],
    specs: product.data.specs.slice(0, cardSpecRows),
    letter: letters.get(product.data.category) ?? "",
  }));
}

/**
 * The product categories that hold a product, as the catalogue's sections:
 * each lettered A, B, C… in `order`, with its number of products.
 */
export async function getCategoryViews(
  locale: string,
): Promise<CategoryView[]> {
  const text = await getText(locale);
  return (await listProductCategories(locale)).map(
    ({ entry, count }, index) => {
      const id = destructureLocalizedId(entry.id).id;
      return {
        id,
        letter: getSectionLetter(index),
        title: entry.data.title,
        summary: entry.data.summary,
        image: entry.data.image,
        href: getRelativeLocaleUrl(locale, `/products/${id}`),
        count,
        countLabel:
          count === 1
            ? text.products.countOne
            : fillWording(text.products.count, {
                count: count.toLocaleString(locale),
              }),
      };
    },
  );
}

/** A catalogue section's letter from its place: A, B, … Z, then AA, AB… */
export function getSectionLetter(index: number): string {
  const letter = String.fromCodePoint(65 + (index % 26));
  return index < 26
    ? letter
    : getSectionLetter(Math.floor(index / 26) - 1) + letter;
}

export type CatalogCardView = {
  id: string;
  title: string;
  summary: string;
  href: string;
  /** The product's `sku`, set large as its part number. */
  partNumber?: string;
  /** The first photo, for the card. */
  image?: ProductImage;
  /** The first rows of the product's spec table. */
  specs: ProductSpec[];
  /** The letter of the product's catalogue section. */
  letter: string;
};

export type CategoryView = {
  id: string;
  /** "A", the section's thumb-index letter. */
  letter: string;
  title: string;
  summary: string;
  image?: { src?: string; alt: string };
  href: string;
  count: number;
  /** "12 parts" */
  countLabel: string;
};

type ProductEntry = CollectionEntry<typeof collectionIds.products>;

const cardSpecRows = 3;

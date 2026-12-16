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
} from "../../content/server";

/**
 * Products as their part cards show them. Each takes its drawing number from
 * its place in the whole catalogue (categories by `order`, then products by
 * `order`), so a part keeps its number whichever list it appears in.
 */
export async function getPartViews(
  products: ProductEntry[],
  locale: string,
): Promise<PartView[]> {
  const text = await getText(locale);
  const numbers = await getCatalogueNumbers(locale);
  return products.map((product) => {
    const id = destructureLocalizedId(product.id).id;
    const number = String(numbers.get(id) ?? 0).padStart(4, "0");
    return {
      id,
      title: product.data.title,
      summary: product.data.summary,
      href: getRelativeLocaleUrl(locale, getProductPath(product)),
      drawingNumber: fillWording(text.drawingNumber, { number }),
      image: product.data.images[0],
      leadSpec: product.data.specs[0],
      facts: [
        {
          label: text.products.detail.minimumOrder,
          value: product.data.minimumOrder,
        },
        { label: text.products.detail.leadTime, value: product.data.leadTime },
      ].filter((fact): fact is PartFact => Boolean(fact.value)),
    };
  });
}

/** A product category's listing, as the products sections show it. */
export async function getCategoryViews(
  locale: string,
): Promise<CategoryView[]> {
  const text = await getText(locale);
  return (await listProductCategories(locale)).map(({ entry, count }) => ({
    id: destructureLocalizedId(entry.id).id,
    title: entry.data.title,
    summary: entry.data.summary,
    image: entry.data.image,
    href: getRelativeLocaleUrl(
      locale,
      `/products/${destructureLocalizedId(entry.id).id}`,
    ),
    countLabel:
      count === 1
        ? text.products.countOne
        : fillWording(text.products.count, {
            count: count.toLocaleString(locale),
          }),
  }));
}

export type PartView = {
  id: string;
  title: string;
  summary: string;
  href: string;
  /** "Drawing 0007" */
  drawingNumber: string;
  /** The first photo, for the card. */
  image?: ProductImage;
  /** The first of `specs`, dimensioned under the card's photo. */
  leadSpec?: ProductSpec;
  /** Minimum order and lead time, each when set. */
  facts: PartFact[];
};

export type PartFact = { label: string; value: string };

export type CategoryView = {
  id: string;
  title: string;
  summary: string;
  image?: { src?: string; alt: string };
  href: string;
  /** "12 example parts" */
  countLabel: string;
};

type ProductEntry = CollectionEntry<typeof collectionIds.products>;

async function getCatalogueNumbers(
  locale: string,
): Promise<Map<string, number>> {
  const [categories, products] = await Promise.all([
    listProductCategories(locale),
    listProducts({}, locale),
  ]);
  const categoryOrder = categories.map(
    ({ entry }) => destructureLocalizedId(entry.id).id,
  );
  const catalogue = products.toSorted(
    (a, b) =>
      categoryOrder.indexOf(a.data.category) -
        categoryOrder.indexOf(b.data.category) || a.data.order - b.data.order,
  );
  return new Map(
    catalogue.map((product, index) => [
      destructureLocalizedId(product.id).id,
      index + 1,
    ]),
  );
}

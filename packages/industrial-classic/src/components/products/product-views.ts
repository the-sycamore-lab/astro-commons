import type { ProductImage } from "@sycamore-lab/astro-business-schemas/content";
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

/** Products as their tiles show them: first photo, name and model number. */
export function getProductCards(
  products: ProductEntry[],
  locale: string,
): ProductCardView[] {
  return products.map((product) => ({
    id: destructureLocalizedId(product.id).id,
    title: product.data.title,
    summary: product.data.summary,
    sku: product.data.sku,
    href: getRelativeLocaleUrl(locale, getProductPath(product)),
    image: product.data.images[0],
  }));
}

/** The product categories, as their cards show them. */
export async function getCategoryViews(
  locale: string,
): Promise<CategoryView[]> {
  const text = await getText(locale);
  return (await listProductCategories(locale)).map(({ entry, count }) => {
    const id = destructureLocalizedId(entry.id).id;
    return {
      id,
      title: entry.data.title,
      summary: entry.data.summary,
      image: entry.data.image,
      badge: entry.data.badge,
      href: getRelativeLocaleUrl(locale, `/products/${id}`),
      countLabel: getCountLabel(count),
    };
  });

  function getCountLabel(count: number): string | undefined {
    if (count === 0) return undefined;
    return count === 1
      ? text.products.countOne
      : fillWording(text.products.count, {
          count: count.toLocaleString(locale),
        });
  }
}

export type ProductCardView = {
  id: string;
  title: string;
  summary: string;
  /** The model number, set beside the name. */
  sku?: string;
  href: string;
  /** The first photo, for the tile. */
  image?: ProductImage;
};

export type CategoryView = {
  id: string;
  title: string;
  summary: string;
  image?: { src?: string; alt: string };
  /** A short word on the card, e.g. "Most popular". */
  badge?: string;
  href: string;
  /** "12 products"; unset while the category has no product. */
  countLabel?: string;
};

type ProductEntry = CollectionEntry<typeof collectionIds.products>;

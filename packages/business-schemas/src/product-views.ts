import type { ProductData } from "./product";

/**
 * Products to suggest beside `product`: the ids in its `related`, in order,
 * or, when it lists none, the other products of its category by `order`.
 * Never the product itself, never twice.
 */
export function pickRelatedProducts<T extends ProductEntry>(
  product: T,
  all: readonly T[],
  limit = 4,
): T[] {
  const candidates =
    product.data.related.length > 0
      ? product.data.related.map((id) => all.find((other) => other.id === id))
      : all
          .filter((other) => other.data.category === product.data.category)
          .toSorted((a, b) => a.data.order - b.data.order);
  const picked = new Set<T>();
  for (const candidate of candidates) {
    if (candidate && candidate.id !== product.id) picked.add(candidate);
  }
  return [...picked].slice(0, limit);
}

/** How many products each category holds. A category with none is absent. */
export function countProductsByCategory(
  products: readonly ProductEntry[],
): Map<string, number> {
  const counts = new Map<string, number>();
  for (const { data } of products) {
    counts.set(data.category, (counts.get(data.category) ?? 0) + 1);
  }
  return counts;
}

/** Throws when a product names a category that is not in `categoryIds`. */
export function assertProductCategories(
  products: readonly ProductEntry[],
  categoryIds: readonly string[],
): void {
  for (const { id, data } of products) {
    if (!categoryIds.includes(data.category)) {
      throw new Error(
        `Product "${id}" has unknown category "${data.category}". Known categories: ${categoryIds.join(", ")}.`,
      );
    }
  }
}

/** The enquiry page's path, with the product's title prefilled when given. */
export function getEnquiryHref(
  enquiryPath: string,
  productTitle?: string,
): string {
  return productTitle
    ? `${enquiryPath}?product=${encodeURIComponent(productTitle)}`
    : enquiryPath;
}

/** A product content entry, with its id free of the locale prefix. */
interface ProductEntry {
  id: string;
  data: ProductData;
}

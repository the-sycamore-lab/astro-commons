/**
 * The standard pages that exist only to list one collection. With nothing to
 * show for a locale, the navigation, footers and buttons leave the page's link
 * out, and the integration's middleware leaves the page out of the build (a
 * 404 on the dev server).
 */
import {
  defaultLocale,
  getLocalizedCollection,
  locales,
} from "@sycamore-lab/astro-i18n/server";

import { collectionIds } from "./collection-ids";

/**
 * Whether the page at `path` ("/faq", without base or locale) has something to
 * show in this locale. Always true for a page that isn't in the list above.
 */
export async function hasPageContent(
  path: string,
  locale: string = defaultLocale,
): Promise<boolean> {
  const collection = pageCollections[path];
  if (!collection) return true;
  return (await getLocalizedCollection(locale, collection)).length > 0;
}

/** A route pattern (`Astro.routePattern`) without its locale: "/es/faq" → "/faq". */
export function removeLocaleFromRoutePattern(routePattern: string): string {
  const [first, ...rest] = routePattern.split("/").filter(Boolean);
  const segments = locales.includes(first) ? rest : [first, ...rest];
  return `/${segments.join("/")}`;
}

const pageCollections: Record<string, PageCollectionId | undefined> = {
  "/products": collectionIds.products,
  "/customers": collectionIds.customers,
  "/works": collectionIds.works,
  "/faq": collectionIds.faqs,
};

type PageCollectionId =
  | typeof collectionIds.products
  | typeof collectionIds.customers
  | typeof collectionIds.works
  | typeof collectionIds.faqs;

/**
 * The standard pages that exist only to list a collection. With no entry in
 * that collection for a locale, the page has nothing to show: the navigation
 * and footers leave its link out, and the integration's middleware leaves the
 * page out of the build (a 404 on the dev server).
 */
import {
  defaultLocale,
  getLocalizedCollection,
  locales,
} from "@sycamore-lab/astro-i18n/server";

import { collectionIds } from "./collection-ids";

/**
 * Whether the page at `path` ("/faq", without base or locale) has something to
 * show in this locale. Always true for a page that lists no collection.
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
  "/services": collectionIds.services,
  "/works": collectionIds.works,
  "/blog": collectionIds.posts,
  "/specials": collectionIds.specials,
  "/service-areas": collectionIds.areas,
  "/reviews": collectionIds.reviews,
  "/faq": collectionIds.faqs,
};

type PageCollectionId =
  | typeof collectionIds.services
  | typeof collectionIds.works
  | typeof collectionIds.posts
  | typeof collectionIds.specials
  | typeof collectionIds.areas
  | typeof collectionIds.reviews
  | typeof collectionIds.faqs;

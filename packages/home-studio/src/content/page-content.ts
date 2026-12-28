/**
 * The standard pages that exist only to show one thing: a collection, or for
 * /book the way to arrange a call. With nothing to show for a locale, the
 * navigation, footers and buttons leave the page's link out, and the
 * integration's middleware leaves the page out of the build (a 404 on the dev
 * server).
 */
import {
  defaultLocale,
  getLocalizedCollection,
  getLocalizedEntry,
  locales,
} from "@sycamore-lab/astro-i18n/server";

import { collectionIds } from "./collection-ids";
import { singletonEntryIds } from "./singleton-entry-ids";

/**
 * Whether the page at `path` ("/faq", without base or locale) has something to
 * show in this locale. Always true for a page that isn't in the list above.
 */
export async function hasPageContent(
  path: string,
  locale: string = defaultLocale,
): Promise<boolean> {
  if (path === bookPath) return canBookCall(locale);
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

const bookPath = "/book";

const pageCollections: Record<string, PageCollectionId | undefined> = {
  "/services": collectionIds.services,
  "/works": collectionIds.works,
  "/use-cases": collectionIds.useCases,
  "/guides": collectionIds.guides,
  "/blog": collectionIds.posts,
  "/faq": collectionIds.faqs,
};

type PageCollectionId =
  | typeof collectionIds.services
  | typeof collectionIds.works
  | typeof collectionIds.useCases
  | typeof collectionIds.guides
  | typeof collectionIds.posts
  | typeof collectionIds.faqs;

/**
 * /book shows the scheduler (`booking.embed` or `booking.url` in company.yaml)
 * or, without one, asks visitors to email a few times, which needs
 * `contact.email`.
 */
async function canBookCall(locale: string): Promise<boolean> {
  const {
    data: { booking, contact },
  } = await getLocalizedEntry(
    locale,
    collectionIds.company,
    singletonEntryIds.company,
  );
  return Boolean(booking.embed || booking.url || contact.email);
}

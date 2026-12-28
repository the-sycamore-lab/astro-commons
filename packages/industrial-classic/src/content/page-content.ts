// An import can't load a file of ambient declarations.
// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="../virtual-config.d.ts" />
/**
 * The standard pages that exist only to list one collection, and the enquiry
 * page, which needs somewhere to send an enquiry. With nothing to show for a
 * locale, the navigation, footers and buttons leave the page's link out, and
 * the integration's middleware leaves the page out of the build (a 404 on the
 * dev server).
 */
import { listContactLinks } from "@sycamore-lab/astro-business-schemas/server";
import {
  defaultLocale,
  getLocalizedCollection,
  getLocalizedEntry,
  locales,
} from "@sycamore-lab/astro-i18n/server";
import { getFormAction } from "@sycamore-lab/astro-web3-forms/server";
import { pagePaths } from "virtual:sycamore-industrial-classic/config";

import type { PageId } from "../page-paths";
import { defaultPagePaths } from "../page-paths";
import { collectionIds } from "./collection-ids";
import { singletonEntryIds } from "./singleton-entry-ids";

/**
 * A standard page's path without base or locale: "/customers", or the one the
 * site gave in industrialClassic({ paths }). Build every link to those pages
 * from it.
 */
export function getPagePath(page: PageId): string {
  return pagePaths[page];
}

/**
 * Whether the page at `path` ("/faq", without base or locale) has something to
 * show in this locale. Always true for a page that isn't in the list above.
 * A page the site moved answers to both its own path and the default one.
 * The enquiry page has content when its form has somewhere to send (a
 * Web3Forms key, enquiry.email or contact.email) or the company sets any other channel.
 */
export async function hasPageContent(
  path: string,
  locale: string = defaultLocale,
): Promise<boolean> {
  const defaultPath = getDefaultPagePath(path);
  if (defaultPath === defaultPagePaths.enquiry)
    return hasEnquiryChannel(locale);
  const collection = pageCollections[defaultPath];
  if (!collection) return true;
  return (await getLocalizedCollection(locale, collection)).length > 0;
}

/** A route pattern (`Astro.routePattern`) without its locale: "/es/faq" → "/faq". */
export function removeLocaleFromRoutePattern(routePattern: string): string {
  const [first, ...rest] = routePattern.split("/").filter(Boolean);
  const segments = locales.includes(first) ? rest : [first, ...rest];
  return `/${segments.join("/")}`;
}

/** The default path of the standard page a site keeps at `path`, else `path`. */
function getDefaultPagePath(path: string): string {
  const page = pageIds.find((id) => pagePaths[id] === path);
  return page ? defaultPagePaths[page] : path;
}

const pageIds = Object.keys(defaultPagePaths) as PageId[];

async function hasEnquiryChannel(locale: string): Promise<boolean> {
  const {
    data: { contact, enquiry },
  } = await getLocalizedEntry(
    locale,
    collectionIds.company,
    singletonEntryIds.company,
  );
  return (
    Boolean(getFormAction(enquiry.email ?? contact.email)) ||
    listContactLinks(contact).length > 0
  );
}

const pageCollections: Record<string, PageCollectionId | undefined> = {
  "/products": collectionIds.products,
  "/blog": collectionIds.posts,
  [defaultPagePaths.customers]: collectionIds.customers,
  [defaultPagePaths.faq]: collectionIds.faqs,
};

type PageCollectionId =
  | typeof collectionIds.products
  | typeof collectionIds.posts
  | typeof collectionIds.customers
  | typeof collectionIds.faqs;

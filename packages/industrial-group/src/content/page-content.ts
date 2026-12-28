/**
 * The standard pages that exist only to list one collection (industries and
 * locations among them), the quality
 * page (certificates and test methods), the downloads page (every product's
 * files and the company's own), and the enquiry page, which needs somewhere
 * to send an enquiry. With nothing to show for a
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

import { collectionIds } from "./collection-ids";
import { singletonEntryIds } from "./singleton-entry-ids";

/**
 * Whether the page at `path` ("/faq", without base or locale) has something to
 * show in this locale. Always true for a page that isn't in the list above.
 * The enquiry page has content when its form has somewhere to send (a
 * Web3Forms key or contact.email) or the company sets any other channel; the
 * quality page when company.yaml lists certificates or inspection methods;
 * the downloads page when a product or company.yaml lists a download.
 */
export async function hasPageContent(
  path: string,
  locale: string = defaultLocale,
): Promise<boolean> {
  if (path === "/enquiry") return hasEnquiryChannel(locale);
  if (path === "/quality") return hasQualityContent(locale);
  if (path === "/downloads") return hasDownloads(locale);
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

/**
 * Whether the contact page has someone to reach: a sales contact in
 * company.yaml, a form destination or any contact channel. "Contact sales"
 * buttons render only then.
 */
export async function hasSalesChannel(
  locale: string = defaultLocale,
): Promise<boolean> {
  const {
    data: { salesContacts },
  } = await getLocalizedEntry(
    locale,
    collectionIds.company,
    singletonEntryIds.company,
  );
  return salesContacts.length > 0 || (await hasEnquiryChannel(locale));
}

async function hasEnquiryChannel(locale: string): Promise<boolean> {
  const {
    data: { contact },
  } = await getLocalizedEntry(
    locale,
    collectionIds.company,
    singletonEntryIds.company,
  );
  return (
    Boolean(getFormAction(contact.email)) ||
    listContactLinks(contact).length > 0
  );
}

async function hasQualityContent(locale: string): Promise<boolean> {
  const {
    data: { certificates, inspection },
  } = await getLocalizedEntry(
    locale,
    collectionIds.company,
    singletonEntryIds.company,
  );
  return certificates.length > 0 || inspection.length > 0;
}

async function hasDownloads(locale: string): Promise<boolean> {
  const [
    {
      data: { downloads },
    },
    products,
  ] = await Promise.all([
    getLocalizedEntry(locale, collectionIds.company, singletonEntryIds.company),
    getLocalizedCollection(locale, collectionIds.products),
  ]);
  return (
    downloads.length > 0 ||
    products.some((product) => product.data.downloads.length > 0)
  );
}

const pageCollections: Record<string, PageCollectionId | undefined> = {
  "/products": collectionIds.products,
  "/customers": collectionIds.customers,
  "/distributors": collectionIds.distributors,
  "/industries": collectionIds.industries,
  "/locations": collectionIds.locations,
  "/works": collectionIds.works,
  "/blog": collectionIds.posts,
  "/faq": collectionIds.faqs,
};

type PageCollectionId =
  | typeof collectionIds.products
  | typeof collectionIds.customers
  | typeof collectionIds.distributors
  | typeof collectionIds.industries
  | typeof collectionIds.locations
  | typeof collectionIds.works
  | typeof collectionIds.posts
  | typeof collectionIds.faqs;

import {
  defaultLocale,
  getLocalizedCollection,
} from "@sycamore-lab/astro-i18n/server";
import { getRelativeLocaleUrl } from "astro:i18n";

import { collectionIds, getText } from "../../content/server";

/**
 * Main navigation: the standard pages. A page that only lists a collection
 * (works, specials, reviews) is linked once the collection has entries.
 */
export async function getNav(
  locale: string = defaultLocale,
): Promise<NavItem[]> {
  const text = await getText(locale);
  const pages = await Promise.all(
    standardPages.map(async (page) => ({
      ...page,
      hasContent:
        !page.lists ||
        (await getLocalizedCollection(locale, page.lists)).length > 0,
    })),
  );
  return pages
    .filter((page) => page.hasContent)
    .map((page) => ({
      label: text.nav.links[page.label],
      href: getRelativeLocaleUrl(locale, page.path),
      path: page.path,
    }));
}

export type NavItem = {
  label: string;
  /** Link in the page's locale */
  href: string;
  /** The page's path in the default locale, e.g. "/services" */
  path: string;
};

const standardPages: {
  label: keyof Awaited<ReturnType<typeof getText>>["nav"]["links"];
  path: string;
  /** The collection the page lists, when it has nothing else to show. */
  lists?:
    | typeof collectionIds.works
    | typeof collectionIds.specials
    | typeof collectionIds.reviews;
}[] = [
  { label: "services", path: "/services" },
  { label: "works", path: "/works", lists: collectionIds.works },
  { label: "specials", path: "/specials", lists: collectionIds.specials },
  { label: "serviceAreas", path: "/service-areas" },
  { label: "reviews", path: "/reviews", lists: collectionIds.reviews },
  { label: "about", path: "/about" },
  { label: "faq", path: "/faq" },
  { label: "contact", path: "/contact" },
];

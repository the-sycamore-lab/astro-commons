import { defaultLocale } from "@sycamore-lab/astro-i18n/server";
import { getRelativeLocaleUrl } from "astro:i18n";

import { getText, hasPageContent } from "../../content/server";

/**
 * Navigation: the standard pages. `primaryOnly` keeps the few a one-person
 * site leads with (services, about, reviews, contact), for the header. A page
 * that only lists a collection (services, works, blog, reviews, service areas,
 * specials, FAQ) is linked once the collection has entries.
 */
export async function getNav(
  locale: string = defaultLocale,
  { primaryOnly = false }: { primaryOnly?: boolean } = {},
): Promise<NavItem[]> {
  const text = await getText(locale);
  const pages = await Promise.all(
    standardPages
      .filter((page) => !primaryOnly || page.primary)
      .map(async (page) => ({
        ...page,
        hasContent: await hasPageContent(page.path, locale),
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
  primary: boolean;
}[] = [
  { label: "services", path: "/services", primary: true },
  { label: "works", path: "/works", primary: false },
  { label: "blog", path: "/blog", primary: false },
  { label: "about", path: "/about", primary: true },
  { label: "reviews", path: "/reviews", primary: true },
  { label: "serviceAreas", path: "/service-areas", primary: false },
  { label: "specials", path: "/specials", primary: false },
  { label: "faq", path: "/faq", primary: false },
  { label: "contact", path: "/contact", primary: true },
];

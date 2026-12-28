import { defaultLocale } from "@sycamore-lab/astro-i18n/server";
import { getRelativeLocaleUrl } from "astro:i18n";

import { getText, hasPageContent } from "../../content/server";

/**
 * Main navigation: the standard pages. A page that only lists a collection
 * (services, works, specials, service areas, reviews, blog, FAQ) is linked
 * once the collection has entries. `headerOnly` leaves out the blog, which the
 * desktop header has no room for: the mobile menu and the footer link it.
 */
export async function getNav(
  locale: string = defaultLocale,
  { headerOnly = false }: { headerOnly?: boolean } = {},
): Promise<NavItem[]> {
  const text = await getText(locale);
  const pages = await Promise.all(
    standardPages
      .filter((page) => !headerOnly || page.path !== "/blog")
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
}[] = [
  { label: "services", path: "/services" },
  { label: "works", path: "/works" },
  { label: "specials", path: "/specials" },
  { label: "serviceAreas", path: "/service-areas" },
  { label: "reviews", path: "/reviews" },
  { label: "blog", path: "/blog" },
  { label: "about", path: "/about" },
  { label: "faq", path: "/faq" },
  { label: "contact", path: "/contact" },
];

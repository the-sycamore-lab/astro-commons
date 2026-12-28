import { defaultLocale } from "@sycamore-lab/astro-i18n/server";
import { getRelativeLocaleUrl } from "astro:i18n";

import { getPagePath, getText, hasPageContent } from "../../content/server";

/**
 * Navigation: the standard pages, home first. A page that only lists a
 * collection (products, blog, partners, FAQ) is linked once the collection has
 * entries. `primaryOnly` keeps the ones the header shows (home, products,
 * blog, about, partners, contact); the header's quote button leads to the enquiry
 * page.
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
  /** The page's path in the default locale, e.g. "/products" */
  path: string;
};

const standardPages: {
  label: keyof Awaited<ReturnType<typeof getText>>["nav"]["links"];
  path: string;
  primary: boolean;
}[] = [
  { label: "home", path: "/", primary: true },
  { label: "products", path: "/products", primary: true },
  { label: "blog", path: "/blog", primary: true },
  { label: "about", path: getPagePath("about"), primary: true },
  { label: "customers", path: getPagePath("customers"), primary: true },
  { label: "faq", path: getPagePath("faq"), primary: false },
  { label: "contact", path: getPagePath("contact"), primary: true },
  { label: "enquiry", path: getPagePath("enquiry"), primary: false },
];

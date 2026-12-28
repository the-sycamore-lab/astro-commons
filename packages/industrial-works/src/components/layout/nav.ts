import { defaultLocale } from "@sycamore-lab/astro-i18n/server";
import { getRelativeLocaleUrl } from "astro:i18n";

import { getText, hasPageContent } from "../../content/server";

/**
 * Navigation: the standard pages. A page that only lists a collection
 * (capabilities, products, customers, works, blog, FAQ) is linked once the
 * collection has entries, the quality page once there are certificates or
 * inspection methods. `primaryOnly` keeps the ones the header shows
 * (capabilities, parts, quality, projects, about, contact); the header's quote
 * button leads to the enquiry page.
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
  { label: "capabilities", path: "/capabilities", primary: true },
  { label: "products", path: "/products", primary: true },
  { label: "quality", path: "/quality", primary: true },
  { label: "works", path: "/works", primary: true },
  { label: "customers", path: "/customers", primary: false },
  { label: "blog", path: "/blog", primary: false },
  { label: "about", path: "/about", primary: true },
  { label: "faq", path: "/faq", primary: false },
  { label: "contact", path: "/contact", primary: true },
  { label: "enquiry", path: "/enquiry", primary: false },
];

import { defaultLocale } from "@sycamore-lab/astro-i18n/server";
import { getRelativeLocaleUrl } from "astro:i18n";

import { getText, hasPageContent } from "../../content/server";

/**
 * Navigation: the standard pages. A page that only lists a collection
 * (services, works, use cases, guides, blog, FAQ) is linked once the collection
 * has entries, and /book once there is a way to arrange a call.
 * `primaryOnly` keeps the ones the header shows (services, works, use cases,
 * guides, about, contact); /book has its own button.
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
  { label: "works", path: "/works", primary: true },
  { label: "useCases", path: "/use-cases", primary: true },
  { label: "guides", path: "/guides", primary: true },
  { label: "blog", path: "/blog", primary: false },
  { label: "about", path: "/about", primary: true },
  { label: "faq", path: "/faq", primary: false },
  { label: "contact", path: "/contact", primary: true },
  { label: "book", path: "/book", primary: false },
];

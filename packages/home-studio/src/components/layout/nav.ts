import { defaultLocale } from "@sycamore-lab/astro-i18n/server";
import { getRelativeLocaleUrl } from "astro:i18n";

import { getText, listWorks } from "../../content/server";

/**
 * Navigation: the standard pages, the works page only once there are works.
 * `primaryOnly` keeps the ones the header shows (services, works, use cases,
 * guides, about, contact); /book has its own button.
 */
export async function getNav(
  locale: string = defaultLocale,
  { primaryOnly = false }: { primaryOnly?: boolean } = {},
): Promise<NavItem[]> {
  const text = await getText(locale);
  const hasWorks = (await listWorks({ limit: 1 }, locale)).length > 0;
  const pages = standardPages.filter(
    (page) =>
      (!primaryOnly || page.primary) && (hasWorks || page.label !== "works"),
  );
  return pages.map((page) => ({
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
  { label: "about", path: "/about", primary: true },
  { label: "faq", path: "/faq", primary: false },
  { label: "contact", path: "/contact", primary: true },
  { label: "book", path: "/book", primary: false },
];

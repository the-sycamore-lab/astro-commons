import { defaultLocale } from "@sycamore-lab/astro-i18n/server";
import { getRelativeLocaleUrl } from "astro:i18n";

import { getText, listWorks } from "../../content/server";

/**
 * Navigation: the standard pages. `primaryOnly` keeps the few a one-person
 * site leads with (services, about, reviews, contact), for the header. The
 * works page only once there are works.
 */
export async function getNav(
  locale: string = defaultLocale,
  { primaryOnly = false }: { primaryOnly?: boolean } = {},
): Promise<NavItem[]> {
  const text = await getText(locale);
  const hasWorks = (await listWorks({ limit: 1 }, locale)).length > 0;
  const pages = standardPages
    .filter((page) => !primaryOnly || page.primary)
    .filter((page) => hasWorks || page.label !== "works");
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
  { label: "works", path: "/works", primary: false },
  { label: "about", path: "/about", primary: true },
  { label: "reviews", path: "/reviews", primary: true },
  { label: "serviceAreas", path: "/service-areas", primary: false },
  { label: "specials", path: "/specials", primary: false },
  { label: "faq", path: "/faq", primary: false },
  { label: "contact", path: "/contact", primary: true },
];

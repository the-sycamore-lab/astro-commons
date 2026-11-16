import { defaultLocale } from "@sycamore/i18n/server";
import { getRelativeLocaleUrl } from "astro:i18n";

import { getWording } from "../../content/server";

/** Main navigation: the standard pages. */
export async function getNav(
  locale: string = defaultLocale,
): Promise<NavItem[]> {
  const wording = await getWording(locale);
  return standardPages.map((page) => ({
    label: wording.nav.links[page.label],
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
  label: keyof Awaited<ReturnType<typeof getWording>>["nav"]["links"];
  path: string;
}[] = [
  { label: "services", path: "/services" },
  { label: "specials", path: "/specials" },
  { label: "serviceAreas", path: "/service-areas" },
  { label: "reviews", path: "/reviews" },
  { label: "about", path: "/about" },
  { label: "faq", path: "/faq" },
  { label: "contact", path: "/contact" },
];

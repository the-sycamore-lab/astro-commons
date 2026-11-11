import { defaultLocale } from "@sycamore/i18n/server";
import { getRelativeLocaleUrl } from "astro:i18n";

import type { Ui } from "../../content/content";
import { getUi } from "../../content/server";

/** Main navigation: the standard pages. */
export async function getNav(
  locale: string = defaultLocale,
): Promise<NavItem[]> {
  const ui = await getUi(locale);
  return standardPages.map((page) => ({
    label: ui[page.label],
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
  label: Extract<keyof Ui, `nav${string}`>;
  path: string;
}[] = [
  { label: "navServices", path: "/services" },
  { label: "navSpecials", path: "/specials" },
  { label: "navServiceAreas", path: "/service-areas" },
  { label: "navReviews", path: "/reviews" },
  { label: "navAbout", path: "/about" },
  { label: "navFaq", path: "/faq" },
  { label: "navContact", path: "/contact" },
];

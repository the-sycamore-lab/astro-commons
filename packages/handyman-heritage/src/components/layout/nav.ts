import { defaultLocale } from "@sycamore-lab/astro-i18n/server";
import { getRelativeLocaleUrl } from "astro:i18n";

import { getText, listWorks } from "../../content/server";

/** Main navigation: the standard pages. The works page only once there are works. */
export async function getNav(
  locale: string = defaultLocale,
): Promise<NavItem[]> {
  const text = await getText(locale);
  const hasWorks = (await listWorks({ limit: 1 }, locale)).length > 0;
  return standardPages
    .filter((page) => hasWorks || page.label !== "works")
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
  { label: "about", path: "/about" },
  { label: "faq", path: "/faq" },
  { label: "contact", path: "/contact" },
];

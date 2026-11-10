/**
 * The collections in ./collections.ts with what the library adds to them: company
 * facts, wording packs, sorting. For anything else, use astro:content directly.
 *
 * Every getter takes the page's locale and returns that locale's entries, or
 * the default locale's without one. Entry ids keep their locale: use
 * `destructureLocalizedId` for the id in a URL.
 */
import {
  defaultLocale,
  getLocalizedCollection,
  getLocalizedEntry,
} from "@sycamore/i18n/server";
import type { CollectionEntry } from "astro:content";
import { getRelativeLocaleUrl } from "astro:i18n";
import pupa from "pupa";

import { getPack } from "./packs";
import type { Company, Copy, Ui } from "./schemas";

/** Trade wording: the locale's copy.yaml over the library's pack for that locale. */
export async function getCopy(
  locale: string = defaultLocale,
): Promise<Required<Copy>> {
  const overrides = (await getLocalizedEntry(locale, "copy", "copy"))?.data;
  return { ...getPack(locale).copy, ...overrides };
}

/** Interface wording: the locale's ui.yaml over the library's pack for that locale. */
export async function getUi(
  locale: string = defaultLocale,
): Promise<Required<Ui>> {
  const overrides = (await getLocalizedEntry(locale, "ui", "ui"))?.data;
  return { ...getPack(locale).ui, ...overrides };
}

export async function getCompanyYearsInBusiness(
  locale: string = defaultLocale,
): Promise<number | undefined> {
  const company = (await getLocalizedEntry(locale, "company", "company"))?.data;
  return company?.founded
    ? new Date().getFullYear() - company.founded
    : undefined;
}

export async function getCompanyAddressLines(
  locale: string = defaultLocale,
): Promise<string[]> {
  const company = (await getLocalizedEntry(locale, "company", "company"))?.data;
  const address = company.contact.address ?? {};
  return [
    address.street,
    [
      address.city,
      [address.region, address.postalCode].filter(Boolean).join(" "),
    ]
      .filter(Boolean)
      .join(", "),
  ].filter(Boolean) as string[];
}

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

const standardPages: { label: keyof Ui; path: string }[] = [
  { label: "navServices", path: "/services" },
  { label: "navSpecials", path: "/specials" },
  { label: "navServiceAreas", path: "/service-areas" },
  { label: "navReviews", path: "/reviews" },
  { label: "navAbout", path: "/about" },
  { label: "navFaq", path: "/faq" },
  { label: "navContact", path: "/contact" },
];

/** Fills `{city}` and `{name}` in a copy string from company.yaml. */
export function fill(template: string, company: Company): string {
  return pupa(template, {
    city: company.contact.address?.city ?? "",
    name: company.name,
  });
}

export async function listServices(
  { featuredOnly = false, limit }: ServicesQuery = {},
  locale: string = defaultLocale,
): Promise<CollectionEntry<"services">[]> {
  let list = (await getLocalizedCollection(locale, "services")).sort(
    (a, b) => a.data.order - b.data.order,
  );
  if (featuredOnly) list = list.filter((service) => service.data.featured);
  return limit ? list.slice(0, limit) : list;
}

export type ServicesQuery = {
  featuredOnly?: boolean;
  limit?: number;
};

export async function listReviews(
  { limit, featuredOnly = false }: ReviewsQuery = {},
  locale: string = defaultLocale,
): Promise<CollectionEntry<"reviews">[]> {
  let list = (await getLocalizedCollection(locale, "reviews")).sort(
    (a, b) => +b.data.date - +a.data.date,
  );
  if (featuredOnly) list = list.filter((review) => review.data.featured);
  return limit ? list.slice(0, limit) : list;
}

export type ReviewsQuery = {
  limit?: number;
  featuredOnly?: boolean;
};

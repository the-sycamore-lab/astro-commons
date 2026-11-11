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

import type { LocalePack, PackContent } from "./packs";
import { getPack } from "./packs";

/** Trade wording: the locale's copy.yaml over the library's pack for that locale. */
export async function getCopy(
  locale: string = defaultLocale,
): Promise<LocalePack["copy"]> {
  const pack = getPack(locale, await getPackContent(locale));
  const overrides = (await getLocalizedEntry(locale, "copy", "copy"))?.data;
  return { ...pack.copy, ...overrides };
}

/** Interface wording: the locale's ui.yaml over the library's pack for that locale. */
export async function getUi(
  locale: string = defaultLocale,
): Promise<LocalePack["ui"]> {
  const pack = getPack(locale, await getPackContent(locale));
  const overrides = (await getLocalizedEntry(locale, "ui", "ui"))?.data;
  return { ...pack.ui, ...overrides };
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

async function getPackContent(locale: string): Promise<PackContent> {
  const { data: company } = await getLocalizedEntry(
    locale,
    "company",
    "company",
  );
  const years = await getCompanyYearsInBusiness(locale);
  const { rating, reviewCount, reviewSource, technicians } =
    company.stats ?? {};
  return {
    name: company.name,
    city: company.contact.address?.city,
    phone: company.contact.phone,
    years: years?.toString(),
    founded: company.founded?.toString(),
    technicians: technicians?.toString(),
    rating: rating?.toLocaleString(locale),
    reviewCount: reviewCount?.toLocaleString(locale),
    reviewSource,
    affiliations: company.affiliations?.join(", "),
    membershipName: company.membership?.name,
  };
}

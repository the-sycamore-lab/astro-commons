/**
 * The collections in ./collections.ts with what the library adds to them: company
 * facts, wording packs, sorting. For anything else, use astro:content directly.
 *
 * Every getter takes the page's locale and returns that locale's entries, or
 * the default locale's without one. Entry ids keep their locale: use
 * `detachLocale` for the id in a URL.
 */
import {
  attachLocale,
  defaultLocale,
  detachLocale,
  localeParam,
  locales,
} from "@sycamore/i18n";
import type { CollectionEntry } from "astro:content";
import { getCollection, getEntry } from "astro:content";
import { getRelativeLocaleUrl } from "astro:i18n";

import { format } from "./format";
import { getPack } from "./packs";
import type { Company, Copy, Ui } from "./schemas";

export async function getCompany(
  locale: string = defaultLocale,
): Promise<CompanyInfo> {
  const company = (await getEntry("company", attachLocale("company", locale)))
    ?.data;
  if (!company) {
    throw new Error(
      `Missing src/content/${locale}/company.yaml. Copy it from packages/handyman-demo/src/content/en/company.yaml.`,
    );
  }
  const address = company.contact.address ?? {};
  const addressLines = [
    address.street,
    [
      address.city,
      [address.region, address.postalCode].filter(Boolean).join(" "),
    ]
      .filter(Boolean)
      .join(", "),
  ].filter(Boolean) as string[];
  const yearsInBusiness = company.founded
    ? new Date().getFullYear() - company.founded
    : undefined;
  return { ...company, yearsInBusiness, addressLines };
}

/** Trade wording: the locale's copy.yaml over the library's pack for that locale. */
export async function getCopy(
  locale: string = defaultLocale,
): Promise<Required<Copy>> {
  const overrides = (await getEntry("copy", attachLocale("copy", locale)))
    ?.data;
  return { ...getPack(locale).copy, ...overrides };
}

/** Interface wording: the locale's ui.yaml over the library's pack for that locale. */
export async function getUi(
  locale: string = defaultLocale,
): Promise<Required<Ui>> {
  const overrides = (await getEntry("ui", attachLocale("ui", locale)))?.data;
  return { ...getPack(locale).ui, ...overrides };
}

/** Display order of service categories, from src/content/services/categories.yaml. */
export async function getServiceCategoryOrder(
  locale: string = defaultLocale,
): Promise<string[]> {
  const categories = await getEntry(
    "serviceCategories",
    attachLocale("serviceCategories", locale),
  );
  return categories?.data.order ?? [];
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

/** Fills `{city}` and `{name}` in a copy string from company.yaml. */
export function fill(template: string, company: Company): string {
  return format(template, {
    city: company.contact.address?.city ?? "",
    name: company.name,
  });
}

export async function loadServices(
  { featuredOnly = false, limit }: ServicesProps = {},
  locale: string = defaultLocale,
): Promise<Service[]> {
  let list = (
    await getCollection("services", (entry) =>
      entry.id.startsWith(attachLocale("", locale)),
    )
  ).sort((a, b) => a.data.order - b.data.order);
  if (featuredOnly) list = list.filter((service) => service.data.featured);
  return limit ? list.slice(0, limit) : list;
}

export async function loadReviews(
  { limit, featuredOnly = false }: ReviewsProps = {},
  locale: string = defaultLocale,
): Promise<Review[]> {
  let list = (
    await getCollection("reviews", (entry) =>
      entry.id.startsWith(attachLocale("", locale)),
    )
  ).sort((a, b) => +b.data.date - +a.data.date);
  if (featuredOnly) list = list.filter((review) => review.data.featured);
  return limit ? list.slice(0, limit) : list;
}

/** `getStaticPaths` for src/pages/[...locale]/services/[slug].astro: every service in every locale. */
export async function getServicePaths(): Promise<
  EntryPath<{ service: Service }>[]
> {
  return entryPaths(
    (locale) =>
      getCollection("services", (entry) =>
        entry.id.startsWith(attachLocale("", locale)),
      ),
    (service) => ({ service }),
  );
}

/** `getStaticPaths` for src/pages/[...locale]/service-areas/[slug].astro. */
export async function getAreaPaths(): Promise<EntryPath<{ area: Area }>[]> {
  return entryPaths(
    (locale) =>
      getCollection("areas", (entry) =>
        entry.id.startsWith(attachLocale("", locale)),
      ),
    (area) => ({ area }),
  );
}

export interface EntryPath<TProps> {
  params: { locale: string | undefined; slug: string };
  props: TProps;
}

export type Service = CollectionEntry<"services">;
export type Area = CollectionEntry<"areas">;
export type Review = CollectionEntry<"reviews">;
export type Page = CollectionEntry<"pages">;

export type CompanyInfo = Company & {
  /** Years since `founded`, if set. */
  yearsInBusiness?: number;
  /** Postal address as display lines, skipping missing parts: ['2180 Harmon Ave', 'Columbus, OH 43223']. */
  addressLines: string[];
};

export interface NavItem {
  label: string;
  /** Link in the page's locale */
  href: string;
  /** The page's path in the default locale, e.g. "/services" */
  path: string;
}

/** Shared props for every Services* variant so they are drop-in swappable. */
export interface ServicesProps {
  title?: string;
  intro?: string;
  /** Only show services marked `featured: true` */
  featuredOnly?: boolean;
  limit?: number;
}

/** Shared props for every Reviews* variant so they are drop-in swappable. */
export interface ReviewsProps {
  title?: string;
  limit?: number;
  featuredOnly?: boolean;
}

const standardPages: { label: keyof Ui; path: string }[] = [
  { label: "navServices", path: "/services" },
  { label: "navSpecials", path: "/specials" },
  { label: "navServiceAreas", path: "/service-areas" },
  { label: "navReviews", path: "/reviews" },
  { label: "navAbout", path: "/about" },
  { label: "navFaq", path: "/faq" },
  { label: "navContact", path: "/contact" },
];

async function entryPaths<TEntry extends { id: string }, TProps>(
  load: (locale: string) => Promise<TEntry[]>,
  toProps: (entry: TEntry) => TProps,
): Promise<EntryPath<TProps>[]> {
  const perLocale = await Promise.all(
    locales.map(async (locale) =>
      (await load(locale)).map((entry) => ({
        params: { locale: localeParam(locale), slug: detachLocale(entry.id) },
        props: toProps(entry),
      })),
    ),
  );
  return perLocale.flat();
}

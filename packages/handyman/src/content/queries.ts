/**
 * Typed access to the collections in ./collections.ts. Library code reads data
 * only through these, so it doesn't depend on the types Astro generates for
 * each client project.
 *
 * Every getter takes the page's locale (`Astro.currentLocale`) and returns
 * that locale's entries, with plain ids. Without one it reads the default
 * locale. A locale only has the entries in its own files.
 */
import {
  attachLocale,
  defaultLocale,
  detachLocale,
  localeParam,
  locales,
} from "@sycamore/i18n";
import { getCollection, getEntry } from "astro:content";
import { getRelativeLocaleUrl } from "astro:i18n";

import { format } from "./format";
import { getPack } from "./packs";
import type {
  AreaData,
  Company,
  Copy,
  FaqData,
  PageData,
  ReviewData,
  ServiceCategories,
  ServiceData,
  SpecialData,
  TeamData,
  Ui,
} from "./schemas";

export async function getEntries<K extends keyof CollectionData>(
  name: K,
  locale: string = defaultLocale,
): Promise<Entry<CollectionData[K]>[]> {
  const load = getCollection as unknown as (
    name: K,
  ) => Promise<Entry<CollectionData[K]>[]>;
  const prefix = attachLocale("", locale);
  return (await load(name))
    .filter((entry) => entry.id.startsWith(prefix))
    .map((entry) => ({ ...entry, id: detachLocale(entry.id) }));
}

export async function getCompany(
  locale: string = defaultLocale,
): Promise<CompanyInfo> {
  const company = await getSingleton<Company>("company", locale);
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
  const overrides = await getSingleton<Copy>("copy", locale);
  return { ...getPack(locale).copy, ...overrides };
}

/** Interface wording: the locale's ui.yaml over the library's pack for that locale. */
export async function getUi(
  locale: string = defaultLocale,
): Promise<Required<Ui>> {
  const overrides = await getSingleton<Ui>("ui", locale);
  return { ...getPack(locale).ui, ...overrides };
}

/** Display order of service categories, from src/content/services/categories.yaml. */
export async function getServiceCategoryOrder(
  locale?: string,
): Promise<string[]> {
  const categories = await getSingleton<ServiceCategories>(
    "serviceCategories",
    locale,
  );
  return categories?.order ?? [];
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
  locale?: string,
): Promise<Service[]> {
  let list = (await getEntries("services", locale)).sort(
    (a, b) => a.data.order - b.data.order,
  );
  if (featuredOnly) list = list.filter((service) => service.data.featured);
  return limit ? list.slice(0, limit) : list;
}

export async function loadReviews(
  { limit, featuredOnly = false }: ReviewsProps = {},
  locale?: string,
): Promise<Review[]> {
  let list = (await getEntries("reviews", locale)).sort(
    (a, b) => +b.data.date - +a.data.date,
  );
  if (featuredOnly) list = list.filter((review) => review.data.featured);
  return limit ? list.slice(0, limit) : list;
}

/** `getStaticPaths` for src/pages/[...locale]/services/[slug].astro: every service in every locale. */
export async function getServicePaths(): Promise<
  EntryPath<{ service: Service }>[]
> {
  return entryPaths("services", (service) => ({ service }));
}

/** `getStaticPaths` for src/pages/[...locale]/service-areas/[slug].astro. */
export async function getAreaPaths(): Promise<EntryPath<{ area: Area }>[]> {
  return entryPaths("areas", (area) => ({ area }));
}

export interface Entry<T> {
  id: string;
  collection: string;
  data: T;
  body?: string;
  filePath?: string;
  rendered?: { html: string; metadata?: Record<string, unknown> };
}

export interface EntryPath<TProps> {
  params: { locale: string | undefined; slug: string };
  props: TProps;
}

export type Service = Entry<ServiceData>;
export type Area = Entry<AreaData>;
export type Review = Entry<ReviewData>;
export type Page = Entry<PageData>;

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

interface CollectionData {
  pages: PageData;
  services: ServiceData;
  areas: AreaData;
  reviews: ReviewData;
  faqs: FaqData;
  team: TeamData;
  specials: SpecialData;
}

async function entryPaths<K extends keyof CollectionData, TProps>(
  name: K,
  toProps: (entry: Entry<CollectionData[K]>) => TProps,
): Promise<EntryPath<TProps>[]> {
  const perLocale = await Promise.all(
    locales.map(async (locale) =>
      (await getEntries(name, locale)).map((entry) => ({
        params: { locale: localeParam(locale), slug: entry.id },
        props: toProps(entry),
      })),
    ),
  );
  return perLocale.flat();
}

/** The locale's entry of a singleton collection, if its file exists. */
async function getSingleton<T>(
  name: string,
  locale: string = defaultLocale,
): Promise<T | undefined> {
  const load = getEntry as unknown as (
    collection: string,
    id: string,
  ) => Promise<Entry<T> | undefined>;
  return (await load(name, attachLocale(name, locale)))?.data;
}

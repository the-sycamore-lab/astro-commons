/**
 * Typed access to the collections in ./collections.ts. Library code reads data
 * only through these, so it doesn't depend on the types Astro generates for
 * each client project.
 */
import { getCollection, getEntry } from "astro:content";

import { pagePaths } from "../build-config";
import type {
  AreaData,
  Company,
  Copy,
  FaqData,
  ReviewData,
  ServiceCategories,
  ServiceData,
  SpecialData,
  TeamData,
} from "./schemas";

export async function getEntries<K extends keyof CollectionData>(
  name: K,
): Promise<Entry<CollectionData[K]>[]> {
  const load = getCollection as unknown as (
    name: K,
  ) => Promise<Entry<CollectionData[K]>[]>;
  return load(name);
}

export async function getCompany(): Promise<CompanyInfo> {
  const company = await getSingleton<Company>(
    "company",
    "src/content/company.yaml",
  );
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

export async function getCopy(): Promise<Copy> {
  return getSingleton<Copy>("copy", "src/content/copy.yaml");
}

/** Display order of service categories, from src/content/services/categories.yaml. */
export async function getServiceCategoryOrder(): Promise<string[]> {
  const categories = await getSingleton<ServiceCategories>(
    "serviceCategories",
    "src/content/services/categories.yaml",
  );
  return categories.order;
}

/** Whether the client project has a page at `path` (a file in src/pages/). Links to missing pages are left out. */
export function hasPage(path: string): boolean {
  return pagePaths.includes(path);
}

/** Main navigation: the standard pages the client project has. */
export function getNav(): NavItem[] {
  return standardPages.filter((item) => hasPage(item.href));
}

/** Fills `{city}` and `{name}` in a copy string from company.yaml. */
export function fill(template: string, company: Company): string {
  return template
    .replaceAll("{city}", company.contact.address?.city ?? "")
    .replaceAll("{name}", company.name);
}

export async function loadServices({
  featuredOnly = false,
  limit,
}: ServicesProps = {}): Promise<Service[]> {
  let list = (await getEntries("services")).sort(
    (a, b) => a.data.order - b.data.order,
  );
  if (featuredOnly) list = list.filter((service) => service.data.featured);
  return limit ? list.slice(0, limit) : list;
}

export async function loadReviews({
  limit,
  featuredOnly = false,
}: ReviewsProps = {}): Promise<Review[]> {
  let list = (await getEntries("reviews")).sort(
    (a, b) => +b.data.date - +a.data.date,
  );
  if (featuredOnly) list = list.filter((review) => review.data.featured);
  return limit ? list.slice(0, limit) : list;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

/** `getStaticPaths` for src/pages/services/[slug].astro. */
export async function getServicePaths(): Promise<
  { params: { slug: string }; props: { service: Service } }[]
> {
  const services = await getEntries("services");
  return services.map((service) => ({
    params: { slug: service.id },
    props: { service },
  }));
}

/** `getStaticPaths` for src/pages/service-areas/[slug].astro. */
export async function getAreaPaths(): Promise<
  { params: { slug: string }; props: { area: Area } }[]
> {
  const areas = await getEntries("areas");
  return areas.map((area) => ({ params: { slug: area.id }, props: { area } }));
}

export interface Entry<T> {
  id: string;
  collection: string;
  data: T;
  body?: string;
  filePath?: string;
}

export type Service = Entry<ServiceData>;
export type Area = Entry<AreaData>;
export type Review = Entry<ReviewData>;

export type CompanyInfo = Company & {
  /** Years since `founded`, if set. */
  yearsInBusiness?: number;
  /** Postal address as display lines, skipping missing parts: ['2180 Harmon Ave', 'Columbus, OH 43223']. */
  addressLines: string[];
};

export interface NavItem {
  label: string;
  href: string;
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

const standardPages: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Specials", href: "/specials" },
  { label: "Service areas", href: "/service-areas" },
  { label: "Reviews", href: "/reviews" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

interface CollectionData {
  services: ServiceData;
  areas: AreaData;
  reviews: ReviewData;
  faqs: FaqData;
  team: TeamData;
  specials: SpecialData;
}

async function getSingleton<T>(name: string, path: string): Promise<T> {
  const load = getEntry as unknown as (
    collection: string,
    id: string,
  ) => Promise<Entry<T> | undefined>;
  const entry = await load(name, name);
  if (!entry) throw new Error(`Missing ${path}. Copy it from demo/${path}.`);
  return entry.data;
}

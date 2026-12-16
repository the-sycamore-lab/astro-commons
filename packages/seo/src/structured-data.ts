/**
 * schema.org JSON-LD for a business site, built from plain values so any
 * template can fill them from its own content. Every optional input that is
 * unset leaves its property out. Blocks point at the business by `@id`
 * (`getBusinessId`), so a page's Service or Article names the same entity the
 * layout describes.
 */

/**
 * The `@id` every block uses for the business: the home URL (the site's `site`
 * and `base`) plus `#business`. Undefined without a `site`.
 */
export function getBusinessId(site: URL | undefined): string | undefined {
  return site
    ? `${new URL(import.meta.env.BASE_URL, site).href}#business`
    : undefined;
}

export function getBusinessJsonLd(business: BusinessJsonLdInput): JsonLd {
  const { address, geo, rating } = business;
  return {
    "@context": schemaContext,
    "@type": business.type,
    "@id": business.id,
    name: business.name,
    description: business.description,
    url: business.url,
    image: business.image,
    logo: business.logo,
    telephone: business.telephone,
    email: business.email,
    faxNumber: business.faxNumber,
    foundingDate: business.founded ? String(business.founded) : undefined,
    founder: business.founder
      ? { "@type": "Person", name: business.founder }
      : undefined,
    address: address && {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    geo: geo && {
      "@type": "GeoCoordinates",
      latitude: geo.latitude,
      longitude: geo.longitude,
    },
    areaServed: listPlaces(business.areaServed),
    aggregateRating: rating?.count
      ? {
          "@type": "AggregateRating",
          ratingValue: rating.score,
          bestRating: 5,
          reviewCount: rating.count,
        }
      : undefined,
    openingHours: business.openingHours,
    sameAs: listOrUndefined(business.sameAs),
  };
}

/** For the home page: names the site and ties it to the business. */
export function getWebSiteJsonLd(site: WebSiteJsonLdInput): JsonLd {
  return {
    "@context": schemaContext,
    "@type": "WebSite",
    name: site.name,
    description: site.description,
    url: site.url,
    inLanguage: site.locale,
    publisher: reference(site.businessId),
  };
}

/**
 * The trail a page shows, first crumb first. A crumb without a `url` (the
 * current page) keeps its name and position only.
 */
export function getBreadcrumbJsonLd(
  crumbs: readonly BreadcrumbInput[],
): JsonLd {
  return {
    "@context": schemaContext,
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };
}

export function getServiceJsonLd(service: ServiceJsonLdInput): JsonLd {
  return {
    "@context": schemaContext,
    "@type": "Service",
    name: service.name,
    description: service.description,
    url: service.url,
    image: service.image,
    serviceType: service.serviceType,
    provider: reference(service.businessId),
    areaServed: listPlaces(service.areaServed),
  };
}

/** A product without `offers`: catalogues list no prices, visitors enquire. */
export function getProductJsonLd(product: ProductJsonLdInput): JsonLd {
  return {
    "@context": schemaContext,
    "@type": "Product",
    name: product.name,
    description: product.description,
    url: product.url,
    image: listOrUndefined(product.image),
    sku: product.sku,
    category: product.category,
    brand: reference(product.brandId),
  };
}

export function getItemListJsonLd(items: readonly ItemListInput[]): JsonLd {
  return {
    "@context": schemaContext,
    "@type": "ItemList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  };
}

export function getFaqPageJsonLd(faqs: readonly FaqInput[]): JsonLd {
  return {
    "@context": schemaContext,
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function getArticleJsonLd(article: ArticleJsonLdInput): JsonLd {
  return {
    "@context": schemaContext,
    "@type": "Article",
    headline: article.headline,
    description: article.description,
    url: article.url,
    image: article.image,
    inLanguage: article.locale,
    dateModified: article.modified?.toISOString(),
    author: reference(article.businessId),
    publisher: reference(article.businessId),
  };
}

/**
 * `data` as the text of a `<script type="application/ld+json">`. `<` is
 * escaped so that content holding "</script>" can't end the element.
 */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}

export type JsonLd = Record<string, unknown>;

export interface BusinessJsonLdInput {
  /** From `getBusinessId`. */
  id?: string;
  /** schema.org type, e.g. "Plumber", "ProfessionalService". */
  type: string;
  name: string;
  description?: string;
  /** The home page's absolute URL. */
  url?: string;
  /** Absolute URL of a photo that represents the business. */
  image?: string;
  /** Absolute URL of the logo. */
  logo?: string;
  telephone?: string;
  email?: string;
  faxNumber?: string;
  /** The year the business opened. */
  founded?: number;
  /** The owner's name. */
  founder?: string;
  address?: PostalAddressInput;
  geo?: GeoInput;
  /** Names of the towns or districts served. */
  areaServed?: readonly string[];
  /** Left out without a `count`, which search engines require. */
  rating?: { score: number; count?: number };
  /** In schema.org's format, e.g. "Mo-Fr 08:00-17:00". */
  openingHours?: string;
  /** The business's profiles on other sites. */
  sameAs?: readonly string[];
}

export interface PostalAddressInput {
  street?: string;
  city?: string;
  region?: string;
  postalCode?: string;
  country?: string;
}

export interface GeoInput {
  latitude: number;
  longitude: number;
}

export interface WebSiteJsonLdInput {
  name: string;
  description?: string;
  /** The home page's absolute URL in this locale. */
  url: string;
  locale?: string;
  businessId?: string;
}

export interface BreadcrumbInput {
  name: string;
  /** Absolute URL. */
  url?: string;
}

export interface ServiceJsonLdInput {
  name: string;
  description?: string;
  /** The service page's absolute URL. */
  url?: string;
  /** Absolute URL. */
  image?: string;
  /** The kind of service, e.g. its category: "Drain cleaning". */
  serviceType?: string;
  businessId?: string;
  /** Names of the towns or districts the service is offered in. */
  areaServed?: readonly string[];
}

export interface ProductJsonLdInput {
  name: string;
  description: string;
  /** The product page's absolute URL. */
  url: string;
  /** Absolute URLs. */
  image?: readonly string[];
  sku?: string;
  /** The product's category: "Woven labels". */
  category?: string;
  /** The business that makes it, from `getBusinessId`. */
  brandId?: string;
}

export interface ItemListInput {
  name: string;
  /** Absolute URL. */
  url: string;
}

export interface FaqInput {
  question: string;
  answer: string;
}

export interface ArticleJsonLdInput {
  headline: string;
  description?: string;
  /** The article's absolute URL. */
  url?: string;
  /** Absolute URL. */
  image?: string;
  locale?: string;
  modified?: Date;
  businessId?: string;
}

const schemaContext = "https://schema.org";

function reference(id: string | undefined): JsonLd | undefined {
  return id ? { "@id": id } : undefined;
}

function listPlaces(
  names: readonly string[] = [],
): readonly JsonLd[] | undefined {
  return listOrUndefined(names.map((name) => ({ "@type": "Place", name })));
}

function listOrUndefined<T>(list: readonly T[] = []): readonly T[] | undefined {
  return list.length > 0 ? list : undefined;
}

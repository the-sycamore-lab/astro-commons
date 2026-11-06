/** Each page's own wording, from src/content/<locale>/pages/. */
import { defaultLocale, localeContent } from "@sycamore/i18n";
import type { CollectionEntry } from "astro:content";
import { getEntry, render } from "astro:content";

import { format } from "./format";
import { getCompany } from "./queries";
import type { PageData } from "./schemas";

/**
 * A page's wording from src/content/<locale>/pages/<id>.md, with placeholders
 * filled in: company facts ({name}, {legalName}, {city}, {region}, {phone},
 * {email}, {founded}, {years}, {technicians}, {rating}, {reviewCount}) plus
 * any `values` the page passes. Render the body with `renderPage(page)`.
 */
export async function getPage(
  id: string,
  locale: string = defaultLocale,
  values: Record<string, string | number> = {},
): Promise<Page> {
  const page = await getEntry("pages", id);
  const text = page?.data[locale];
  if (!page || !text) {
    throw new Error(
      `Missing src/content/${locale}/pages/${id}.md for page "${id}".`,
    );
  }
  const allValues = { ...(await companyValues(locale)), ...values };
  const data = Object.fromEntries(
    Object.entries(text).map(([key, text]) => [key, format(text, allValues)]),
  );
  const { rendered, filePath } = localeContent(page, locale);
  return {
    ...page,
    data,
    filePath,
    rendered: rendered && {
      ...rendered,
      html: format(rendered.html, mapValues(allValues, escapeHtml)),
    },
  };
}

/** A page's Markdown body, for `const { Content } = await renderPage(page)`. */
export async function renderPage(
  page: Page,
): Promise<Awaited<ReturnType<typeof render>>> {
  // `render` only reads the content, and a page's data is already one locale's.
  return render({ ...page, data: {} });
}

/** A page in one locale, with its placeholders filled in. */
export type Page = Omit<CollectionEntry<"pages">, "data"> & { data: PageData };

async function companyValues(
  locale?: string,
): Promise<Record<string, string | number>> {
  const company = await getCompany(locale);
  const { address } = company.contact;
  const { rating, reviewCount, technicians } = company.stats ?? {};
  const values = {
    name: company.name,
    legalName: company.legalName ?? company.name,
    city: address?.city,
    region: address?.region,
    phone: company.contact.phone,
    email: company.contact.email,
    founded: company.founded,
    years: company.yearsInBusiness,
    technicians,
    rating: rating?.toLocaleString(locale),
    reviewCount: reviewCount?.toLocaleString(locale),
  };
  return Object.fromEntries(
    Object.entries(values).filter(([, value]) => value !== undefined),
  ) as Record<string, string | number>;
}

function mapValues(
  values: Record<string, string | number>,
  map: (value: string) => string,
): Record<string, string> {
  return Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, map(String(value))]),
  );
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

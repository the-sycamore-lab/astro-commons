/** Each page's own wording, from src/content/<locale>/pages/. */
import { render } from "astro:content";

import { format, formatNumber } from "../i18n/format";
import { defaultLocale } from "../i18n/routing";
import type { Page } from "./queries";
import { getCompany, getEntries } from "./queries";

/**
 * A page's wording from src/content/<locale>/pages/<id>.md, with placeholders
 * filled in: company facts ({name}, {legalName}, {city}, {region}, {phone},
 * {email}, {founded}, {years}, {technicians}, {rating}, {reviewCount}) plus
 * any `values` the page passes. Render the body with `renderPage(page)`.
 */
export async function getPage(
  id: string,
  locale?: string,
  values: Record<string, string | number> = {},
): Promise<Page> {
  const [page] = (await getEntries("pages", locale)).filter(
    (entry) => entry.id === id,
  );
  if (!page) {
    throw new Error(
      `Missing src/content/${defaultLocale}/pages/${id}.md for page "${id}".`,
    );
  }
  const allValues = { ...(await companyValues(locale)), ...values };
  const data = Object.fromEntries(
    Object.entries(page.data).map(([key, text]) => [
      key,
      format(text, allValues),
    ]),
  );
  const rendered = page.rendered && {
    ...page.rendered,
    html: format(page.rendered.html, mapValues(allValues, escapeHtml)),
  };
  return { ...page, data, rendered };
}

/** A page's Markdown body, for `const { Content } = await renderPage(page)`. */
export async function renderPage(
  page: Page,
): Promise<Awaited<ReturnType<typeof render>>> {
  return render(page as Parameters<typeof render>[0]);
}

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
    rating: rating == null ? undefined : formatNumber(rating, locale),
    reviewCount:
      reviewCount == null ? undefined : formatNumber(reviewCount, locale),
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

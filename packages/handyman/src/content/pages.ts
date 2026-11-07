/** Each page's own wording, from its Markdown or MDX file in src/pages/. */
import { defaultLocale } from "@sycamore/i18n";
import type { MarkdownLayoutProps, MDXLayoutProps } from "astro";

import { format } from "./format";
import { getCompany } from "./queries";

/**
 * For a page's layout: the page's frontmatter and Markdown body with
 * placeholders filled in: company facts ({name}, {legalName}, {city},
 * {region}, {phone}, {email}, {founded}, {years}, {technicians}, {rating},
 * {reviewCount}) plus any `values` the layout passes. `body` is HTML, for
 * `<Fragment set:html={body} />`. MDX pages have no `body`, as their
 * `{expressions}` are code.
 */
export async function fillPage<TText extends Record<string, unknown>>(
  page: MarkdownLayoutProps<TText> | MDXLayoutProps<TText>,
  locale: string = defaultLocale,
  values: Record<string, string | number> = {},
): Promise<FilledPage<TText>> {
  const allValues = { ...(await companyValues(locale)), ...values };
  const text = Object.fromEntries(
    Object.entries(page.frontmatter).map(([key, value]) => [
      key,
      typeof value === "string" ? format(value, allValues) : value,
    ]),
  ) as TText;
  const html = "compiledContent" in page ? await page.compiledContent() : "";
  const body = format(html, mapValues(allValues, escapeHtml));
  return { text, body };
}

export interface FilledPage<TText> {
  text: TText;
  body: string;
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

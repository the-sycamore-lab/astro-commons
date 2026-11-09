/** Each page's own wording, from its Markdown or MDX file in src/pages/. */
import { defaultLocale, getLocalizedEntry } from "@sycamore/i18n/server";
import type { MarkdownLayoutProps, MDXLayoutProps } from "astro";
import pupa from "pupa";

import { getCompanyYearsInBusiness } from "./queries";

/**
 * For a page's layout: `Astro.props` with placeholders filled in, in its
 * string frontmatter fields and its Markdown body (`compiledContent()`).
 * The values are {@link metaValues} plus any `values` the layout passes;
 * a placeholder with no value throws. MDX bodies are left as they are, as
 * their `{expressions}` are code.
 */
export async function getFilledProps<
  TProps extends
    | MarkdownLayoutProps<Record<string, unknown>>
    | MDXLayoutProps<Record<string, unknown>>,
>(
  props: TProps,
  locale: string = defaultLocale,
  values: Record<string, string | number> = {},
): Promise<TProps> {
  const allValues = { ...(await metaValues(locale)), ...values };
  const frontmatter = Object.fromEntries(
    Object.entries(props.frontmatter).map(([key, value]) => [
      key,
      typeof value === "string" ? pupa(value, allValues) : value,
    ]),
  );
  if (!("compiledContent" in props)) return { ...props, frontmatter };
  const html = pupa(
    await props.compiledContent(),
    mapValues(allValues, escapeHtml),
  );
  return { ...props, frontmatter, compiledContent: async () => html };
}

/**
 * Company facts every page can use as placeholders: {name}, {legalName},
 * {city}, {region}, {phone}, {email}, {founded}, {years}, {technicians},
 * {rating}, {reviewCount}. Facts company.yaml leaves out are not included.
 */
export async function metaValues(
  locale: string = defaultLocale,
): Promise<Record<string, string | number>> {
  const { data: company } = await getLocalizedEntry(
    locale,
    "company",
    "company",
  );
  const yearsInBusiness = await getCompanyYearsInBusiness(locale);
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
    years: yearsInBusiness,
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

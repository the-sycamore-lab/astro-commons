import type { WorkMedia } from "@sycamore-lab/astro-business-schemas/content";
import {
  destructureLocalizedId,
  getLocalizedCollection,
} from "@sycamore-lab/astro-i18n/server";
import type { CollectionEntry } from "astro:content";
import { getRelativeLocaleUrl } from "astro:i18n";

import {
  collectionIds,
  getIndustryPath,
  getProductPath,
} from "../../content/server";

/** A case study as WorksSection and WorksListSection show it. */
export type WorkView = {
  entry: CollectionEntry<typeof collectionIds.works>;
  /** The id without its locale, also the case study's anchor on the works page. */
  slug: string;
  title: string;
  summary: string;
  media: WorkMedia[];
  /** The first photo or video, for a card; none makes a written card. */
  cover?: WorkMedia;
  /** Month and year, in the locale. */
  dateLabel?: string;
  /** ISO date, for <time datetime>. */
  dateTime?: string;
  product?: { title: string; href: string };
  /** The name of the customer the case study was for. */
  customer?: string;
  /**
   * The industry: its page when the site has an industry with that id, else
   * the text as written.
   */
  industry?: { title: string; href?: string };
  /** The case study on the works page. */
  href: string;
};

/**
 * Case studies with their product, customer and industry looked up, ready to render. The company
 * has no service or area pages, so a case study's `service` and `area` are not shown.
 */
export async function getWorkViews(
  works: CollectionEntry<typeof collectionIds.works>[],
  locale: string,
): Promise<WorkView[]> {
  const [products, customers, industries] = await Promise.all([
    getLocalizedCollection(locale, collectionIds.products),
    getLocalizedCollection(locale, collectionIds.customers),
    getLocalizedCollection(locale, collectionIds.industries),
  ]);
  return works.map((entry) => {
    const { title, summary, media, date } = entry.data;
    const slug = destructureLocalizedId(entry.id).id;
    const product = products.find(
      (candidate) =>
        destructureLocalizedId(candidate.id).id === entry.data.product,
    );
    const customer = customers.find(
      (candidate) =>
        destructureLocalizedId(candidate.id).id === entry.data.customer,
    );
    return {
      entry,
      slug,
      title,
      summary,
      media,
      cover: media[0],
      dateLabel: date?.toLocaleDateString(locale, {
        year: "numeric",
        month: "long",
        timeZone: "UTC",
      }),
      dateTime: date?.toISOString().slice(0, 10),
      product: product && {
        title: product.data.title,
        href: getRelativeLocaleUrl(locale, getProductPath(product)),
      },
      customer: customer?.data.name,
      industry: getIndustryLink(entry.data.industry, industries, locale),
      href: `${getRelativeLocaleUrl(locale, "/works")}#${slug}`,
    };
  });
}

/**
 * A case study's industry: its page when an industry has that id, else the
 * text as written; undefined without one.
 */
function getIndustryLink(
  industry: string | undefined,
  industries: CollectionEntry<typeof collectionIds.industries>[],
  locale: string,
): WorkView["industry"] {
  if (!industry) return undefined;
  const entry = industries.find(
    (candidate) => destructureLocalizedId(candidate.id).id === industry,
  );
  return entry
    ? {
        title: entry.data.title,
        href: getRelativeLocaleUrl(locale, getIndustryPath(entry)),
      }
    : { title: industry };
}

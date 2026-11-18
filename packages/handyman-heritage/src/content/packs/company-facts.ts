import { getLocalizedEntry } from "@sycamore-lab/astro-i18n/server";

import { collectionIds } from "../collection-ids";
import { singletonEntryIds } from "../singleton-entry-ids";
/**
 * A locale's company.yaml as it reads in a sentence, numbers already
 * formatted for the locale. A fact the company leaves out is "".
 */
export async function getCompanyFacts(locale: string): Promise<CompanyFacts> {
  const { data: company } = await getLocalizedEntry(
    locale,
    collectionIds.company,
    singletonEntryIds.company,
  );
  const { rating, reviewCount, reviewSource } = company.stats ?? {};
  return {
    name: company.name,
    city: company.contact.address?.city ?? "",
    phone: company.contact.phone,
    years: company.founded
      ? (new Date().getFullYear() - company.founded).toString()
      : "",
    founded: company.founded?.toString() ?? "",
    rating: rating?.toLocaleString(locale) ?? "",
    reviewCount: reviewCount?.toLocaleString(locale) ?? "",
    reviewSource: reviewSource ?? "",
    affiliations: company.affiliations?.join(", ") ?? "",
    generations: company.story?.generations.length ?? 0,
  };
}

export interface CompanyFacts {
  name: string;
  city: string;
  phone: string;
  years: string;
  founded: string;
  rating: string;
  reviewCount: string;
  reviewSource: string;
  /** Comma-separated. */
  affiliations: string;
  /** How many generations `story` lists; 0 without one. */
  generations: number;
}

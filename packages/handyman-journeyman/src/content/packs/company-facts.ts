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
  const ownerName = company.owner?.name ?? "";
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
    owner: ownerName,
    ownerFirstName: ownerName.split(" ")[0] ?? "",
    hourly: company.rates?.hourly ?? "",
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
  /** The owner's full name. */
  owner: string;
  ownerFirstName: string;
  hourly: string;
}

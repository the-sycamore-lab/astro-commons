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
  // The lead rating, as getLeadRating in ../queries reads it.
  const leadRating = company.ratings[0];
  const { owner } = company;
  return {
    name: company.name,
    city: company.contact.address?.city ?? "",
    phone: company.contact.phone,
    years: company.founded
      ? (new Date().getFullYear() - company.founded).toString()
      : "",
    founded: company.founded?.toString() ?? "",
    rating: leadRating?.score.toLocaleString(locale) ?? "",
    reviewCount: leadRating?.count?.toLocaleString(locale) ?? "",
    reviewSource: leadRating?.platform ?? "",
    ownerName: owner?.name ?? "",
    firstName: owner ? (owner.firstName ?? owner.name.split(" ")[0]) : "",
  };
}

export interface CompanyFacts {
  name: string;
  city: string;
  phone: string;
  years: string;
  founded: string;
  /** The lead rating's score: the first of company.yaml's `ratings`. */
  rating: string;
  reviewCount: string;
  /** The lead rating's platform, e.g. "Google". */
  reviewSource: string;
  ownerName: string;
  /** What the site calls the owner, e.g. "Dana". */
  firstName: string;
}

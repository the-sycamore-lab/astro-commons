import { getLocalizedEntry } from "@sycamore/i18n/server";

/**
 * A locale's company.yaml as it reads in a sentence, numbers already
 * formatted for the locale.
 */
export async function getCompanyFacts(locale: string): Promise<CompanyFacts> {
  const { data: company } = await getLocalizedEntry(
    locale,
    "company",
    "company",
  );
  const { rating, reviewCount, reviewSource, technicians } =
    company.stats ?? {};
  return {
    name: company.name,
    city: company.contact.address?.city,
    phone: company.contact.phone,
    years: company.founded
      ? (new Date().getFullYear() - company.founded).toString()
      : undefined,
    founded: company.founded?.toString(),
    technicians: technicians?.toString(),
    rating: rating?.toLocaleString(locale),
    reviewCount: reviewCount?.toLocaleString(locale),
    reviewSource,
    affiliations: company.affiliations?.join(", "),
    membershipName: company.membership?.name,
  };
}

export interface CompanyFacts {
  name: string;
  city?: string;
  phone: string;
  years?: string;
  founded?: string;
  technicians?: string;
  rating?: string;
  reviewCount?: string;
  reviewSource?: string;
  /** Comma-separated. */
  affiliations?: string;
  membershipName?: string;
}

import {
  fillWording,
  getLocalizedEntry,
} from "@sycamore-lab/astro-i18n/server";

import type { Company } from "../../content/server";
import {
  collectionIds,
  getText,
  singletonEntryIds,
} from "../../content/server";

/**
 * The proof a stats section sets beside the figures, worded for the locale:
 * every review platform in `ratings`, then the license, insurance and bond,
 * and the certifications, affiliations and guarantee titles. Each is left out
 * when company.yaml doesn't set it, so with none of them every list is empty.
 */
export async function getCompanyCredentials(
  locale: string,
): Promise<CompanyCredentials> {
  const { data: company } = await getLocalizedEntry(
    locale,
    collectionIds.company,
    singletonEntryIds.company,
  );
  const text = await getText(locale);
  const ratings = company.ratings.map(
    ({ platform, score, count, url }): PlatformRating => ({
      platform,
      score,
      scoreLabel: score.toLocaleString(locale),
      countLabel:
        count == null
          ? undefined
          : fillWording(text.credentials.reviewCount, {
              count: count.toLocaleString(locale),
            }),
      href: url,
    }),
  );
  return { ratings, ...listCredentials(company, text) };
}

export interface CompanyCredentials {
  ratings: PlatformRating[];
  /** License, insurance and bond, each a label and its value. */
  facts: CredentialFact[];
  /** Certifications, affiliations and guarantees, each a labelled list. */
  lists: CredentialList[];
}

export interface PlatformRating {
  platform: string;
  score: number;
  scoreLabel: string;
  /** "3,260 reviews", when the platform's count is set. */
  countLabel?: string;
  /** The business's profile on the platform, to check the score. */
  href?: string;
}

export interface CredentialFact {
  label: string;
  value: string;
}

export interface CredentialList {
  label: string;
  icon: string;
  items: string[];
}

/** The license, insurance and bond as facts; certifications, affiliations and guarantees as lists. */
function listCredentials(
  company: Company,
  text: Awaited<ReturnType<typeof getText>>,
): Pick<CompanyCredentials, "facts" | "lists"> {
  const {
    license,
    insured,
    bonded,
    certifications = [],
  } = company.credentials ?? {};
  const affiliations = company.affiliations ?? [];
  const guarantees = (company.guarantees ?? []).map(({ title }) => title);
  const facts: (CredentialFact | false | undefined | "")[] = [
    license && { label: text.stats.license, value: license },
    insured && { label: text.stats.insured, value: insured },
    bonded && {
      label: text.credentials.bonded,
      value: text.credentials.bondedYes,
    },
  ];
  const lists: CredentialList[] = [
    {
      label: text.credentials.certifications,
      icon: "check",
      items: certifications,
    },
    {
      label: text.credentials.affiliations,
      icon: "shield",
      items: affiliations,
    },
    { label: text.credentials.guarantees, icon: "check", items: guarantees },
  ];
  return {
    facts: facts.filter((fact): fact is CredentialFact => Boolean(fact)),
    lists: lists.filter((list) => list.items.length > 0),
  };
}

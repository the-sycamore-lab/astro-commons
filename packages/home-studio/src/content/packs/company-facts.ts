import { getLocalizedEntry } from "@sycamore-lab/astro-i18n/server";

import { collectionIds } from "../collection-ids";
import { singletonEntryIds } from "../singleton-entry-ids";

/**
 * A locale's company.yaml as it reads in a sentence. A fact the company
 * leaves out is "".
 */
export async function getCompanyFacts(locale: string): Promise<CompanyFacts> {
  const { data: company } = await getLocalizedEntry(
    locale,
    collectionIds.company,
    singletonEntryIds.company,
  );
  return {
    name: company.name,
    city: company.contact.address?.city ?? "",
    email: company.contact.email ?? "",
    duration: company.booking.duration ?? "",
  };
}

export interface CompanyFacts {
  name: string;
  city: string;
  email: string;
  /** How long a booked call is, e.g. "30 minutes". */
  duration: string;
}

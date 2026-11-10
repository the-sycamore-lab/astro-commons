import { defaultLocale, getLocalizedEntry } from "@sycamore/i18n/server";

import { getCompanyYearsInBusiness } from "./queries";

/**
 * Company facts for the wording of MDX pages, so numbers stay current: name,
 * legalName, city, region, phone, email, founded, years, technicians, rating
 * and reviewCount. Reading any other name, or a fact company.yaml leaves
 * out, throws: in MDX it would otherwise show as empty.
 */
export async function companyValues(
  locale: string = defaultLocale,
): Promise<CompanyValues> {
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
  return new Proxy(values, {
    get: (facts, name) => {
      const value = Reflect.get(facts, name) as unknown;
      // Awaiting the result reads `then`, and inspecting it reads symbols.
      if (value === undefined && typeof name === "string" && name !== "then")
        throw new Error(`The company has no "${name}"`);
      return value;
    },
  }) as CompanyValues;
}

export type CompanyValues = Readonly<Record<string, string | number>>;

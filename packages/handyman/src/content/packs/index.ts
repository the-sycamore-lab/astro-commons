/**
 * The library's wording in each language it ships. Each pack is a function of
 * the company's facts that returns the wording with those facts filled in. A
 * client's copy.yaml and ui.yaml for a locale are layered over that locale's pack.
 */
import { en } from "./en";
import { es } from "./es";

/** Languages the library doesn't ship fall back to English. */
export function getPack(locale: string, content: PackContent): LocalePack {
  return (pickByLocale(packs, locale) ?? en)(content);
}

/**
 * Stands in for a company where wording is needed without one, with every
 * fact set so that no wording is left out.
 */
export const samplePackContent: Required<PackContent> = {
  name: "Acme Home Services",
  city: "Springfield",
  phone: "(555) 010-0100",
  years: "25",
  founded: "2001",
  technicians: "12",
  rating: "4.9",
  reviewCount: "1,200",
  reviewSource: "Google",
  affiliations: "BBB, Chamber of Commerce",
  membershipName: "Comfort Club",
};

/**
 * Company facts as they read in a sentence, numbers already formatted for the
 * locale. Wording built on a fact company.yaml leaves out is `undefined`.
 */
export interface PackContent {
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

export type LocalePack = ReturnType<typeof en>;

/** The value for a locale tag, matched exactly ("es-MX") or by language ("es"). */
function pickByLocale<T>(
  byLocale: Record<string, T>,
  locale: string,
): T | undefined {
  const [language] = locale.split("-");
  return byLocale[locale] ?? byLocale[language];
}

const packs: Record<string, (content: PackContent) => LocalePack> = { en, es };

export { en };

/**
 * The library's wording in each language it ships. Each pack reads the
 * locale's company.yaml and returns the wording with its facts filled in. A
 * client's copy.yaml and ui.yaml for a locale are layered over that locale's pack.
 */
import { en } from "./en";
import { es } from "./es";
import type { LocalePack } from "./locale-pack";

/** Languages the library doesn't ship fall back to English. */
export async function getPack(locale: string): Promise<LocalePack> {
  return (pickByLocale(packs, locale) ?? en)(locale);
}

/** The value for a locale tag, matched exactly ("es-MX") or by language ("es"). */
function pickByLocale<T>(
  byLocale: Record<string, T>,
  locale: string,
): T | undefined {
  const [language] = locale.split("-");
  return byLocale[locale] ?? byLocale[language];
}

const packs: Record<string, (locale: string) => Promise<LocalePack>> = {
  en,
  es,
};

/**
 * The library's wording in each language it ships. Each pack reads the
 * locale's company.yaml and returns the wording with its facts filled in. A
 * client's text.yaml for a locale is layered over that locale's pack.
 */
import { en } from "./en";
import { es } from "./es";
import type { LocalePack } from "./locale-pack";
import { pa } from "./pa";
import { zhHans } from "./zh-hans";
import { zhHant } from "./zh-hant";

/** Languages the library doesn't ship fall back to English. */
export async function getPack(locale: string): Promise<LocalePack> {
  return (pickByLocale(packs, locale) ?? en)(locale);
}

/**
 * The value for a locale tag, ignoring case: the whole tag ("zh-Hant-TW"),
 * then with its last subtag dropped ("zh-Hant"), down to the language ("zh").
 */
function pickByLocale<T>(
  byLocale: Record<string, T>,
  locale: string,
): T | undefined {
  const subtags = locale.toLowerCase().split("-");
  const candidates = subtags.map((_, index) =>
    subtags.slice(0, subtags.length - index).join("-"),
  );
  const match = candidates.find((candidate) => candidate in byLocale);
  return match === undefined ? undefined : byLocale[match];
}

/** Keyed by lowercase locale tag. */
const packs: Record<string, (locale: string) => Promise<LocalePack>> = {
  en,
  es,
  pa,
  zh: zhHans,
  "zh-hans": zhHans,
  "zh-cn": zhHans,
  "zh-sg": zhHans,
  "zh-hant": zhHant,
  "zh-tw": zhHant,
  "zh-hk": zhHant,
  "zh-mo": zhHant,
};

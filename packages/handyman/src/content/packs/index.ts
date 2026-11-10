/**
 * The library's wording in each language it ships. A client's copy.yaml and
 * ui.yaml for a locale are layered over that locale's pack.
 */
import type { Copy, Ui } from "../schemas";
import { en } from "./en";
import { es } from "./es";

/** Languages the library doesn't ship fall back to English. */
export function getPack(locale: string): LocalePack {
  return pickByLocale(packs, locale) ?? en;
}

/** The value for a locale tag, matched exactly ("es-MX") or by language ("es"). */
function pickByLocale<T>(
  byLocale: Record<string, T>,
  locale: string,
): T | undefined {
  const [language] = locale.split("-");
  return byLocale[locale] ?? byLocale[language];
}

export interface LocalePack {
  copy: Required<Copy>;
  ui: Required<Ui>;
}

const packs: Record<string, LocalePack> = { en, es };

export { en };

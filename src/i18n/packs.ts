/**
 * The library's wording in each language it ships. A client's copy.yaml and
 * ui.yaml for a locale are layered over that locale's pack.
 */
import type { Copy, Ui } from "../content/schemas";
import { en } from "./en";
import { es } from "./es";

/**
 * The pack for a locale tag, matched exactly ("es-MX") or by language ("es").
 * Languages the library doesn't ship fall back to English.
 */
export function getPack(locale: string): LocalePack {
  const [language] = locale.split("-");
  return packs[locale] ?? packs[language] ?? packs.en;
}

export interface LocalePack {
  copy: Required<Copy>;
  ui: Required<Ui>;
}

const packs: Record<string, LocalePack> = { en, es };

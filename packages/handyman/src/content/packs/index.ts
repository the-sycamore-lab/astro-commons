/**
 * The library's wording in each language it ships. A client's copy.yaml and
 * ui.yaml for a locale are layered over that locale's pack.
 */
import { pickByLocale } from "@sycamore/i18n";

import type { Copy, Ui } from "../schemas";
import { en } from "./en";
import { es } from "./es";

/** Languages the library doesn't ship fall back to English. */
export function getPack(locale: string): LocalePack {
  return pickByLocale(packs, locale) ?? en;
}

export interface LocalePack {
  copy: Required<Copy>;
  ui: Required<Ui>;
}

const packs: Record<string, LocalePack> = { en, es };

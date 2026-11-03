import type { AstroConfig } from "astro";

/**
 * The site's locales, from the `i18n` options in astro.config.mjs. Without
 * them the site has a single English locale. A locale given as an object
 * (`{ path, codes }`) is known by its `path`.
 */
export function readI18nConfig(i18n: AstroConfig["i18n"]): I18nConfig {
  if (!i18n) {
    return { defaultLocale: "en", locales: ["en"], prefixDefaultLocale: false };
  }
  return {
    defaultLocale: i18n.defaultLocale,
    locales: i18n.locales.map((locale) =>
      typeof locale === "string" ? locale : locale.path,
    ),
    prefixDefaultLocale:
      typeof i18n.routing === "object" &&
      i18n.routing.prefixDefaultLocale === true,
  };
}

export interface I18nConfig {
  defaultLocale: string;
  locales: string[];
  /** Whether default-locale pages live under /<defaultLocale>/ too. */
  prefixDefaultLocale: boolean;
}

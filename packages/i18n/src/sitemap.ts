import type { AstroConfig } from "astro";

/** The `i18n` option of @astrojs/sitemap, for sites with more than one locale. */
export function sitemapI18n(
  i18n: AstroConfig["i18n"],
): { defaultLocale: string; locales: Record<string, string> } | undefined {
  if (!i18n || i18n.locales.length < 2) return undefined;
  const locales = i18n.locales.map((locale) =>
    typeof locale === "string" ? locale : locale.path,
  );
  return {
    defaultLocale: i18n.defaultLocale,
    locales: Object.fromEntries(locales.map((locale) => [locale, locale])),
  };
}

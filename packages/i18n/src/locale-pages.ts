import type { AstroConfig, IntegrationResolvedRoute } from "astro";

/** Pages Astro serves once for the whole site, so they belong to no locale. */
export const localeNeutralRoutes = ["/404", "/500"];

/**
 * The URL patterns of pages in src/pages/ that exist in some locales but not
 * others, e.g. `/es/about` when only `/about` exists. Each locale's pages are
 * its own files, so nothing else notices a missing translation.
 */
export function findMissingPages(
  routes: IntegrationResolvedRoute[],
  i18n: NonNullable<AstroConfig["i18n"]>,
): string[] {
  const locales = i18n.locales.map((locale) =>
    typeof locale === "string" ? locale : locale.path,
  );
  const prefixDefaultLocale =
    typeof i18n.routing === "object" && i18n.routing.prefixDefaultLocale;
  const localesByPath = new Map<string, Set<string>>();
  routes
    .filter(
      (route) =>
        route.type === "page" &&
        route.origin === "project" &&
        !localeNeutralRoutes.includes(route.pattern),
    )
    .forEach((route) => {
      const { locale, path } = splitLocale(
        route.pattern,
        locales,
        i18n.defaultLocale,
      );
      localesByPath.set(
        path,
        (localesByPath.get(path) ?? new Set()).add(locale),
      );
    });
  return [...localesByPath].flatMap(([path, found]) =>
    locales
      .filter((locale) => !found.has(locale))
      .map((locale) =>
        locale === i18n.defaultLocale && !prefixDefaultLocale
          ? path
          : `/${locale}${path === "/" ? "" : path}`,
      ),
  );
}

function splitLocale(
  pattern: string,
  locales: string[],
  defaultLocale: string,
): { locale: string; path: string } {
  const [, first = "", ...rest] = pattern.split("/");
  const locale = locales.find(
    (candidate) => candidate.toLowerCase() === first.toLowerCase(),
  );
  return locale
    ? { locale, path: `/${rest.join("/")}` }
    : { locale: defaultLocale, path: pattern };
}

/**
 * Locale-aware links. Components take the page's locale from
 * `Astro.currentLocale`, which is undefined without i18n routing; every helper
 * here then falls back to the default locale.
 */
import { i18n, pagePaths } from "../build-config";

export const { defaultLocale, locales } = i18n;

/** The locale to render in: `locale` if the site has it, else the default. */
export function resolveLocale(locale?: string): string {
  return locale && locales.includes(locale) ? locale : defaultLocale;
}

/** A site path in the given locale: "/services" → "/es/services", "/" → "/es/". */
export function localizePath(path: string, locale?: string): string {
  const resolved = resolveLocale(locale);
  if (resolved === defaultLocale && !i18n.prefixDefaultLocale) return path;
  return `/${resolved}${path}`;
}

/** Removes the locale prefix: "/es/services" → "/services". */
export function unlocalizePath(path: string, locale?: string): string {
  const prefix = localizePath("", locale);
  if (!prefix) return path;
  if (path === prefix) return "/";
  return path.startsWith(`${prefix}/`) ? path.slice(prefix.length) : path;
}

/**
 * Whether the client project has a page at `path` (a file in src/pages/) in
 * the given locale. Links to missing pages are left out, so a locale can
 * translate only some pages.
 */
export function hasPage(path: string, locale?: string): boolean {
  // Route patterns have no trailing slash; the root is "/".
  const pattern = localizePath(path, locale).replace(/(.)\/$/, "$1");
  return pagePaths.includes(pattern);
}

/**
 * The current page in every locale that has it, for hreflang links and the
 * language switcher. Pass `Astro.routePattern`, `Astro.url.pathname` and
 * `Astro.currentLocale`.
 */
export function getAlternates(
  routePattern: string,
  pathname: string,
  locale?: string,
): Alternate[] {
  const current = resolveLocale(locale);
  const pattern = unlocalizePath(routePattern, current);
  const path = unlocalizePath(pathname, current);
  return locales
    .filter((other) => hasPage(pattern, other))
    .map((other) => ({
      locale: other,
      href: localizePath(path, other),
      label: languageName(other),
      current: other === current,
    }));
}

export interface Alternate {
  locale: string;
  href: string;
  /** The language's name in that language, e.g. "Español". */
  label: string;
  current: boolean;
}

function languageName(locale: string): string {
  const name = new Intl.DisplayNames([locale], { type: "language" }).of(locale);
  if (!name) return locale;
  return `${name.charAt(0).toLocaleUpperCase(locale)}${name.slice(1)}`;
}

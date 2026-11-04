/**
 * Locale-aware links. A page is written once, in src/pages/[...locale]/, and
 * built for every locale (see `getLocalePaths`). Components take the page's
 * locale from `Astro.currentLocale`, which is undefined without i18n routing;
 * every helper here then falls back to the default locale.
 */
// An import can't load a file of ambient declarations.
// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./virtual-config.d.ts" />
import { i18n, pagePaths } from "virtual:sycamore-i18n/config";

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

/**
 * `getStaticPaths` for a page in src/pages/[...locale]/: one path per locale.
 * The default locale's param is undefined, so its pages sit at the site root,
 * unless `prefixDefaultLocale` is set in astro.config.mjs.
 */
export function getLocalePaths(): LocalePath[] {
  return locales.map((locale) => ({ params: { locale: localeParam(locale) } }));
}

/** The `[...locale]` route param for a locale. */
export function localeParam(locale: string): string | undefined {
  return localizePath("", locale).slice(1) || undefined;
}

/** Removes the locale prefix: "/es/services" → "/services". */
export function unlocalizePath(path: string, locale?: string): string {
  const prefix = localizePath("", locale);
  if (!prefix) return path;
  if (path === prefix) return "/";
  return path.startsWith(`${prefix}/`) ? path.slice(prefix.length) : path;
}

/**
 * Whether the client project has a page at `path` in the given locale: a file
 * in src/pages/[...locale]/ (every locale), or in src/pages/ outside it (the
 * default locale only). Links to missing pages are left out.
 */
export function hasPage(path: string, locale?: string): boolean {
  // Route patterns have no trailing slash; the root is "/".
  const pattern = path.replace(/(.)\/$/, "$1");
  const localized = `/${localeRouteParam}${pattern === "/" ? "" : pattern}`;
  return (
    pagePaths.includes(localized) ||
    (resolveLocale(locale) === defaultLocale && pagePaths.includes(pattern))
  );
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
  const prefix = `/${localeRouteParam}`;
  const pattern = routePattern.startsWith(prefix)
    ? routePattern.slice(prefix.length) || "/"
    : routePattern;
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

export interface LocalePath {
  params: { locale: string | undefined };
}

export interface Alternate {
  locale: string;
  href: string;
  /** The language's name in that language, e.g. "Español". */
  label: string;
  current: boolean;
}

const localeRouteParam = "[...locale]";

function languageName(locale: string): string {
  const name = new Intl.DisplayNames([locale], { type: "language" }).of(locale);
  if (!name) return locale;
  return `${name.charAt(0).toLocaleUpperCase(locale)}${name.slice(1)}`;
}

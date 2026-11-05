/**
 * The locale in a URL path. Locale links themselves come from Astro's
 * `getRelativeLocaleUrl` in astro:i18n. Needs `i18n` in astro.config.mjs.
 */
import { i18n } from "astro:config/client";
import { getRelativeLocaleUrl, normalizeTheLocale, toPaths } from "astro:i18n";

if (!i18n) throw new Error("@sycamore/i18n needs `i18n` in astro.config.mjs.");

export const { defaultLocale } = i18n;
export const locales = toPaths(i18n.locales);

/** The locale a path is in: "/es/services/" → "es", "/services/" → the default. */
export function getLocaleFromPath(pathname: string): string {
  const segment = localeSegment(withoutBase(pathname));
  return (
    locales.find((locale) => normalizeTheLocale(locale) === segment) ??
    defaultLocale
  );
}

/** The path without its base and locale: "/es/services/" → "/services/". */
export function removeLocaleFromPath(pathname: string): string {
  const path = withoutBase(pathname);
  const segment = localeSegment(path);
  const isLocale = locales.some(
    (locale) => normalizeTheLocale(locale) === segment,
  );
  return isLocale ? path.slice(segment.length + 1) || "/" : path;
}

/**
 * `getStaticPaths` for a page in src/pages/[...locale]/: one path per locale.
 * The param is undefined for a locale served at the site root.
 */
export function getLocalePaths(): LocalePath[] {
  return locales.map((locale) => ({
    params: { locale: localeParam(locale) },
  }));
}

/** The `[...locale]` route param for a locale. */
export function localeParam(locale: string): string | undefined {
  return (
    withoutBase(getRelativeLocaleUrl(locale)).replaceAll("/", "") || undefined
  );
}

export interface LocalePath {
  params: { locale: string | undefined };
}

function localeSegment(path: string): string {
  return path.split("/")[1].toLowerCase();
}

function withoutBase(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
}

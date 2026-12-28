import { i18n } from "astro:config/client";
import { normalizeTheLocale, toPaths } from "astro:i18n";

import { isErrorPage } from "./locale-pages";

if (!i18n)
  throw new Error("@sycamore-lab/astro-i18n needs `i18n` in astro.config.mjs.");

export const { defaultLocale } = i18n;
export const locales = toPaths(i18n.locales);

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
 * Whether the page at this route pattern (`Astro.routePattern`) exists in every
 * locale, so it can link to its other languages. A 404 or 500 page doesn't
 * have to, not even a locale's own (`/es/404`). The i18nConfig() integration
 * checks that every other page exists in every locale.
 */
export function hasAlternates(routePattern: string): boolean {
  return locales.length > 1 && !isErrorPage(routePattern, locales);
}

function localeSegment(path: string): string {
  return path.split("/")[1].toLowerCase();
}

function withoutBase(pathname: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
}

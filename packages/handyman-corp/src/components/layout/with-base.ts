/**
 * A file at the site's root ("/favicon.svg") under the site's `base`. Pages go
 * through `getRelativeLocaleUrl`, which adds the base and the locale.
 */
export function withBase(path: string): string {
  return import.meta.env.BASE_URL.replace(/\/$/, "") + path;
}

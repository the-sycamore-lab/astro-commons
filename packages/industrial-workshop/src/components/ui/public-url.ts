/**
 * A file in the site's public/ folder as content names it ("/logo.svg"),
 * under the site's `base` when it lives in a sub-path ("/shop/logo.svg"). A
 * full URL, or a path that is already relative, is returned as it is.
 */
export function getPublicUrl(path: string): string;
export function getPublicUrl(path: string | undefined): string | undefined;
export function getPublicUrl(path: string | undefined): string | undefined {
  if (!path?.startsWith("/") || path.startsWith("//")) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return path.startsWith(`${base}/`) ? path : `${base}${path}`;
}

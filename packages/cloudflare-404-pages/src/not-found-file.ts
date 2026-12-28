/**
 * Where Cloudflare looks for the 404 page that a build wrote to this file:
 * `es/404/index.html` → `es/404.html`. Undefined for any other file, the root
 * 404 page included, which Astro already writes to `404.html`.
 */
export function getNotFoundFile(file: URL): URL | undefined {
  return file.pathname.endsWith("/404/index.html")
    ? new URL("../404.html", file)
    : undefined;
}

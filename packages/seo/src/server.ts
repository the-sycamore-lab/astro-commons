// An import can't load a file of ambient declarations.
// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./virtual-config.d.ts" />
export { default as JsonLd } from "./json-ld.astro";
export { default as RobotsMeta } from "./robots-meta.astro";
export { default as SitemapLink } from "./sitemap-link.astro";
export * from "./structured-data";
export { seo, sitemapUrl } from "virtual:sycamore-seo/config";

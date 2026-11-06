/**
 * For pages and components. Config-time code has its own entries, because
 * astro.config.mjs and content.config.ts can't load .astro files or astro:*
 * modules: ./loaders.ts and ./sitemap.ts.
 */
export { default as HreflangLinks } from "./hreflang-links.astro";
export * from "./locale-content";
export * from "./paths";

/**
 * Multi-language sites on top of Astro's `i18n` config. This barrel is for
 * pages and components. Config-time code has its own entries, because
 * astro.config.mjs and content.config.ts can't load .astro files or the
 * virtual module: ./integration.ts and ./loaders.ts.
 */
export * from "./entries";
export * from "./format";
export { default as HreflangLinks } from "./hreflang-links.astro";
export * from "./pick-by-locale";
export * from "./routing";

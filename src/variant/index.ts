/**
 * Sections that come in more than one style, picked per slot. The integration
 * has its own entry, ./integration.ts, because astro.config.mjs can't load
 * .astro files.
 */
export * from "./define-variants";
export { default as VariantSwitch } from "./variant-switch.astro";

/**
 * Page-time code: components, the read-time helpers pages use with them, and
 * everything the index.ts of each package handyman() installs exports. Slot
 * variants (heroes, headers, …) are also grouped in `catalog`; pages usually
 * take those from the client's src/config/variants.ts instead of importing them
 * directly. Config-time code, for astro.config.mjs and src/content.config.ts,
 * is in ./integration.ts: neither can load .astro files.
 */
export * from "./components";
export * from "./content/pages";
export * from "./content/queries";
export * from "@sycamore/color-mode";
export * from "@sycamore/component-variation";
export * from "@sycamore/i18n";
export * from "@sycamore/web3-forms";

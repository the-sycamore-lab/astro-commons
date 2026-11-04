/**
 * Light and dark mode. This barrel is for pages and components. Other code has
 * its own entries: ./integration.ts, because astro.config.mjs can't load .astro
 * files or the virtual module, and ./toggle-color-mode.ts for browser scripts,
 * which must not pull in server components.
 */
export { default as ColorModeScript } from "./color-mode-script.astro";
export { colorMode } from "virtual:sycamore-color-mode/config";

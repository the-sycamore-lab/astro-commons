// An import can't load a file of ambient declarations.
// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./virtual-config.d.ts" />
export { default as ColorModeScript } from "./color-mode-script.astro";
export { colorMode } from "virtual:sycamore-color-mode/config";

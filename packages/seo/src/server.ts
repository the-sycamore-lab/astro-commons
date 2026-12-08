// An import can't load a file of ambient declarations.
// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./virtual-config.d.ts" />
export { default as RobotsMeta } from "./robots-meta.astro";
export { seo } from "virtual:sycamore-seo/config";

/**
 * The Web3Forms access key. This barrel is for pages and components;
 * ./integration.ts has its own entry because astro.config.mjs can't load .astro files.
 */
// An import can't load a file of ambient declarations.
// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./astro-env-client.d.ts" />
export { web3FormsKey } from "./web3-forms-key";
export { default as Web3FormsKeyInput } from "./web3-forms-key-input.astro";

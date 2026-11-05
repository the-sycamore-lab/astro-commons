/**
 * The Web3Forms access key. This barrel is for pages and components;
 * ./integration.ts has its own entry because astro.config.mjs can't load .astro files.
 */
export { default as Web3FormsKeyInput } from "./web3forms-key-input.astro";
export { web3formsSecretName } from "./web3forms-secret-name";

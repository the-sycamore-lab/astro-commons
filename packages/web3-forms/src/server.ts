// An import can't load a file of ambient declarations.
// eslint-disable-next-line @typescript-eslint/triple-slash-reference
/// <reference path="./astro-env-client.d.ts" />
export * from "./form-action";
export * from "./web3-forms-key";
export { default as Web3FormsKeyInput } from "./web3-forms-key-input.astro";

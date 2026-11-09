/**
 * Components and the read-time helpers pages use with them (./data.ts). Slot
 * variants (heroes, headers, …) are also grouped in `catalog`; pages usually
 * take those from the client's src/config/variants.ts instead of importing them
 * directly.
 */
export * from "./components";
export * from "./data";
export { ColorModeScript } from "@sycamore/color-mode";
export type {
  AstroComponent,
  Picks,
  VariantCatalog,
} from "@sycamore/component-variation";
export { defineVariants } from "@sycamore/component-variation";

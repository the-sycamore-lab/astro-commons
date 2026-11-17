import sycamore from "@sycamore-lab/eslint-config";
import astro from "@sycamore-lab/eslint-config-astro";
import { defineConfig } from "eslint/config";

export default defineConfig([
  sycamore,
  astro,
  {
    // A describe() callback grows with every test it holds.
    files: ["**/*.spec.ts"],
    rules: {
      "max-lines-per-function": "off",
      "max-statements": "off",
    },
  },
]);

import sycamore from "@sycamore-lab/eslint-config";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { ignores: ["dist/"] },
  sycamore,
  {
    name: "create-astro-template/node",
    rules: {
      // Node runs this package without a bundler, so relative imports name their file. tsc rewrites .ts to .js.
      "import-x/extensions": ["error", "ignorePackages"],
    },
  },
  {
    // A describe() callback grows with every test it holds.
    files: ["**/*.spec.ts"],
    rules: {
      "max-lines-per-function": "off",
      "max-statements": "off",
    },
  },
]);

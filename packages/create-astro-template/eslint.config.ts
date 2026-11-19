import sycamore from "@sycamore-lab/eslint-config";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { ignores: ["dist/", "templates/"] },
  sycamore,
  {
    name: "create-astro-template/node",
    rules: {
      // Node runs this package without a bundler, so relative imports name their file. tsc rewrites .ts to .js.
      "import-x/extensions": ["error", "ignorePackages"],
    },
  },
  {
    // The build script shares the manifest's types and file names with the CLI it builds templates for.
    files: ["scripts/**"],
    rules: { "import-x/no-internal-modules": "off" },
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

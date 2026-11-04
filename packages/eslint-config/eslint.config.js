import { astroConfig } from "@sycamore/eslint-config";

export default [
  ...astroConfig({ tsconfigRootDir: import.meta.dirname }),
  {
    name: "project/javascript-source",
    rules: {
      // This package is plain JavaScript so ESLint can load it from
      // node_modules; its return types are in JSDoc.
      "@typescript-eslint/explicit-function-return-type": "off",
    },
  },
];

import sycamore from "@sycamore-lab/eslint-config";
import astro from "@sycamore-lab/eslint-config-astro";
import astroTailwind from "@sycamore-lab/eslint-config-astro-tailwind";
import { defineConfig } from "eslint/config";

export default defineConfig([
  sycamore,
  astro,
  astroTailwind,
  {
    name: "handyman-demo/tailwind",
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,astro}"],
    settings: {
      tailwindcss: { cssConfigPath: "./src/styles/global.css" },
    },
    rules: {
      // prettier-plugin-tailwindcss already sorts classes.
      "tailwindcss/classnames-order": "off",
    },
  },
]);

// @ts-check
import { handyman } from "@sycamore/handyman/integration";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://example-plumbing.com",
  // Also registers the brand font (Archivo). Pass `handyman({ font })` to change it.
  integrations: [handyman()],
});

// @ts-check
import { i18nConfig } from "@sycamore-lab/astro-i18n/integration";
import { defineConfig } from "astro/config";

// `astro check` loads this package's own collections, whose loaders need this.
export default defineConfig({ integrations: [i18nConfig()] });

/**
 * The library's Astro integration. A client's astro.config.mjs only needs:
 *
 *   integrations: [industrialClassic()]
 *
 * It adds Tailwind, MDX (for the src/pages/ files of [slug] routes), the sitemap
 * (without the enquiry form's /thanks page). Type is the system's own
 * sans-serif, so no font is registered. Its middleware
 * leaves out a page that only lists a collection (/faq, /products, …) while
 * that collection is empty, and the sitemap lists only the pages that were built. It also installs
 * the color mode config, the dev variant switcher and the Web3Forms env
 * variable, and gives a site without `i18n` a single English locale, which
 * astro:i18n needs.
 *
 * `seo: { index: false }` keeps the site out of search results, with `noindex`
 * on every page.
 *
 * `paths: { customers: "/partners" }` tells the library a standard page lives
 * at another address (the site names its file src/pages/partners.md), so its
 * links and the empty-page check follow. See ./page-paths.ts for the pages.
 *
 * Each installed integration's options are an option of industrialClassic() under the
 * same name, and everything their ./integration entries export is re-exported
 * here, so a client's astro.config.mjs only imports this package.
 */
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import type { ColorModeOptions } from "@sycamore-lab/astro-color-mode/integration";
import { colorModeConfig } from "@sycamore-lab/astro-color-mode/integration";
import { variantSwitcher } from "@sycamore-lab/astro-component-variation/integration";
import type { I18nOptions } from "@sycamore-lab/astro-i18n/integration";
import { i18nConfig, sitemapI18n } from "@sycamore-lab/astro-i18n/integration";
import type { SeoOptions } from "@sycamore-lab/astro-seo/integration";
import { isBuiltPage, seoConfig } from "@sycamore-lab/astro-seo/integration";
import { web3Forms } from "@sycamore-lab/astro-web3-forms/integration";
import tailwindcss from "@tailwindcss/vite";
import type { AstroConfig, AstroIntegration } from "astro";
import type { Plugin } from "vite";

import type { PagePaths, PagePathsOptions } from "./page-paths";
import { defaultPagePaths } from "./page-paths";

export function industrialClassic(
  options: IndustrialClassicOptions = {},
): AstroIntegration {
  let builtConfig: AstroConfig;
  const pagePaths: PagePaths = { ...defaultPagePaths, ...options.paths };
  return {
    name: "@sycamore-lab/astro-industrial-classic",
    hooks: {
      "astro:config:setup": ({ config, updateConfig, addMiddleware }) => {
        addMiddleware({
          entrypoint: new URL("./middleware.ts", import.meta.url),
          order: "pre",
        });
        updateConfig({
          // Only when unset: Astro merges this into the existing config, which
          // would repeat every locale.
          ...(config.i18n ? {} : { i18n: englishOnly }),
          vite: { plugins: [tailwindcss(), configModule(pagePaths)] },
          integrations: [
            mdx(),
            sitemap({
              filter: (page) =>
                !new URL(page).pathname.endsWith("/thanks/") &&
                isBuiltPage(page, builtConfig),
              i18n: sitemapI18n(config.i18n),
            }),
            i18nConfig(options.i18n),
            seoConfig(options.seo),
            colorModeConfig(options.colorMode),
            variantSwitcher(),
            web3Forms(),
          ],
        });
      },
      "astro:config:done": ({ config }) => {
        builtConfig = config;
      },
    },
  };
}

const englishOnly: AstroConfig["i18n"] = {
  defaultLocale: "en",
  locales: ["en"],
  // Astro's validators read this before filling in its defaults.
  routing: {
    prefixDefaultLocale: false,
    redirectToDefaultLocale: false,
    fallbackType: "redirect",
  },
};

export interface IndustrialClassicOptions {
  colorMode?: ColorModeOptions;
  i18n?: I18nOptions;
  /** The standard pages a site keeps at another address: `{ customers: "/partners" }`. */
  paths?: PagePathsOptions;
  seo?: SeoOptions;
}

const configModuleId = "virtual:sycamore-industrial-classic/config";
const resolvedConfigModuleId = `\0${configModuleId}`;

function configModule(pagePaths: PagePaths): Plugin {
  return {
    name: "sycamore-industrial-classic-config",
    resolveId: (id) => (id === configModuleId ? resolvedConfigModuleId : null),
    load: (id) =>
      id === resolvedConfigModuleId
        ? `export const pagePaths = ${JSON.stringify(pagePaths)};`
        : null,
  };
}

export type { PageId, PagePathsOptions } from "./page-paths";
export * from "@sycamore-lab/astro-color-mode/integration";
export * from "@sycamore-lab/astro-component-variation/integration";
export * from "@sycamore-lab/astro-i18n/integration";
export * from "@sycamore-lab/astro-seo/integration";
export * from "@sycamore-lab/astro-web3-forms/integration";

/**
 * Config-time code: the library's Astro integration, and the collections,
 * schemas and loaders for a client's src/content.config.ts. A client's
 * astro.config.mjs only needs:
 *
 *   integrations: [handyman()]
 *
 * It adds Tailwind, MDX (for the src/pages/ files of [slug] routes), the sitemap
 * (without the quote form's /thanks page) and the brand font. It also installs
 * the color mode config, the dev variant switcher and the Web3Forms env
 * variable, and gives a site without `i18n` a single English locale, which
 * astro:i18n needs.
 *
 * Each installed integration's options are an option of handyman() under the
 * same name, and everything their ./integration entries export is re-exported
 * here, so a client's astro.config.mjs only imports this package.
 */
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import type { ColorModeOptions } from "@sycamore/color-mode/integration";
import { colorModeConfig } from "@sycamore/color-mode/integration";
import { variantSwitcher } from "@sycamore/component-variation/integration";
import type { I18nOptions } from "@sycamore/i18n/integration";
import { i18nConfig, sitemapI18n } from "@sycamore/i18n/integration";
import { web3Forms } from "@sycamore/web3-forms/integration";
import tailwindcss from "@tailwindcss/vite";
import type { AstroConfig, AstroIntegration, AstroUserConfig } from "astro";
import { fontProviders } from "astro/config";

export function handyman(options: HandymanOptions = {}): AstroIntegration {
  return {
    name: "@sycamore/handyman",
    hooks: {
      "astro:config:setup": ({ config, updateConfig }) => {
        updateConfig({
          // Only when unset: Astro merges this into the existing config, which
          // would repeat every locale.
          ...(config.i18n ? {} : { i18n: englishOnly }),
          vite: { plugins: [tailwindcss()] },
          fonts: [brandFont],
          integrations: [
            mdx(),
            sitemap({
              filter: (page) => !new URL(page).pathname.endsWith("/thanks/"),
              i18n: sitemapI18n(config.i18n),
            }),
            i18nConfig(options.i18n),
            colorModeConfig(options.colorMode),
            variantSwitcher(),
            web3Forms(),
          ],
        });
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

export interface HandymanOptions {
  colorMode?: ColorModeOptions;
  i18n?: I18nOptions;
}

export * from "./content/collections";
export * from "./content/schemas";
export * from "./content/singleton";
export * from "@sycamore/color-mode/integration";
export * from "@sycamore/component-variation/integration";
export * from "@sycamore/i18n/integration";
export * from "@sycamore/web3-forms/integration";

/**
 * One family, two voices: condensed widths for headlines (van-door lettering),
 * normal width for body copy.
 */
const brandFont: NonNullable<
  AstroUserConfig<
    never,
    never,
    [ReturnType<typeof fontProviders.google>]
  >["fonts"]
>[0] = {
  provider: fontProviders.google(),
  name: "Archivo",
  weights: ["100 900"],
  styles: ["normal", "italic"],
  options: { experimental: { variableAxis: { wdth: [["62", "125"]] } } },
  cssVariable: "--font-brand",
};

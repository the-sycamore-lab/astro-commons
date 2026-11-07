/**
 * The library's Astro integration. A client's astro.config.mjs only needs:
 *
 *   integrations: [handyman()]
 *
 * It adds Tailwind, MDX (for the src/pages/ files of [slug] routes), the sitemap
 * (without the quote form's /thanks page) and the brand font. It also installs
 * the color mode config, the dev variant switcher and the Web3Forms env
 * variable, and gives a site without `i18n` a single English locale, which
 * astro:i18n needs.
 */
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import type { ColorModeOptions } from "@sycamore/color-mode/integration";
import { colorModeConfig } from "@sycamore/color-mode/integration";
import { variantSwitcher } from "@sycamore/component-variation/integration";
import { i18nConfig, sitemapI18n } from "@sycamore/i18n/integration";
import { web3Forms } from "@sycamore/web3-forms/integration";
import tailwindcss from "@tailwindcss/vite";
import type { AstroConfig, AstroIntegration, AstroUserConfig } from "astro";
import { fontProviders } from "astro/config";

export function handyman(option: HandymanOptions = {}): AstroIntegration {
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
            i18nConfig({ contentDir: option.contentDir }),
            colorModeConfig(option.colorMode),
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
  /** The folder holding one folder per locale. Defaults to src/content. */
  contentDir?: string;
}

export type { ColorModeOptions };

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

/**
 * The library's Astro integration. A client's astro.config.mjs only needs:
 *
 *   integrations: [handyman()]
 *
 * It adds Tailwind, the sitemap (without the quote form's /thanks page) and the
 * brand font. It also installs the color mode config, the locale routes, the dev
 * variant switcher and the Web3Forms env variable.
 */
import sitemap from "@astrojs/sitemap";
import type { ColorModeOptions } from "@sycamore/color-mode/integration";
import { colorModeConfig } from "@sycamore/color-mode/integration";
import { variantSwitcher } from "@sycamore/component-variation/integration";
import { readI18nConfig } from "@sycamore/i18n/config";
import { localeRoutes, sitemapI18n } from "@sycamore/i18n/integration";
import { web3Forms } from "@sycamore/web3-forms/integration";
import tailwindcss from "@tailwindcss/vite";
import type { AstroIntegration, AstroUserConfig } from "astro";
import { fontProviders } from "astro/config";

export function handyman(option: HandymanOptions = {}): AstroIntegration {
  return {
    name: "@sycamore/handyman",
    hooks: {
      "astro:config:setup": ({ config, updateConfig }) => {
        updateConfig({
          vite: { plugins: [tailwindcss()] },
          fonts: [brandFont],
          integrations: [
            sitemap({
              filter: (page) => !new URL(page).pathname.endsWith("/thanks/"),
              i18n: sitemapI18n(readI18nConfig(config.i18n)),
            }),
            colorModeConfig(option.colorMode),
            localeRoutes(),
            variantSwitcher(),
            web3Forms(),
          ],
        });
      },
    },
  };
}

export interface HandymanOptions {
  colorMode?: ColorModeOptions;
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

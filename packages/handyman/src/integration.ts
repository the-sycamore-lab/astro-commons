/**
 * The library's Astro integration. A client's astro.config.mjs only needs:
 *
 *   integrations: [handyman()]
 *
 * It adds Tailwind, the sitemap (without the quote form's /thanks page) and the
 * brand font, and declares the WEB3FORMS_KEY env variable. It also installs the
 * color mode config, the locale routes and the dev variant switcher.
 */
import sitemap from "@astrojs/sitemap";
import type { ColorModeOptions } from "@sycamore/color-mode/integration";
import { colorModeConfig } from "@sycamore/color-mode/integration";
import { variantSwitcher } from "@sycamore/component-variation/integration";
import { readI18nConfig } from "@sycamore/i18n/config";
import { localeRoutes, sitemapI18n } from "@sycamore/i18n/integration";
import tailwindcss from "@tailwindcss/vite";
import type { AstroIntegration, AstroUserConfig } from "astro";
import { envField, fontProviders } from "astro/config";

export function handyman(option: HandymanOptions = {}): AstroIntegration {
  return {
    name: "@sycamore/handyman",
    hooks: {
      "astro:config:setup": ({ config, updateConfig }) => {
        updateConfig({
          vite: { plugins: [tailwindcss()] },
          env: { schema: envSchema },
          fonts: [brandFont],
          integrations: [
            sitemap({
              filter: (page) => !new URL(page).pathname.endsWith("/thanks/"),
              i18n: sitemapI18n(readI18nConfig(config.i18n)),
            }),
            colorModeConfig(option.colorMode),
            localeRoutes(),
            variantSwitcher(),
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

/** Web3Forms access key; the quote form falls back to mailto without it. */
const envSchema = {
  WEB3FORMS_KEY: envField.string({
    context: "server",
    access: "secret",
    optional: true,
  }),
};

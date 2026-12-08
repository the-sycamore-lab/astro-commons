/**
 * The library's Astro integration. A client's astro.config.mjs only needs:
 *
 *   integrations: [handymanFleet()]
 *
 * It adds Tailwind, MDX (for the src/pages/ files of [slug] routes), the sitemap
 * (without the booking form's /thanks page) and the two brand fonts. It also installs
 * the color mode config, the dev variant switcher and the Web3Forms env
 * variable, and gives a site without `i18n` a single English locale, which
 * astro:i18n needs.
 *
 * `seo: { index: false }` keeps the site out of search engines: no sitemap, a
 * robots.txt that disallows every crawler and `noindex` on every page.
 *
 * Each installed integration's options are an option of handymanFleet() under the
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
import { seoConfig } from "@sycamore-lab/astro-seo/integration";
import { web3Forms } from "@sycamore-lab/astro-web3-forms/integration";
import tailwindcss from "@tailwindcss/vite";
import type { AstroConfig, AstroIntegration, AstroUserConfig } from "astro";
import { fontProviders } from "astro/config";

export function handymanFleet(
  options: HandymanFleetOptions = {},
): AstroIntegration {
  // Nothing to list for search engines that are asked to stay away.
  const isIndexed = options.seo?.index ?? true;
  return {
    name: "@sycamore-lab/astro-handyman-fleet",
    hooks: {
      "astro:config:setup": ({ config, updateConfig }) => {
        updateConfig({
          // Only when unset: Astro merges this into the existing config, which
          // would repeat every locale.
          ...(config.i18n ? {} : { i18n: englishOnly }),
          vite: { plugins: [tailwindcss()] },
          fonts: [brandFont, condensedFont],
          integrations: [
            mdx(),
            ...(isIndexed
              ? [
                  sitemap({
                    filter: (page) =>
                      !new URL(page).pathname.endsWith("/thanks/"),
                    i18n: sitemapI18n(config.i18n),
                  }),
                ]
              : []),
            i18nConfig(options.i18n),
            seoConfig(options.seo),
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

export interface HandymanFleetOptions {
  colorMode?: ColorModeOptions;
  i18n?: I18nOptions;
  seo?: SeoOptions;
}

export * from "@sycamore-lab/astro-color-mode/integration";
export * from "@sycamore-lab/astro-component-variation/integration";
export * from "@sycamore-lab/astro-i18n/integration";
export * from "@sycamore-lab/astro-seo/integration";
export * from "@sycamore-lab/astro-web3-forms/integration";

type FontFamily = NonNullable<
  AstroUserConfig<
    never,
    never,
    [ReturnType<typeof fontProviders.google>]
  >["fonts"]
>[0];

/** Body copy, labels and form fields: a plain, sturdy grotesque. */
const brandFont: FontFamily = {
  provider: fontProviders.google(),
  name: "Barlow",
  weights: [400, 500, 600, 700],
  styles: ["normal", "italic"],
  cssVariable: "--font-brand",
};

/** Headlines and figures: the condensed cut of the same family, set like an ops board. */
const condensedFont: FontFamily = {
  provider: fontProviders.google(),
  name: "Barlow Condensed",
  weights: [500, 600, 700, 800],
  styles: ["normal"],
  cssVariable: "--font-condensed",
};

/**
 * The library's Astro integration. A client's astro.config.mjs only needs:
 *
 *   integrations: [handymanHeritage()]
 *
 * It adds Tailwind, MDX (for the src/pages/ files of [slug] routes), the sitemap
 * (without the quote form's /thanks page) and the two brand fonts. Its middleware
 * leaves out a page that only lists a collection (/faq, /service-areas, …)
 * while that collection is empty, and the sitemap lists only the pages that
 * were built. It also installs
 * the color mode config, the dev variant switcher and the Web3Forms env
 * variable, and gives a site without `i18n` a single English locale, which
 * astro:i18n needs.
 *
 * `seo: { index: false }` keeps the site out of search results, with `noindex`
 * on every page.
 *
 * Each installed integration's options are an option of handymanHeritage() under the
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
import type { AstroConfig, AstroIntegration, AstroUserConfig } from "astro";
import { fontProviders } from "astro/config";

export function handymanHeritage(
  options: HandymanHeritageOptions = {},
): AstroIntegration {
  let builtConfig: AstroConfig;
  return {
    name: "@sycamore-lab/astro-handyman-heritage",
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
          vite: { plugins: [tailwindcss()] },
          fonts: [slabFont, textFont],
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

export interface HandymanHeritageOptions {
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

/**
 * Headlines, prices and the seal: a slab serif with the weight of hand-cut
 * sign lettering. Registered as `--font-slab`.
 */
const slabFont: FontFamily = {
  provider: fontProviders.google(),
  name: "Zilla Slab",
  weights: [500, 600, 700],
  styles: ["normal", "italic"],
  cssVariable: "--font-slab",
};

/** Body copy, labels and forms: a plain humanist sans with true small caps. */
const textFont: FontFamily = {
  provider: fontProviders.google(),
  name: "Source Sans 3",
  weights: ["300 800"],
  styles: ["normal", "italic"],
  cssVariable: "--font-text",
};

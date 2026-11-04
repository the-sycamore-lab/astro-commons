/**
 * The library's Astro integration. A client's astro.config.mjs only needs:
 *
 *   integrations: [handyman()]
 *
 * It adds Tailwind, the sitemap (without the quote form's /thanks page) and the
 * brand font, declares the WEB3FORMS_KEY env variable, and hands its options to
 * components through "virtual:handyman/config". It also installs the locale
 * routes and the dev variant switcher.
 */
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import type { AstroIntegration, AstroUserConfig } from "astro";
import { envField, fontProviders } from "astro/config";
import type { Plugin } from "vite";

import { readI18nConfig } from "./i18n/config";
import { localeRoutes, sitemapI18n } from "./i18n/integration";
import { variantSwitcher } from "./variant/integration";

export function handyman(option: HandymanOptions = {}): AstroIntegration {
  const colorMode: Required<ColorModeOptions> = {
    default: "system",
    toggle: true,
    ...option.colorMode,
  };
  return {
    name: "@sycamore/handyman",
    hooks: {
      "astro:config:setup": ({ config, updateConfig }) => {
        updateConfig({
          vite: { plugins: [tailwindcss(), configModule({ colorMode })] },
          env: { schema: envSchema },
          fonts: [brandFont],
          integrations: [
            sitemap({
              filter: (page) => !new URL(page).pathname.endsWith("/thanks/"),
              i18n: sitemapI18n(readI18nConfig(config.i18n)),
            }),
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

export interface ColorModeOptions {
  /** `system` follows the visitor's OS setting. */
  default?: "system" | "light" | "dark";
  /** Show a light/dark button in the header; the visitor's choice is remembered. */
  toggle?: boolean;
}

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

const configModuleId = "virtual:handyman/config";
const resolvedConfigModuleId = `\0${configModuleId}`;

function configModule(values: Record<string, unknown>): Plugin {
  return {
    name: "handyman-config",
    resolveId: (id) => (id === configModuleId ? resolvedConfigModuleId : null),
    load: (id) =>
      id === resolvedConfigModuleId
        ? Object.entries(values)
            .map(
              ([name, value]) =>
                `export const ${name} = ${JSON.stringify(value)};`,
            )
            .join("\n")
        : null,
  };
}

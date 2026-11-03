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
import type { AstroIntegration, AstroUserConfig, FontProvider } from "astro";
import { envField, fontProviders } from "astro/config";
import type { Plugin } from "vite";

import { readI18nConfig } from "./i18n/config";
import { localeRoutes, sitemapI18n } from "./i18n/integration";
import { variantSwitcher } from "./variant/integration";

/** A font family as registered in `fonts`, typed by its provider's options. */
type FontFamily<TProvider extends FontProvider = FontProvider> = NonNullable<
  AstroUserConfig<never, never, [TProvider]>["fonts"]
>[0];

export type BrandFont<TProvider extends FontProvider = FontProvider> = Omit<
  FontFamily<TProvider>,
  "cssVariable"
>;

/** The variable every component and theme reads the brand font from. */
const brandFontVariable = "--font-brand";

/**
 * One family, two voices: condensed widths for headlines (van-door lettering),
 * normal width for body copy.
 */
const defaultBrandFont: BrandFont<ReturnType<typeof fontProviders.google>> = {
  provider: fontProviders.google(),
  name: "Archivo",
  weights: ["100 900"],
  styles: ["normal", "italic"],
  options: { experimental: { variableAxis: { wdth: [["62", "125"]] } } },
};

export interface HandymanOptions<TProvider extends FontProvider> {
  /**
   * The brand font, registered as `--font-brand`. Defaults to Archivo. The
   * themes' headline voices set `font-stretch`, so a replacement needs a
   * variable width (`wdth`) axis. Pass `false` to register `--font-brand`
   * yourself in astro.config.mjs.
   */
  font?: BrandFont<TProvider> | false;
  colorMode?: ColorModeOptions;
}

export interface ColorModeOptions {
  /** `system` follows the visitor's OS setting. */
  default?: "system" | "light" | "dark";
  /** Show a light/dark button in the header; the visitor's choice is remembered. */
  toggle?: boolean;
}

export function handyman<TProvider extends FontProvider>({
  font,
  colorMode: colorModeOptions,
}: HandymanOptions<TProvider> = {}): AstroIntegration {
  const colorMode: Required<ColorModeOptions> = {
    default: "system",
    toggle: true,
    ...colorModeOptions,
  };
  return {
    name: "@sycamore/handyman",
    hooks: {
      "astro:config:setup": ({ config, updateConfig }) => {
        updateConfig({
          vite: { plugins: [tailwindcss(), configModule({ colorMode })] },
          env: { schema: envSchema },
          fonts:
            font === undefined
              ? brandFonts(defaultBrandFont, config.fonts)
              : brandFonts(font, config.fonts),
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

/**
 * Leaves `--font-brand` alone when the client already registers it, since
 * Astro appends integration fonts to the client's and the last one wins.
 */
function brandFonts<TProvider extends FontProvider>(
  font: BrandFont<TProvider> | false,
  existing: readonly { cssVariable: string }[] = [],
): FontFamily<TProvider>[] {
  const registered = existing.some(
    ({ cssVariable }) => cssVariable === brandFontVariable,
  );
  return font && !registered
    ? [{ ...font, cssVariable: brandFontVariable } as FontFamily<TProvider>]
    : [];
}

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

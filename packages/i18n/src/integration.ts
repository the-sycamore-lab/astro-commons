/**
 * Hands the i18n options to the content loaders through
 * "virtual:sycamore-i18n/config". Astro passes loaders no integration options.
 */
import type { AstroConfig, AstroIntegration } from "astro";
import type { Plugin } from "vite";

export function i18nConfig({
  contentDir = "src/content",
}: I18nOptions = {}): AstroIntegration {
  return {
    name: "@sycamore/i18n",
    hooks: {
      "astro:config:setup": ({ updateConfig }) => {
        updateConfig({ vite: { plugins: [configModule(contentDir)] } });
      },
    },
  };
}

/** The `i18n` option of @astrojs/sitemap, for sites with more than one locale. */
export function sitemapI18n(
  i18n: AstroConfig["i18n"],
): { defaultLocale: string; locales: Record<string, string> } | undefined {
  if (!i18n || i18n.locales.length < 2) return undefined;
  const locales = i18n.locales.map((locale) =>
    typeof locale === "string" ? locale : locale.path,
  );
  return {
    defaultLocale: i18n.defaultLocale,
    locales: Object.fromEntries(locales.map((locale) => [locale, locale])),
  };
}

export interface I18nOptions {
  /** The folder holding one folder per locale, relative to the project root. */
  contentDir?: string;
}

const configModuleId = "virtual:sycamore-i18n/config";
const resolvedConfigModuleId = `\0${configModuleId}`;

function configModule(contentDir: string): Plugin {
  return {
    name: "sycamore-i18n-config",
    resolveId: (id) => (id === configModuleId ? resolvedConfigModuleId : null),
    load: (id) =>
      id === resolvedConfigModuleId
        ? `export const contentDir = ${JSON.stringify(contentDir)};`
        : null,
  };
}

/**
 * Config-time code: this integration, and the content loaders for a
 * src/content.config.ts. Hands the i18n options to the loaders through
 * "virtual:sycamore-i18n/config", as Astro passes loaders no integration
 * options. Also reports pages in src/pages/ missing from some locale: the
 * build fails, the dev server warns so a page can be translated after it is
 * written.
 */
import type { AstroConfig, AstroIntegration } from "astro";
import type { Plugin } from "vite";

import { findMissingPages } from "./locale-pages";

export function i18nConfig({
  contentDir = "src/content",
}: I18nOptions = {}): AstroIntegration {
  let isBuild = false;
  let i18n: AstroConfig["i18n"];
  return {
    name: "@sycamore/i18n",
    hooks: {
      "astro:config:setup": ({ command, updateConfig }) => {
        isBuild = command === "build";
        updateConfig({ vite: { plugins: [configModule(contentDir)] } });
      },
      "astro:config:done": ({ config }) => {
        i18n = config.i18n;
      },
      "astro:routes:resolved": ({ routes, logger }) => {
        const missing = i18n ? findMissingPages(routes, i18n) : [];
        if (missing.length === 0) return;
        const message = `Missing pages in src/pages/, so links to them 404: ${missing.join(", ")}`;
        if (isBuild) throw new Error(message);
        logger.warn(message);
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

export * from "./loaders";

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

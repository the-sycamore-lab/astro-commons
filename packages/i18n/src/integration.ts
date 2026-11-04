/**
 * Hands the project's `i18n` locales and page routes to ./routing.ts through
 * "virtual:sycamore-i18n/config".
 */
import type { AstroIntegration } from "astro";
import type { Plugin, ViteDevServer } from "vite";

import type { I18nConfig } from "./config";
import { readI18nConfig } from "./config";

export function localeRoutes(): AstroIntegration {
  let pagePaths: string[] = [];
  let devServer: ViteDevServer | undefined;
  return {
    name: "@sycamore/locale-routes",
    hooks: {
      "astro:config:setup": ({ config, updateConfig }) => {
        const i18n = readI18nConfig(config.i18n);
        updateConfig({
          vite: { plugins: [configModule(() => ({ i18n, pagePaths }))] },
        });
      },
      // Runs again in dev whenever a page file is added or deleted.
      "astro:routes:resolved": ({ routes }) => {
        pagePaths = routes
          .filter((route) => route.origin === "project")
          .map((route) => route.pattern);
        if (devServer) reloadConfigModule(devServer);
      },
      "astro:server:setup": ({ server }) => {
        devServer = server;
      },
    },
  };
}

/** The `i18n` option of @astrojs/sitemap, for sites with more than one locale. */
export function sitemapI18n({
  defaultLocale,
  locales,
}: I18nConfig):
  { defaultLocale: string; locales: Record<string, string> } | undefined {
  if (locales.length < 2) return undefined;
  return {
    defaultLocale,
    locales: Object.fromEntries(locales.map((locale) => [locale, locale])),
  };
}

const configModuleId = "virtual:sycamore-i18n/config";
const resolvedConfigModuleId = `\0${configModuleId}`;

function configModule(read: () => Record<string, unknown>): Plugin {
  return {
    name: "sycamore-i18n-config",
    resolveId: (id) => (id === configModuleId ? resolvedConfigModuleId : null),
    load: (id) =>
      id === resolvedConfigModuleId
        ? Object.entries(read())
            .map(
              ([name, value]) =>
                `export const ${name} = ${JSON.stringify(value)};`,
            )
            .join("\n")
        : null,
  };
}

function reloadConfigModule(server: ViteDevServer): void {
  for (const environment of Object.values(server.environments)) {
    const module = environment.moduleGraph.getModuleById(
      resolvedConfigModuleId,
    );
    if (module) void environment.reloadModule(module);
  }
}

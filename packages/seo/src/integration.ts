/**
 * Hands the SEO options to components through "virtual:sycamore-seo/config".
 * With `index: false`, the build also writes a robots.txt that turns every
 * crawler away.
 */
import { writeFile } from "node:fs/promises";

import type { AstroIntegration } from "astro";
import type { Plugin } from "vite";

export function seoConfig(options?: SeoOptions): AstroIntegration {
  const seo: Required<SeoOptions> = { index: options?.index ?? true };
  return {
    name: "@sycamore-lab/astro-seo",
    hooks: {
      "astro:config:setup": ({ updateConfig }) => {
        updateConfig({ vite: { plugins: [configModule(seo)] } });
      },
      "astro:build:done": async ({ dir }) => {
        if (seo.index) return;
        await writeFile(new URL("robots.txt", dir), disallowAll);
      },
    },
  };
}

export interface SeoOptions {
  /**
   * `false` keeps the site out of search engines: a robots.txt that disallows
   * every crawler, and `noindex, nofollow` on every page that renders
   * `RobotsMeta`. Defaults to `true`.
   */
  index?: boolean;
}

const disallowAll = "User-agent: *\nDisallow: /\n";

const configModuleId = "virtual:sycamore-seo/config";
const resolvedConfigModuleId = `\0${configModuleId}`;

function configModule(seo: Required<SeoOptions>): Plugin {
  return {
    name: "sycamore-seo-config",
    resolveId: (id) => (id === configModuleId ? resolvedConfigModuleId : null),
    load: (id) =>
      id === resolvedConfigModuleId
        ? `export const seo = ${JSON.stringify(seo)};`
        : null,
  };
}

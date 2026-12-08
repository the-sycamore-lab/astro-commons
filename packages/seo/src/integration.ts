/**
 * Hands the SEO options to components through "virtual:sycamore-seo/config".
 */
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
    },
  };
}

export interface SeoOptions {
  /**
   * `false` keeps the site out of search results: `noindex, nofollow` on every
   * page that renders `RobotsMeta`. Crawlers have to read a page to see that,
   * so don't also disallow them in robots.txt. Defaults to `true`.
   */
  index?: boolean;
}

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

/**
 * Hands the SEO options to components through "virtual:sycamore-seo/config",
 * and adds /robots.txt, which only an integration can do for a site: it's a
 * route, and it names the sitemap only when the site has one.
 */
import { existsSync } from "node:fs";

import type { AstroConfig, AstroIntegration } from "astro";
import type { Plugin } from "vite";

export function seoConfig(options?: SeoOptions): AstroIntegration {
  const seo: Required<SeoOptions> = { index: options?.index ?? true };
  const site: SiteConfig = {};
  return {
    name: "@sycamore-lab/astro-seo",
    hooks: {
      "astro:config:setup": ({ config, injectRoute, updateConfig }) => {
        updateConfig({ vite: { plugins: [configModule(seo, site)] } });
        // A site's own public/robots.txt wins: both would be written to the
        // same file.
        if (!existsSync(new URL("robots.txt", config.publicDir))) {
          injectRoute({
            pattern: "/robots.txt",
            entrypoint: new URL("./robots-txt.ts", import.meta.url),
            prerender: true,
          });
        }
      },
      // Only here is the list of integrations final: one integration can add
      // @astrojs/sitemap after this one's setup has run.
      "astro:config:done": ({ config }) => {
        const hasSitemap = config.integrations.some(
          (integration) => integration.name === "@astrojs/sitemap",
        );
        if (hasSitemap && config.site) {
          const base = config.base.endsWith("/")
            ? config.base
            : `${config.base}/`;
          site.sitemapUrl = new URL(
            "sitemap-index.xml",
            new URL(base, config.site),
          ).href;
        }
      },
    },
  };
}

/**
 * Whether a static build wrote a file for this page URL, for the `filter` of
 * @astrojs/sitemap, which also lists a page whose response had no body and so
 * got no file. Pass the final config, from `astro:config:done`.
 */
export function isBuiltPage(
  page: string,
  { outDir, base }: Pick<AstroConfig, "outDir" | "base">,
): boolean {
  const pathname = decodeURI(new URL(page).pathname);
  const basePath = base.replace(/\/$/, "");
  const path = (
    pathname.startsWith(basePath) ? pathname.slice(basePath.length) : pathname
  ).replace(/^\/|\/$/g, "");
  const files = path ? [`${path}/index.html`, `${path}.html`] : ["index.html"];
  return files.some((file) => existsSync(new URL(file, outDir)));
}

export interface SeoOptions {
  /**
   * `false` keeps the site out of search results: `noindex, nofollow` on every
   * page that renders `RobotsMeta`. Crawlers have to read a page to see that,
   * so robots.txt still lets them in. Defaults to `true`.
   */
  index?: boolean;
}

/** What the integration reads from the site's final config. */
interface SiteConfig {
  /** The sitemap index of @astrojs/sitemap, when the site has it and a `site`. */
  sitemapUrl?: string;
}

const configModuleId = "virtual:sycamore-seo/config";
const resolvedConfigModuleId = `\0${configModuleId}`;

function configModule(seo: Required<SeoOptions>, site: SiteConfig): Plugin {
  return {
    name: "sycamore-seo-config",
    resolveId: (id) => (id === configModuleId ? resolvedConfigModuleId : null),
    // `site` is read on load, after astro:config:done has filled it in.
    load: (id) =>
      id === resolvedConfigModuleId
        ? [
            `export const seo = ${JSON.stringify(seo)};`,
            `export const sitemapUrl = ${JSON.stringify(site.sitemapUrl)};`,
          ].join("\n")
        : null,
  };
}

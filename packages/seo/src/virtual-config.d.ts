declare module "virtual:sycamore-seo/config" {
  export const seo: Required<import("./integration").SeoOptions>;
  /** The sitemap index's URL, when the site has @astrojs/sitemap and a `site`. */
  export const sitemapUrl: string | undefined;
}

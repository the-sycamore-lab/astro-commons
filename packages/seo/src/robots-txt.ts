/**
 * The /robots.txt route: every crawler may read every page, and the sitemap is
 * named when the site has one. It never disallows, `seo.index: false` included:
 * a crawler has to read a page to see its `noindex`.
 */
import type { APIRoute } from "astro";
import { sitemapUrl } from "virtual:sycamore-seo/config";

const rules = "User-agent: *\nAllow: /\n";
const robotsTxt = sitemapUrl ? `${rules}\nSitemap: ${sitemapUrl}\n` : rules;

export const GET: APIRoute = () => new Response(robotsTxt);

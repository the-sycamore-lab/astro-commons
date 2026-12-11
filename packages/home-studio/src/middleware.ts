/**
 * Added by the integration. A page that only lists a collection (`/faq`,
 * `/guides`, …) doesn't exist while that collection is empty for its locale,
 * nor does `/book` with no way to arrange a call: a 404 on the dev server and on a server-rendered site, and no file
 * in a static build. See ./content/page-content.ts for the pages.
 */
import { defineMiddleware } from "astro:middleware";

import { hasPageContent, removeLocaleFromRoutePattern } from "./content/server";

export const onRequest = defineMiddleware(async (context, next) => {
  const path = removeLocaleFromRoutePattern(context.routePattern);
  if (await hasPageContent(path, context.currentLocale)) return next();
  // Astro answers an empty 404 with the 404 page, which a build would write
  // as this page's file. An empty 410 is left alone, and no file is written.
  const isBuild = context.isPrerendered && !import.meta.env.DEV;
  return new Response(null, { status: isBuild ? 410 : 404 });
});

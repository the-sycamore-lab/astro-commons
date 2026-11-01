/**
 * The library's Astro integration. A client's astro.config.mjs only needs:
 *
 *   integrations: [handyman()]
 *
 * It adds Tailwind and the sitemap (without the quote form's /thanks page), and in dev passes the variant switcher's
 * cookies to pages. Pages are prerendered, so Astro hides request headers from
 * them even in dev; `locals` set on the raw request (the hook adapters use)
 * still gets through.
 */
import type { ServerResponse } from "node:http";

import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import type { AstroIntegration } from "astro";
import type { Connect } from "vite";

import { cookiePrefix } from "./components/dev/cookie-prefix";

export function handyman(): AstroIntegration {
  return {
    name: "@sycamore/handyman",
    hooks: {
      "astro:config:setup": ({ updateConfig }) =>
        void updateConfig({
          vite: { plugins: [tailwindcss()] },
          integrations: [
            sitemap({
              filter: (page) => new URL(page).pathname !== "/thanks/",
            }),
          ],
        }),
      "astro:server:setup": ({ server }) => {
        server.middlewares.use(variantCookieMiddleware);
      },
    },
  };
}

function variantCookieMiddleware(
  req: Connect.IncomingMessage,
  _res: ServerResponse,
  next: Connect.NextFunction,
): void {
  const variantPicks: Record<string, string> = {};
  for (const pair of req.headers.cookie?.split(";") ?? []) {
    const [name, value] = pair.trim().split("=");
    if (name.startsWith(cookiePrefix) && value) {
      variantPicks[name.slice(cookiePrefix.length)] = value;
    }
  }
  Reflect.set(req, Symbol.for("astro.locals"), { variantPicks });
  next();
}

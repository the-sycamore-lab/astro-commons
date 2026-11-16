/**
 * Passes the variant switcher's cookies to pages in dev. Pages are prerendered,
 * so Astro hides request headers from them even in dev; `locals` set on the raw
 * request (the hook adapters use) still gets through.
 */
import type { ServerResponse } from "node:http";

import type { AstroIntegration } from "astro";
import type { Connect } from "vite";

import { cookiePrefix } from "./cookie-prefix";

export function variantSwitcher(): AstroIntegration {
  return {
    name: "@sycamore-lab/variant-switcher",
    hooks: {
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

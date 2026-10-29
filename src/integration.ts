/**
 * The library's Astro integration. A client's astro.config.mjs only needs:
 *
 *   integrations: [handyman()]
 *
 * It adds Tailwind and the sitemap, and in dev passes the variant switcher's
 * cookies to pages. Pages are prerendered, so Astro hides request headers from
 * them even in dev; `locals` set on the raw request (the hook adapters use)
 * still gets through.
 */
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import type { AstroIntegration } from "astro";

import { cookiePrefix } from "./components/dev/cookie";

export function handyman(): AstroIntegration {
  return {
    name: "@sycamore/handyman",
    hooks: {
      "astro:config:setup": ({ config, updateConfig }) => {
        if (!config.site) {
          throw new Error(
            "Set `site` in astro.config.mjs to the client's URL. It's used for canonical links and the sitemap.",
          );
        }
        updateConfig({
          vite: { plugins: [tailwindcss()] },
          integrations: [sitemap()],
        });
      },
      "astro:server:setup": ({ server }) => {
        server.middlewares.use((req, _res, next) => {
          const variantPicks: Record<string, string> = {};
          for (const pair of req.headers.cookie?.split(";") ?? []) {
            const [name, value] = pair.trim().split("=");
            if (name.startsWith(cookiePrefix) && value) {
              variantPicks[name.slice(cookiePrefix.length)] = value;
            }
          }
          Reflect.set(req, Symbol.for("astro.locals"), { variantPicks });
          next();
        });
      },
    },
  };
}

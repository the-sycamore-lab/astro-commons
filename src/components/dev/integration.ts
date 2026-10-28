/**
 * Dev-only tooling, wired up in astro.config.mjs. Does nothing on build.
 *
 * - Serves the variant gallery at /variants. It renders every variant, so it
 *   must not be built.
 * - Passes the variant switcher's cookies to pages. Pages are prerendered, so
 *   Astro hides request headers from them even in dev; `locals` set on the
 *   raw request (the hook adapters use) still gets through.
 */
import type { AstroIntegration } from "astro";

export const cookiePrefix = "variant-";

export function devTools(): AstroIntegration {
  return {
    name: "dev-tools",
    hooks: {
      "astro:config:setup": ({ command, injectRoute }) => {
        if (command !== "dev") return;
        injectRoute({
          pattern: "/variants",
          entrypoint: "./src/dev/variants-page.astro",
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
